const R=sel=>document.querySelector(sel), bytes=s=>new TextEncoder().encode(s), random=n=>crypto.getRandomValues(new Uint8Array(n))
const newDB=()=>({cases:[],profile:{},settings:{timeout:10,paper:'Letter',photo:false}})
let db=null,envelope=null,key=null,current=null,busy=false,idle,screen=16,initError=false
const gate=async(secret,salt)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:decode64(salt)},await crypto.subtle.importKey('raw',bytes(secret),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt'])
async function seal(k,u){const iv=random(12);return {iv:encode64(iv),ct:encode64(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},k,u)))}}
async function unseal(k,v){return new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:decode64(v.iv)},k,decode64(v.ct)))}
const dataKey=u=>crypto.subtle.importKey('raw',u,{name:'AES-GCM'},false,['encrypt','decrypt'])
async function wrap(secret,u){const salt=encode64(random(16));return {salt,...await seal(await gate(secret,salt),u)}}
async function unwrap(secret,g){return dataKey(await unseal(await gate(secret,g.salt),g))}
async function readLocal(){
 const v=await native({op:'read'})
 if(!v){db=newDB();return}
 const a=JSON.parse(v)
 if(a.version!==1)throw Error('Unknown workspace format')
 if(a.lock){envelope=a;db=null}else{if(!a.data?.cases)throw Error('Invalid workspace');db=a.data}
}
async function commit(next,k=key,env=envelope){
 const body=JSON.stringify(next)
 if(bytes(body).length>32*1024*1024)throw Error('Workspace limit reached. Remove attachments before saving.')
 const payload=k?{version:1,lock:env.lock,body:await seal(k,bytes(body))}:{version:1,data:next}
 await native({op:'write',value:JSON.stringify(payload)})
 db=next;key=k;envelope=k?payload:null;arm()
}
function arm(){
 clearTimeout(idle)
 if(key&&db)idle=setTimeout(()=>{if(busy){arm();return}lockNow()},db.settings.timeout*60000)
}
for(const n of ['pointerdown','keydown','wheel'])document.addEventListener(n,arm,{passive:true})
function lockNow(){
 if(!key||busy)return
 key=null;db=null;current=null;obs.clear();sheet=[];clearTimeout(idle)
 document.querySelectorAll('dialog').forEach(x=>x.remove())
 go(16)
}
function toast(msg){let el=R('#msg');if(el){el.textContent=msg;el.scrollIntoView({block:'nearest'})}}
async function task(fn){
 if(busy)return
 busy=true
 try{await fn()}catch(e){toast(e.message||'Action failed. Check available storage.')}finally{busy=false}
}
function dialog(title,desc,accept,fn){
 const d=document.createElement('dialog')
 d.innerHTML='<h2>'+esc(title)+'</h2><p>'+esc(desc)+'</p><div class=row><button>Cancel</button><button class=primary>'+esc(accept)+'</button></div>'
 document.body.appendChild(d);d.querySelector('button').onclick=()=>d.remove()
 d.querySelector('.primary').onclick=()=>{d.remove();task(fn)};d.showModal()
}
const field=(id,label,value='',type='text',limit=120)=>'<label>'+esc(label)+'<input type="'+type+'" id="'+id+'" value="'+esc(value)+'" maxlength="'+limit+'" autocomplete="off"></label>'
const val=id=>R('#'+id).value.trim()
const blank=()=>({id:encode64(random(12)),code:'',date:new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10),notes:'',files:[],obs:[]})
function showOffice(n){
 screen=n;const a=R('article')
 a.innerHTML='<div class="office"><div class=row><h1>'+esc(pages[n])+'</h1><div class=row><button onclick="go(16)">Records</button><button onclick="go(17)">Profile & settings</button><button onclick="go(18)">Policies</button>'+(key?'<button onclick="lockNow()">Lock now</button>':'')+'</div></div><div id=msg role=status></div><div id=officeBody></div></div>'
 if(n===23){
 R('.office h1').textContent='Case review'
 R('.office h1').nextElementSibling.querySelectorAll('button[onclick^="go"]').forEach(b=>b.remove())
 }
 const o=R('#officeBody')
 if(n===18){o.innerHTML=policy;R("#notices").textContent=window.notices;return}
 if(initError){o.innerHTML='<section>Local data could not be opened. Access to records is disabled to prevent overwriting data. Allow site storage, close other tabs and reload. Do not clear site data.</section>';return}
 if(!db){o.innerHTML='<section><h2>Local records locked</h2><p>The reference library remains open. Unlock to access saved data.</p>'+field('password','Workspace password','','password',256)+'<button class=primary onclick="task(()=>unlock(false))">Unlock</button><details><summary>Reset with recovery key</summary><p>The recovery key unlocks your data and lets you set a new password. Without either credential, the encrypted data cannot be recovered.</p>'+field('recovery','Recovery key','','password',100)+newPasswords()+'<button onclick="task(()=>unlock(true))">Reset password</button></details></section>';return}
 if(n===17){profilePanel(o);return}
 if(!current)current=blank()
 const r=current
 if(n===23)return assessment14(o,r)
 o.innerHTML='<p>Evaluation only. Do not enter patient data. Save case stores changes in this browser profile on this site. '+(key?'Password protection is on.':'Password protection is off. Anyone using this profile may see saved entries.')+'</p><div class="grid records"><section><div class=row><h2>Saved cases · '+db.cases.length+'</h2><button id=newcase>New</button></div><input id=filter placeholder="Find case ID" aria-label="Filter cases"><div id=caseList></div></section><section><div class=row><h2>Case details</h2><button onclick="go(23)" class=primary>Assessment →</button><span class=tag id=dirty>Local workspace</span></div><div class=two>'+field('caseID','Case ID',r.code)+field('visit','Encounter date',r.date,'date')+'</div><div class=row><h2>Lab results</h2><button id=addlab>Add result</button></div><div id=labrows></div><small>Enter values as reported. Verify sample dates and units. No interpretation or unit conversion.</small>'+Object.entries(clinicFields).map(([k,title])=>'<label>'+title+'<textarea id="'+k+'" maxlength="4000" rows=2>'+esc(r[k]||'')+'</textarea></label>').join('')+'<label>Notes and other considerations<textarea id=notes maxlength=20000 rows=6>'+esc(r.notes)+'</textarea></label><div class=row><b>Recorded observations</b><button id=take>Copy current worksheet</button></div><button id=reopen>Review recorded findings</button><div id=obsList></div><p>Copying replaces these observations with the worksheet selection.</p><label>Supporting files · PDF, image, text or CSV<input id=files type=file multiple accept=".pdf,.jpg,.jpeg,.png,.txt,.csv"></label><div id=fileList></div><p>Up to 8 MiB per file. Files are stored without medical interpretation. Originals remain where you selected them.</p><div class=row><button id=savecase class=primary>Save case</button><button id=report>Save PDF report</button><button id=remove>Delete case</button></div></section></div>'
 function list(){const q=val('filter').toLowerCase(),box=R('#caseList');box.replaceChildren()
  db.cases.filter(c=>c.code.toLowerCase().includes(q)).forEach(c=>{const b=document.createElement('button');b.textContent=c.code+' · '+c.date;b.onclick=()=>replace(structuredClone(c));box.append(b)})
  if(!box.children.length)box.textContent=q?'No matching cases':'No saved cases yet.'
 }
 function replace(c){const f=()=>{current=c;go(c.code?23:16)};if(r.dirty)dialog('Discard unsaved edits?','Save first if you want to keep these changes.','Discard',f);else f()}
 function changed(){delete r.assessed14;r.dirty=true;R('#dirty').textContent='Unsaved'}
 function refresh(){
  R('#obsList').innerHTML=r.obs.map(([s,v])=>'<div class="line row"><span>'+esc(s)+'</span><b>'+esc(v)+'</b></div>').join('')||'<p>No observations copied.</p>'
  R('#fileList').innerHTML=r.files.map((f,j)=>'<div class=line>'+esc(f.name)+' <button onclick="copyAttachment('+j+')">Save copy</button> <button data-index="'+j+'">Remove</button></div>').join('')
  R('#fileList').querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>{r.files.splice(+b.dataset.index,1);changed();refresh()})
  if(r.dirty)changed()
 }
 R('#filter').oninput=list;R('#newcase').onclick=()=>replace(blank())
 for(const [i,k] of [['caseID','code'],['visit','date'],['notes','notes']])R('#'+i).oninput=e=>{r[k]=e.target.value;changed()}
 for(const k of Object.keys(clinicFields))R('#'+k).oninput=e=>{r[k]=e.target.value;changed()}
 R('#reopen').onclick=()=>{const load=()=>{obs=new Map(r.obs);go(19)};if(obs.size)dialog('Replace worksheet?', 'The case observations will replace the temporary worksheet.', 'Review',load);else load()}
 R('#take').onclick=()=>{const copy=()=>{r.obs=[...obs];changed();refresh()};if(r.obs.length)dialog('Replace case observations?', 'Copy '+obs.size+' worksheet entries to '+(r.code||'this case')+'?', 'Replace',copy);else if(obs.size)copy();else toast('Add observations in Case worksheet first.')}
 R('#files').onchange=e=>task(async()=>{
  const additions=[]
  for(const file of e.target.files){
   if(!/\.(pdf|jpe?g|png|txt|csv)$/i.test(file.name)||!file.size||file.size>8388608)throw Error('Unsupported, empty or oversized attachment.')
   if([...r.files,...additions].reduce((a,f)=>a+f.size,0)+file.size>23068672)throw Error('Attachments exceed the local case size limit.')
   additions.push({name:file.name,size:file.size,data:encode64(new Uint8Array(await file.arrayBuffer()))})
  }
  r.files.push(...additions);changed();refresh();e.target.value=''
 })
 R('#savecase').onclick=()=>task(async()=>{await saveCase();go(16);toast('Saved locally.')})
 R('#report').onclick=()=>dialog('Save an unencrypted PDF?','This saves the case first. The PDF includes notes, review fields, reference overlaps, observation states, profile details and attachment names. It is outside password protection.','Save PDF',async()=>{await saveCase();go(16);await reportPDF(current,db)})
 R('#remove').onclick=()=>dialog('Delete this case?','Removes the local case and its stored attachments. External copies, backups and PDFs remain.','Delete',async()=>{await commit({...db,cases:db.cases.filter(c=>c.id!==r.id)});current=null;go(16);toast('Case removed.')})
 labEditor(r,changed);list();refresh()
}
async function saveCase(){
 const invalid=periods17(current).issues.find(s=>s.includes('enter one name'))
 if(invalid)throw Error(invalid)
 const r={...current,code:current.code.trim(),dirty:false}
 if(r.labs?.some(l=>!l.name.trim()||!l.date||!l.value.trim()||!l.unit.trim()))throw Error('Complete each lab entry including date and units. Enter qualitative for a nonnumeric result or remove the entry.')
 if(!r.code||!r.date)throw Error('Enter a case ID and date before saving.')
 if(db.cases.some(x=>x.id!==r.id&&x.code.toLowerCase()===r.code.toLowerCase()))throw Error('That ID already exists. Open the existing case or use a different ID.')
 await commit({...db,cases:[r,...db.cases.filter(x=>x.id!==r.id)]});current=structuredClone(r)
}
function copyAttachment(j){
 const f=current.files[j]
 dialog('Save an unprotected copy?',f.name+' will be written outside the workspace.','Choose location',async()=>{await native({op:'save',name:f.name,value:f.data})})
}
function newPasswords(){return field('pass1','New password · at least 12 characters','','password',256)+field('pass2','Repeat password','','password',256)}
function checkPass(){const v=R('#pass1').value;if(v.length<12||v!==R('#pass2').value)throw Error('Use at least 12 characters and repeat the same password.');return v}
async function unlock(reset){
 const secret=reset?val('recovery'):R('#password').value
 let k,data
 try{k=await unwrap(secret,reset?envelope.lock.recovery:envelope.lock.password);data=JSON.parse(new TextDecoder().decode(await unseal(k,envelope.body)))}catch{throw Error('Incorrect credential or damaged workspace. Nothing was changed.')}
 if(reset){await protect(data,checkPass());return}
 db=data;key=k;arm();go(screen)
}
async function protect(data,password){
 if(current?.dirty)throw Error('Save or discard case edits first.')
 const secret=encode64(random(24)),raw=random(32)
 const env={lock:{password:await wrap(password,raw),recovery:await wrap(secret,raw)}}
 await commit(data,await dataKey(raw),env)
 go(17)
 const d=document.createElement('dialog')
 d.innerHTML='<h2>Keep this recovery key separately</h2><p>This key can unlock all records. Store it securely away from this PC. It replaces any previous recovery key.</p><code id=keytext>'+secret+'</code><p>If you lose both credentials, your encrypted data cannot be retrieved.</p><button class=primary>I saved the key</button>'
 d.oncancel=e=>e.preventDefault();d.querySelector('button').onclick=()=>d.remove();document.body.append(d);d.showModal()
}
function profilePanel(o){
 const p=db.profile,s=db.settings
 o.innerHTML='<div class=grid><section><h2>Clinician profile</h2><p>Self-entered details appear on PDF reports. Credentials are not verified.</p><img id=portrait alt="Profile photo" hidden><label>Photo · JPEG or PNG<input id=photo type=file accept="image/jpeg,image/png"></label><button id=clearPhoto>Remove photo</button>'+field('fullname','Name',p.name)+field('cid','Clinical ID',p.cid)+field('role','Role or specialty',p.role)+field('org','Practice or organization',p.org)+'<label>Paper size<select id=paper>'+opts(['Letter','A4'])+'</select></label><label><input id=usephoto type=checkbox> Include photo on PDF</label><label>Lock protected records after inactivity<select id=timeout>'+[5,10,15,30,60].map(n=>'<option value="'+n+'">'+n+' minutes</option>').join('')+'</select></label><button class=primary id=saveprofile>Save profile & settings</button></section><section><h2>Local data protection</h2><p>'+(key?'Password enabled. Changing the password replaces the recovery key.':'Optional encryption is off. Setting a password protects saved cases, attachments and your profile. The reference library stays open.')+'</p><p>Save your changes before changing protection. Unsaved edits are lost on lock or quit.</p>'+(key?field('oldpass','Current password','','password',256):'')+newPasswords()+'<button id=protect class=primary>'+(key?'Change password':'Enable password')+'</button><hr><h2>Local storage</h2><p>Saved workspace size limit is 32 MiB before encryption, including encoded attachments. Case files are stored in this browser profile using IndexedDB. This app provides no cloud backup.</p><button id=erase>Remove local workspace</button></section></div>'
 let photo=p.photo||''
 const preview=()=>{R('#portrait').hidden=!photo;R('#portrait').src=photo||'data:,'}
 R('#timeout').value=s.timeout;R('#paper').value=s.paper;R('#usephoto').checked=s.photo
 R('#photo').onchange=e=>task(async()=>{const f=e.target.files[0];if(!f||!['image/png','image/jpeg'].includes(f.type)||f.size>8388608)throw Error('Select a PNG or JPEG up to 8 MiB.')
 const img=new Image(),url=URL.createObjectURL(f);img.src=url;try{await img.decode();const c=document.createElement('canvas');c.width=c.height=240;const w=Math.min(img.width,img.height);c.getContext('2d').drawImage(img,(img.width-w)/2,(img.height-w)/2,w,w,0,0,240,240);photo=c.toDataURL('image/jpeg',.88);preview()}finally{URL.revokeObjectURL(url)}})
 R('#clearPhoto').onclick=()=>{photo='';preview()}
 R('#saveprofile').onclick=()=>task(async()=>{await commit({...db,profile:{name:val('fullname'),cid:val('cid'),role:val('role'),org:val('org'),photo},settings:{timeout:+val('timeout'),paper:val('paper'),photo:R('#usephoto').checked}});toast('Profile and settings saved locally.')})
 R('#protect').onclick=()=>task(async()=>{const pw=checkPass();if(key){try{await unwrap(R('#oldpass').value,envelope.lock.password)}catch{throw Error('Current password did not match.')}}await protect(db,pw)})
 R('#erase').onclick=()=>dialog('Remove all saved local data?','This clears cases, attachments, profile, settings and password. It cannot remove copies or backups.','Remove all',async()=>{await commit(newDB(),null,null);current=null;obs.clear();go(16);toast('Local workspace cleared.')})
 preview();backupPanel25(o)
}
function labEditor(r,changed){
 const panel=R('#labrows')
 r.labs??=[]
 function drawLabs(){
  panel.innerHTML=r.labs.map((l,i)=>`<details ${!l.name?"open":""}><summary>${esc(l.name||"New result")} · ${esc(l.date)} · ${esc(l.value)} ${esc(l.unit)}</summary><div class="line"><div class=two>${[['name','Lab test'],['date','Sample date'],['value','Reported result'],['unit','Units or qualitative'],['low','Lower bound'],['high','Upper bound'],['rangeUnit','Interval units'],['series','Lab / method ID for trends']].map(([k,label])=>field('lab'+i+k,label,l[k],k==='date'?'date':'text')).join('')}</div><label>Optional pathway<select id="method${i}">${opts(labMethods)}</select></label><button data-lab="${i}">Remove result</button></div></details>`).join('')
  r.labs.forEach((l,i)=>{const pick=R('#method'+i);pick.value=l.method||labMethods[0];pick.onchange=()=>{l.method=pick.value;changed()};for(const k of ['name','date','value','unit','low','high','rangeUnit','series'])R('#lab'+i+k).oninput=e=>{l[k]=e.target.value;panel.querySelectorAll('summary')[i].textContent=[l.name||'New result',l.date,l.value+' '+l.unit].join(' · ');changed()}})
  panel.querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>{r.labs.splice(+b.dataset.lab,1);changed();drawLabs()})
 }
 R('#addlab').onclick=()=>{r.labs.push({name:'',date:r.date,value:'',unit:''});changed();drawLabs();R('#lab'+(r.labs.length-1)+'name').focus()}
 drawLabs()
}

function backupPanel25(o){
 const section=document.createElement('section')
 const empty=!key&&!db.cases.length&&!Object.keys(db.profile).length&&JSON.stringify(db.settings)===JSON.stringify(newDB().settings)
 section.innerHTML='<h2>Browser backups</h2><p>Evaluation only. Do not enter patient data. Saving is local to this browser profile and site. Private browsing, clearing site data or storage cleanup can remove records. Open only backups you made yourself.</p>'
 if(key){
  section.innerHTML+='<p>Save edits first. The backup contains the last saved workspace. Keep the password or recovery key in effect today. Never put this file on GitHub.</p><button id="exportCK">Download encrypted backup</button>'
  section.querySelector('button').onclick=()=>task(async()=>{
   if(current?.dirty)throw Error('Save or discard unsaved case edits first.')
   const url=URL.createObjectURL(new Blob([JSON.stringify(envelope)],{type:'application/octet-stream'}))
   downloadFile(url,'ClinicalKingdom-'+new Date().toISOString().slice(0,10)+'.ck')
   setTimeout(()=>URL.revokeObjectURL(url),60000)
  })
 }else{
  section.innerHTML+='<p>Enable password protection to download an encrypted backup. Restore is available only in an empty, unprotected workspace with default settings. Use a fresh browser profile to avoid overwriting records.</p>'
  if(empty){
   section.innerHTML+='<label>Your encrypted backup<input id="importCK" type="file" accept=".ck"></label>'+field('restorePassword','Password at time of backup','','password',256)+'<button id="restoreCK">Restore encrypted backup</button>'
   section.querySelector('#restoreCK').onclick=()=>task(async()=>{
    if(current?.dirty)throw Error('Save or discard unsaved edits first.')
    const f=R('#importCK').files[0]
    if(!f||f.size>50000000)throw Error('Choose a valid .ck backup under 50 MB.')
    const password=R('#restorePassword').value
    let restored,raw
    try{
     raw=await f.text()
     restored=JSON.parse(raw)
     if(restored.version!==1||!restored.lock?.recovery||restored.data)throw Error()
     const k=await unwrap(password,restored.lock.password)
     const data=JSON.parse(new TextDecoder().decode(await unseal(k,restored.body)))
     if(!Array.isArray(data.cases)||!data.settings||!data.profile||!data.cases.every(c=>typeof c.code==='string'&&Array.isArray(c.obs)))throw Error()
    }catch{throw Error('Cannot verify this backup or password. No changes made.')}
    if(!section.isConnected||current?.dirty)throw Error('Restore cancelled. Reopen settings.')
    await native({op:'write',value:raw})
    location.reload()
   })
  }
 }
 o.append(section)
}
