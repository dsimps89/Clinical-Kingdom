// ICD-10-CM FY2022, base descriptions. Codes are identifiers, never positive findings.
const chapters25=['Infections','Neoplasms','Blood & immunity','Endocrine & metabolic','Mental health','Nervous system','Eye','Ear','Circulatory','Respiratory','Digestive','Skin','Musculoskeletal','Genitourinary','Pregnancy','Perinatal','Congenital','Injuries & other effects','Special codes']
const cuts25='A C D50 E F G H H60 I J K L M N O P Q S U'.split(' ')
const chapter25=k=>chapters25[cuts25.filter(c=>k>=c).length-1]
const dot25=k=>k.length>3?k.slice(0,3)+'.'+k.slice(3):k
const full25=k=>dot25(k)+' · '+icd25[k]
const states25=['Stable','Worsening','Improving','In remission','Resolved','Recurred','Uncertain']
const aliases25={E10:'Type 1 diabetes',E11:'Type 2 diabetes',N18:'Chronic kidney disease',I10:'Hypertension',I50:'Heart failure',J45:'Asthma',J44:'COPD',E03:'Hypothyroidism',E05:'Hyperthyroidism',D50:'Iron deficiency',M10:'Gout',M05:'Inflammatory arthritis',M06:'Inflammatory arthritis',K74:'Chronic liver disease'}
const paths25=[
 [/^D51/,0],[/^I50/,1],[/^J45/,2],[/^E8801$/,3],[/^N1[78]/,4],[/^K7[0-7]/,5],[/^E03/,6],[/^D50/,7],[/^M0[56]/,8],[/^B27/,9],[/^L130$/,10],[/^J02/,12],[/^G43/,13],[/^I4[789]/,14],[/^I82[45]/,15],[/^J1[2-8]/,16],[/^I26/,17],[/^N(13|20|21)/,18],[/^E871$/,19],[/^K8[01]/,20],[/^K85/,21],[/^K35/,22],[/^E05/,23],[/^E1[01]/,24],[/^D6[678]/,25],[/^M10/,26],[/^M1[5-9]/,27],[/^N(30|390)/,28],[/^L20/,29],[/^L03/,30],[/^N80/,31],[/^N951/,32],[/^J(01|32)/,33],[/^H10/,34],[/^H2[56]/,35]]
const old25={'Heart failure':1,'Chronic kidney disease':4,'Type 1 diabetes':24,'Type 2 diabetes':24,'Asthma':2,'Gout':26,'Hypothyroidism':6,'Hyperthyroidism':23,'Iron deficiency':7,'Inflammatory arthritis':8,'Chronic liver disease':5}
function meta25(text){
 const raw=text.trim(),id=raw.split(' · ')[0].replace('.','').toUpperCase()
 const k=Object.hasOwn(icd25,id)&&(raw===full25(id)||raw.toUpperCase()===id||raw.toUpperCase()===dot25(id))?id:''
 const name=k?aliases25[k.slice(0,3)]||full25(k):raw
 const idx=k?paths25.find(([re])=>re.test(k))?.[1]:Object.hasOwn(old25,name)?old25[name]:undefined
 return {k,name,title:k?full25(k):raw,chapter:k?chapter25(k):'Manual history',path:pathways15[idx]}
}
function events25(x,date){
 const events=x.events25||[],seen=new Set(),list=[]
 for(const e of events){
  if(!states25.includes(e.state)||!day17(e.date)||e.date<x.start||e.date>date||x.end&&e.date>x.end||seen.has(e.date))return null
  seen.add(e.date);list.push(e)
 }
 return list.sort((a,b)=>a.date.localeCompare(b.date))
}
function profile25(r,z,h){
 const rows=h.diagnoses.map((x,i)=>{
  const m=meta25(x.raw25||x.name),p=m.path,events=x.timeline25||[],last=events.at(-1)
  const tags=[],links=[],negative=[]
  if(x.active&&p){
   links.push(p.name)
   for(const s of p.signs){
    if(z.present22.includes(s))tags.push(s)
    if(r.obs.some(([a,b])=>a===s&&b==='Absent'))negative.push(s)
   }
   for(const t of p.tests)if(z.labs.flags.includes(t))tags.push(t)
   const f=z.fusion.rows.find(a=>a.name===p.name)
   if(f)tags.push(...f.support)
   if([1,16,17].includes(pathways15.indexOf(p))){
    const c=z.cardio.rows.find(a=>a.name===({1:'Heart failure',16:'Pneumonia',17:'Pulmonary embolism'})[pathways15.indexOf(p)])
    if(c)tags.push(...c.signs,...c.images,...c.labs)
   }
  }
  if(x.active){
   if(Object.hasOwn(track17,m.name))links.push('Lab tracking')
   for(const a of z.course?.panels||[])if(a.linked.includes(m.name)&&x.start<=a.prev.date)tags.push('Series · '+a.title)
   for(const f of z.fusion.rows)if(f.h.includes(m.name))links.push('Context · '+f.name)
  }
  const manual=(x.manual25||[]).filter(t=>x.active&&t.name===x.raw25&&t.date===r.date&&available25(z).includes(t.term)).map(t=>t.term)
  if(manual.length){links.push('Manual · '+manual.join(', '));tags.push(...manual)}
  if(manual.length<(x.manual25||[]).length)links.push('Outdated or inactive manual links excluded')
  const status=x.bad25?'Check dates':last?.state==='Resolved'?'Resolved':!x.active?'Ended · outcome unknown':last?.state||'Course unknown'
  return {...m,manual,events,status,start:x.start,end:x.end,active:x.active,links,negative,support:unique(tags),id:i}
 })
 const active=rows.filter(x=>x.active)
 const terms=unique(active.flatMap(x=>x.support))
 const pool=active.filter(x=>x.support.length)
 const cover=pool.length<=14?cover15(pool,terms):null
 const picked=cover?cover.exact.map(i=>pool[i].id):[]
 return {rows,terms,picked,cover,issues:h.issues.filter(x=>x.startsWith('Condition ')),missing:active.filter(x=>!x.support.length).length}
}
function notes25(m){
 return [m.chapter+' · '+m.status+' · '+m.start+(m.end?' through '+m.end:''),[...m.links,...(!m.active?['Historical entry']:!m.path&&!Object.hasOwn(track17,m.name)?['No condition-specific lab or symptom rule']:[])].join(' / '),...m.events.map(x=>x.date+' · '+x.state),...(m.active?['Linked findings or series · '+(m.support.join(', ')||'none'),...(m.negative.length?['Recorded absent · '+m.negative.join(', ')]:[])]:[])]
}
function summary25(a){
 return a.cover?'PvsNP · Minimum records needed for '+a.terms.length+' linked findings or series · '+a.picked.length+'. Active records without linked evidence · '+a.missing+'.':'Exact cover skipped above 14 matched records. All records retained.'
}
function report25(a){
 if(!a||!a.rows.length&&!a.issues.length)return []
 return [{title:'Documented course · no forecast',lines:[summary25(a),'Recorded states only. Overlap cannot confirm or rule out a diagnosis.',...a.issues]},...a.rows.map(m=>({title:(a.picked.includes(m.id)?'Cover · ':'')+m.title,lines:notes25(m)}))]
}
function panel25(a){
 if(!a||!a.rows.length&&!a.issues.length)return ''
 const icons=['—','↘︎','↗︎','◌','✓','↺','?']
 return `<section class="course25"><div class=row><h2>Condition course</h2><b>Recorded history</b></div>
 <p>Each marker is a dated observation. Spacing follows entry order. No future outcome is estimated.</p>
 ${a.issues.map(x=>'<p class=warn25>'+esc(x)+'</p>').join('')}
 ${a.rows.map(m=>`<article><small>${esc(m.chapter)} · ${esc(m.start)}${m.end?' – '+esc(m.end):''}${a.picked.includes(m.id)?' · Minimum cover':''}</small>
 <h3>${esc(m.title)}</h3><b>${esc(m.status)}</b>
 ${m.events.length?`<div class=rail25>${m.events.map(e=>`<div class="mark25 st${states25.indexOf(e.state)}"><strong>${icons[states25.indexOf(e.state)]}</strong><b>${esc(e.state)}</b><time>${esc(e.date)}</time></div>`).join('')}</div>`:''}
 <p>${esc(notes25(m)[1])}</p>${m.active?`<div>Linked evidence · ${esc(m.support.join(' / ')||'none')}</div>`:''}
 ${m.negative.length?'<div>Recorded absent · '+esc(m.negative.join(', '))+'</div>':''}</article>`).join('')}
 <p><b>${esc(summary25(a))}</b></p><p>Overlap summarizes entered evidence. It cannot establish cause, severity or diagnosis. Missing links do not imply safety.</p></section>`
}
const search25=Object.keys(icd25).map(k=>[k,chapter25(k),full25(k).toLowerCase()])
function lookup25(query,chapter){
 const q=query.trim().toLowerCase(),words=q.split(/\s+/),code=q.replace('.','').toUpperCase()
 const out=search25.filter(([k,c,t])=>(!chapter||chapter===c)&&(k.startsWith(code)||words.every(w=>t.includes(w))))
 const rank=([k])=>k===code?0:k.startsWith(code)&&code?1:icd25[k].toLowerCase()===q?2:icd25[k].toLowerCase().startsWith(q)?3:4
 if(q)out.sort((a,b)=>rank(a)-rank(b))
 return out
}
function picker25(d,entry,change,label,r){
 const input=d.querySelector('[data-k=name]'),host=document.createElement('div')
 input.removeAttribute('list');input.placeholder='Search by name, ICD code or type a custom entry'
 input.autocomplete='off';input.maxLength=300
 input.closest('label').after(host)
 host.className='picker25'
 host.innerHTML=`<select aria-label="Filter by system"><option value="">All groups · 63,659 ICD-10-CM codes</option>${opts(chapters25)}</select><div class=matches25></div><p class=scope25></p><div class=events25></div><button type=button class=add25>+ Dated observation</button>`
 manual25(host,r,entry,change)
 const filter=host.querySelector('select'),box=host.querySelector('.matches25'),scope=host.querySelector('.scope25')
 function info(){
  const m=meta25(input.value)
  scope.textContent=(m.k?m.chapter+' · ':'')+(m.path?m.path.name:Object.hasOwn(track17,m.name)?'Lab tracking':m.name===clot24?'Prior clot history review':'Record and track only')+' · FY 2022 reference, not for billing.'
 }
 function show(){
  info()
  const q=input.value.trim().toLowerCase()
  const old=filter.value?[]:labels17.filter(s=>s.toLowerCase().includes(q))
  const found=lookup25(q,filter.value)
  let n=0
  const draw=()=>{
   const items=old.concat(found.slice(0,n+=30).map(([k])=>full25(k)))
   box.innerHTML=`<div class=row><b>${found.length.toLocaleString()} codes · ${old.length} shortcuts</b><button type=button>Close</button></div>`
   box.querySelector('button').onclick=()=>box.replaceChildren()
   for(const name of items){
    const b=document.createElement('button');b.type='button';b.textContent=name
    b.onclick=()=>{input.value=name;entry.name=name;label();change();info();box.replaceChildren()}
    box.append(b)
   }
   if(n<found.length){const more=document.createElement('button');more.textContent='Show more';more.onclick=draw;box.append(more)}
  }
  draw()
 }
 input.addEventListener('input',show);input.addEventListener('focus',show);filter.onchange=show
 input.addEventListener('keydown',e=>{if(e.key==='Escape')box.replaceChildren()})
 info()
 const events=host.querySelector('.events25')
 function render(){
  events.innerHTML=(entry.events25||[]).map(e=>`<div class=ev25><input type=date aria-label="Observation date" value="${esc(e.date)}"><select aria-label="Recorded state">${opts(states25)}</select><button type=button aria-label="Remove observation">×</button></div>`).join('')
  Array.from(events.children).forEach((el,i)=>{
   const e=entry.events25[i],sel=el.querySelector('select')
   sel.value=e.state;sel.onchange=()=>{e.state=sel.value;label();change()}
   el.querySelector('input').oninput=t=>{e.date=t.target.value;label();change()}
   el.querySelector('button').onclick=()=>{entry.events25.splice(i,1);render();label();change()}
  })
 }
 host.querySelector('.add25').onclick=()=>{(entry.events25??=[]).push({date:'',state:'Uncertain'});render();label();change()}
 render()
}
function demo25(r){
 const date=n=>new Date(Date.parse(r.date)-86400000*n).toISOString().slice(0,10)
 r.obs=['Wheezing','Shortness of breath','Cough','Fever'].map(n=>[n,'Present'])
 r.conditions17=[['J45909',300,[[60,0],[14,1],[4,2],[0,0]]],['J189',14,[[14,1],[6,2],[0,4]]],['I10',180,[[30,0]]]].map(([k,start,events])=>({name:full25(k),start:date(start),end:'',events25:events.map(([n,s])=>({date:date(n),state:states25[s]}))}))
 return r
}
function available25(z){
 return unique([...z.present22,...z.fusion.observed,...z.fusion.flags,...z.course?.panels.map(a=>'Series · '+a.title)||[]])
}
function manual25(host,r,entry,change){
 const button=document.createElement('button'),box=document.createElement('div')
 button.type='button';button.className='link25';box.className='choices25'
 host.append(button,box)
 const title=()=>button.textContent='Link findings · '+(entry.manual25||[]).length
 title()
 button.onclick=()=>{
  if(box.childNodes.length){box.replaceChildren();return}
  const available=available25(assess14(r).z)
  const selected=entry.manual25||[]
  box.innerHTML='<p>Manual associations only. Add symptoms, lab results or imaging first. Reopen to refresh. These links do not trigger diagnostic alerts.</p>'
  for(const term of unique([...available,...selected.map(x=>x.term)])){
   const l=document.createElement('label'),c=document.createElement('input')
   c.type='checkbox';c.style.cssText='width:16px;height:16px;margin-right:7px'
   const old=selected.find(x=>x.term===term)
   c.checked=!!old
   const stale=old&&(!available.includes(term)||old.name!==entry.name.trim()||old.date!==r.date)
   l.style.cssText='display:block;padding:6px 0;overflow-wrap:anywhere'
   l.append(c,document.createTextNode(term+(stale?' · outdated, uncheck to remove':'')))
   box.append(l)
   c.onchange=()=>{
    entry.manual25=(entry.manual25||[]).filter(x=>x.term!==term)
    if(c.checked)entry.manual25.push({name:entry.name.trim(),term,date:r.date})
    change();title()
   }
  }
 }
}

function endLabel25(x,date){
 const t=events25(x,date)
 if(!t)return 'check dates'
 const last=t.at(-1)
 return last?.state==='Resolved'?'resolved '+last.date:x.end||'ongoing'
}
