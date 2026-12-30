const targets18=[
 ['Kidney function','Serum creatinine','Kidney function review',/^(9:58[45]|10:N1[78])/,'584–585 / N17–N18'],
 ['Low sodium','Sodium','Low sodium review',/^(9:2761|10:E871)$/,'276.1 / E87.1'],
 ['Heart failure','NT-proBNP','Heart failure review',/^(9:428|10:I50)/,'428 / I50'],
 ['Acute pancreatitis','Lipase','Pancreatic inflammation review',/^(9:5770$|10:K85)/,'577.0 / K85']
]
function replay18(labs,rx,signs=[]){
 const date='2000-01-01'
 const drugList=rx.map(([n])=>n.toLowerCase()).filter(n=>drugNames15.includes(n)).join(',')
 const z=assess14({date,obs:signs.map(x=>[x,'Present']),drugList,labs:labs.map(([name,,value,low,high,unit])=>({date,name,value,low,high,unit,rangeUnit:unit}))}).z
 const names=ids=>ids.map(i=>z.rows[i].name)
 return {exact:names(z.cover.exact),greedy:names(z.cover.greedy),all:z.rows.map(x=>x.name),rx:z.rx.names,hits:z.rx.hits.length}
}
function bench18(first=true,method='exact'){
 const runs=sample18.cases.filter(c=>!first||c.first).map((c,i)=>({c,i,p:replay18(c.labs,c.rx)}))
 const groups=targets18.map(([name,lab,rule,re,codes])=>{
 const rows=runs.filter(x=>x.c.labs.some(l=>l[0]===lab)).map(x=>{
 const match=x.c.codes.filter(pair=>re.test(pair.join(':'))).map(a=>a[1])
 return {...x,match,flag:x.p[method].includes(rule),ref:!!match.length}
 })
 const count=(a,b)=>rows.filter(x=>x.ref===a&&x.flag===b).length
 return {name,lab,rule,codes,rows,tp:count(true,true),fn:count(true,false),fp:count(false,true),tn:count(false,false)}
 })
 return {runs,groups}
}
function audit18(){
 const host=document.querySelector('article')
 host.innerHTML=`<div id="audit18"><div class="bar18"><h1>Assessment benchmark</h1><select id="scope18"><option>First eligible admission</option><option>All eligible admissions</option></select><select id="mode18"><option value="exact">PvsNP · Exact cover</option><option value="greedy">Greedy cover</option><option value="all">All review flags</option></select><button class="primary" id="run18">Run again</button></div><div id="results18"></div></div>`
 const q=s=>host.querySelector(s)
 function run(){
 const first=q('#scope18').selectedIndex===0,{runs,groups}=bench18(first,q('#mode18').value)
 const num=f=>runs.filter(f).length,dead=num(x=>x.c.death),n=runs.length
 const rate=(a,b)=>b?Math.round(a/b*100)+'%':'—'
 const meter=(a,b)=>b?`<div class="meter18"><span style="width:${100*a/b}%"></span></div>`:''
 const stat=(v,l,t)=>`<div><strong>${v}</strong>${l}<small>${t}</small></div>`
 const diff=num(({p})=>p.exact.join()!=p.greedy.join()||p.all.join()!=p.exact.join())
 const cases=[replay18([['Lipase',0,'12','10','60','U/L']],[]),replay18([['Lipase',0,'12','10','60','U/L']],[],['Upper abdominal pain','Vomiting']),replay18([['Sodium',0,'128','135','145','mEq/L']],[])]
 q('#results18').innerHTML=`<div class="intro18">MIMIC-IV Demo 2.2 &nbsp; / &nbsp; First 24 hours &nbsp; / &nbsp; ${sample18.total} admissions screened · ${sample18.cases.length} eligible · ${first?'one per person':'includes repeat patients'}</div>
 <div class="stats18">${stat(n,first?'People assessed':'Admissions assessed','Diagnosis codes withheld')}${stat(num(x=>x.p.rx.length),'Medication matches','At least one exact name')}${stat(n-dead,'Discharged alive',dead+' in-hospital deaths')}${stat(diff,'Different flag sets','Exact vs greedy vs all')}</div>
 <section><h2>Review flags compared with hospital codes</h2><p>Only admissions with an eligible test for that row are scored. A missing code does not rule out disease.</p>
 <table><thead><tr><th>Review</th><th>Tested</th><th>Flag + code</th><th>Missed code</th><th>Flag only</th><th>Neither</th><th>Codes caught</th><th>Flags coded</th></tr></thead><tbody>
 ${groups.map(({name,lab,rows,tp,fn,fp,tn})=>`<tr><td><b>${name}</b><small>${lab}</small></td><td>${rows.length}</td><td>${tp}</td><td class="${fn?'warn18':''}">${fn}</td><td>${fp}</td><td>${tn}</td><td><b>${rate(tp,tp+fn)}</b> · ${tp}/${tp+fn}${meter(tp,tp+fn)}</td><td>${rate(tp,tp+fp)} · ${tp}/${tp+fp}</td></tr>`).join('')}</tbody></table>
 <p>— No denominator. Each admission can appear in multiple rows. Outcomes are observed only. No diagnosis or mortality prediction.</p></section>
 <section><div class="bar18"><h2>Case review</h2><select id="group18">${groups.map(g=>'<option>'+g.name+'</option>').join('')}</select><select id="filter18"><option>Missed code</option><option>Flag only</option><option>Flag + code</option><option>Neither</option><option>All tested</option></select><select aria-label="Case" id="case18"></select></div><div id="detail18"></div></section>
 <section><h2>Published cases · separate from cohort</h2>
 <p><b>CT-confirmed pancreatitis</b> · Lipase 12 U/L (10–60) alone → ${cases[0].exact.join()||'no flag'}. With upper abdominal pain and vomiting → ${cases[1].exact.join()||'no flag'}. Fluids and analgesia, improved and discharged. PMC13572928.</p>
 <p><b>Hyponatremia</b> · Initial sodium 128 mEq/L (135–145) → ${cases[2].exact.join()||'no flag'}. Discharged on betahistine, returned three days later. Symptoms improved after treatment with hypertonic saline. The engine did not identify SIADH. PMC7263243.</p></section>
 <section><details><summary>Protocol, limitations and sources</summary>
 <p>Johnson et al. MIMIC-IV Clinical Database Demo v2.2 · PhysioNet · ODbL. Derived from admissions, labevents, emar and diagnoses_icd with local checksum verification. This data was previously embedded in the project. No independent holdout or adjudication.</p>
 <p>First stored eligible numeric blood result per test with both bounds and units, collected and stored from admission through 24 h or discharge. At least one administered medication charted and stored in that window, a hospital code and known survival required. No symptoms inferred. Exact generic names only. Co-administration within a day cannot verify interactions. No longitudinal treatment intervals inferred.</p>
 <p>ICD-9-CM / ICD-10-CM groups · ${groups.map(g=>g.name+' '+g.codes).join(' · ')}. Any diagnosis position. Codes may describe later events. Kidney review combines acute and chronic codes. Each row compares a review flag with a related code family. No credit for untested rows.</p>
 <p>Codes caught = matched flags divided by coded admissions tested. Flags coded = matched flags divided by all flags in that row. Exact cover minimizes review patterns needed to cover reachable evidence. No fitting, diagnostic probabilities or outcome scoring.</p></details></section>`
 function list(){
 const g=groups[q('#group18').selectedIndex],i=q('#filter18').selectedIndex
 const rows=g.rows.filter(x=>[x.ref&&!x.flag,!x.ref&&x.flag,x.ref&&x.flag,!x.ref&&!x.flag,true][i])
 const sel=q('#case18')
 sel.innerHTML=rows.length?rows.map((x,j)=>'<option>Case '+(x.i+1)+' · '+(j+1)+' of '+rows.length+'</option>').join(''):'<option>No cases</option>'
 sel.onchange=()=>{
 const x=rows[sel.selectedIndex]
 if(!x){q('#detail18').textContent='No qualifying admissions in this group.';return}
 const {c,p}=x
 q('#detail18').innerHTML=`<div class="split18"><div><b>Evidence available to the engine</b>${c.labs.map(([name,t,v,l,h,u])=>'<div>'+esc(name+' '+v+' '+u+' · range '+l+'–'+h+' · '+t+' h')+'</div>').join('')}<div>Matched medicines · ${esc(p.rx.join(', ')||'none')}</div></div><div><b>Result and withheld record</b><div>${esc(g.name)} · ${x.flag?'flagged':'no flag'} · ${esc(x.match.join(', ')||'no matching code')}</div><div>${c.death?'In-hospital death':'Discharged alive'} · observed</div><div>${p.hits} medication pair flags · unverified</div></div></div>
 <details><summary>All administered names and earliest times · ${c.rx.length} names</summary>${esc(c.rx.map(([n,t])=>n+' ('+t+' h)').join(' · '))}</details><details><summary>All hospital codes · ${c.codes.length} entries</summary>${esc(c.codes.map(([v,k])=>'ICD-'+v+' '+k).join(' · '))}</details>`
 };sel.onchange()
 }
 q('#filter18').onchange=q('#group18').onchange=list;list()
 }
 q('#run18').onclick=q('#scope18').onchange=q('#mode18').onchange=run;run()
}
