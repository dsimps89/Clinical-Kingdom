const assessSources={
 throat:'https://www.nice.org.uk/guidance/ng84',
 strep:'https://www.cdc.gov/group-a-strep/hcp/clinical-guidance/strep-throat.html',
 glucose:'https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis',
 lab:'https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/',
 warning:'https://www.cdc.gov/covid/signs-symptoms/index.html'
}
const urgentTerms=['Trouble breathing','Persistent chest pain or pressure','New confusion','Unable to wake or stay awake']
const centorTerms=['Tonsillar exudate','Tender anterior cervical nodes','History of fever over 38 °C','Cough']
const assessmentTerms=()=>unique([...urgentTerms,...special15,...extra24,"Orthopnea",...pathways15.flatMap(p=>p.signs),...centorTerms,...clinicTerms,...pres,...Object.values(ed22.sym)])
const labMethods=['Reported range only','Lab A1C · suitability verified','Fasting plasma glucose · ≥8 h','Group A strep RADT','Group A strep throat culture']
function decimal14(v){
 const t=String(v??'').trim()
 return /^[-+]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(t)&&Number.isFinite(+t)?+t:null
}
function inspectResult(l,eligible){
 const v=decimal14(l.value),lo=decimal14(l.low),hi=decimal14(l.high),u=l.unit.trim(),a=[]
 const result={title:l.name+' · '+l.value+' '+u+' · '+l.date,lines:a}
 if(!l.name.trim()||!u||!l.date||!l.value.trim()){a.push('Incomplete result. Check name, date, result and units.');return result}
 if(l.low?.trim()||l.high?.trim()){
  if(lo===null||hi===null||lo>hi||v===null||u!==l.rangeUnit?.trim()||u.toLowerCase()==='qualitative')a.push('Range comparison withheld. Check both bounds, numeric value and matching units.')
  else a.push((v<lo?'Below':v>hi?'Above':'Within')+' the entered interval of '+lo+' to '+hi+' '+u+'.')
 }
 const method=labMethods.indexOf(l.method)
 if(method===1||method===2){
  const a1=method===1
  if(!eligible)a.push('Threshold withheld. Requires an adult with nonpregnant status recorded.')
  else if(v===null||v<=0||(a1&&v>100)||u!==(a1?'%':'mg/dL')||!(a1?/^(a1c|hba1c|hemoglobin a1c)$/i:/^(fpg|fasting plasma glucose)$/i).test(l.name.trim()))a.push('Threshold withheld. Check test identity, positive numeric value and units. Use '+(a1?'HbA1c in %.':'FPG in mg/dL.'))
  else{
   const [floor,cut]=a1?[5.7,6.5]:[100,126]
   a.push((v>=cut?'At or above the diabetes threshold':v>=floor?'In the prediabetes interval':'Below the prediabetes threshold')+' · NIDDK cut points '+floor+' and '+cut+' '+u+'. A diagnosis usually requires confirmation. Review assay suitability and interfering conditions.')
   result.band=v>=cut?2:v>=floor?1:0
  }
 }
 if(method===3||method===4){
  const t=l.value.trim().toLowerCase()
  if(u.toLowerCase()!=='qualitative'||!['positive','negative'].includes(t)||!/^(?:group a strep(?:tococcus)?|strep a|gas)(?: radt| throat culture)?$/i.test(l.name.trim()))a.push('Test interpretation withheld. Check strep test name, positive or negative result and qualitative units.')
  else{result.strep=t;a.push(t==='positive'?'Reported positive group A strep test. Verify test identity and clinical context.':'Reported negative group A strep test.'+(method===3?' A negative rapid test does not exclude infection. Review age-specific culture guidance.':''))}
 }
 if(!a.length)a.push('No applicable range or test rule. Review the source report.')
 return result
}
function assess14(r){
 const c=clinicalCompare(r.obs),raw=new Map(r.obs),age=decimal14(r.ageYears),adult=Number.isInteger(age)&&age>=18&&age<=120
 const positive=r.obs.filter(x=>x[1]==='Present').map(x=>x[0])
 const alerts=urgentTerms.filter(t=>positive.includes(t))
 if(positive.some(t=>['Dyspnea','Dyspnoea','Shortness of breath'].includes(t)))alerts.push('Shortness of breath')
 const status=t=>c.flags.get(t)||raw.get(t)||'Unknown'
 const problems=[]
 if(r.meds?.trim())problems.push('Review the separate medication notes in Records. Free text was not checked for allergy matches.')
 if(r.files?.length)problems.push(r.files.length+' attached file(s) require manual review.')
 if(r.tests?.trim())problems.push('Additional free-text tests in Records require manual review.')
 if(r.obs.some(([n,s])=>urgentTerms.includes(n)&&s==='Unknown'))problems.push('One or more emergency signs were marked unknown. Review immediately.')
 if(c.conflicts.length)problems.push('Conflicting findings excluded · '+unique(c.conflicts).join(', '))
 if(status('Fever')==='Absent'&&status(centorTerms[2])==='Present')problems.push('Check the timing of fever marked absent with a history over 38 °C.')
 const groups=[]
 const block=(title,lines,source='')=>groups.push({title,lines,source})
 if(alerts.length)block('Emergency warning signs recorded',[...alerts,'If these signs are occurring now, contact emergency services immediately. Do not wait for this report.'],assessSources.warning)
 const planned=periods17(r)
 const z=systems15({...r,drugList:planned.names.join(',')},c)
 const course=r.conditions17?.length||r.courses17?.length||z.trends.series.length?course17(r,z):null
 z.course=course
 z.present22=r.obs.filter(([n,state])=>state==='Present'&&!c.conflicts.includes(n)).map(x=>x[0])
 if(planned.names.includes('paxlovid')){
  if(names22(r.allergies).some(x=>['nirmatrelvir','ritonavir'].includes(x)))problems.push('Paxlovid component appears on the allergy list. Review with a clinician.')
  const past=planned.meds.filter(x=>!x.active&&['carbamazepine','phenobarbital','primidone','phenytoin','rifampin','rifapentine'].includes(x.name))
  if(past.length)z.context.push(['Prior inducer recorded · '+past.map(x=>x.name+' through '+x.end).join(', ')+'. Verify timing. Effects may persist after discontinuation.',210])
 }
 z.rx.mapping=unique([...(r.drugList||'').split(/[,;\n]/),...(r.courses17||[]).map(x=>x.name)].filter(Boolean).map(x=>x.trim()).filter(x=>drug21(x)&&drug21(x)!==x.toLowerCase()).map(x=>x+' → '+drug21(x)))
 z.fusion=join23(r,z,planned)
 z.cardio=cardio24(r,z,planned)
 z.profile25=profile25(r,z,planned)
 if(typeof neural26==='function')z.nn26=neural26(z,r)
 const today=(r.labs||[]).filter(l=>l.date&&l.date===r.date)
 const tests=today.map(l=>inspectResult(l,adult&&r.pregnancy==='Not pregnant'&&!z.preg))
 if(new Set(tests.map(t=>t.strep).filter(Boolean)).size>1)problems.push('Discordant strep results. Verify collection dates and methods.')
 if(new Set(tests.map(t=>t.band).filter(v=>v!==undefined)).size>1)problems.push('Glucose categories differ. Review timing and assay reliability.')
 const throat=status('Sore throat')==='Present'
 let score=null
 if(throat&&adult&&r.acute==='Yes'){
  const values=centorTerms.map(t=>status(t)),points=values.filter((s,i)=>s===(i===3?'Absent':'Present')).length
  const unknown=values.filter(s=>s==='Unknown').length
  score=[points,points+unknown]
  block('Centor · '+(unknown?points+'–'+(points+unknown)+' possible points':points+' of 4 points'),[...centorTerms.map((t,i)=>t+' · '+values[i]+(values[i]==='Unknown'?' · unresolved':values[i]===(i===3?'Absent':'Present')?' · +1':'')),'Adult acute sore throat. Each criterion counts once. Cough scores only when explicitly absent. This score alone cannot identify group A strep.'],assessSources.throat)
 }else if(throat)problems.push('Centor withheld. Confirm age 18–120 and acute sore throat to use this pathway.')
 if(throat||tests.some(t=>t.strep))block('Group A strep evidence',[...tests.filter(t=>t.strep).map(t=>t.title),'Review rapid antigen or throat culture evidence with the clinical presentation. Symptoms alone may not distinguish viral and streptococcal pharyngitis.'],assessSources.strep)
 for(const [i,t] of tests.entries()){
  const l=today[i]
  block(t.title,[l.method||labMethods[0],...t.lines],t.band!==undefined?assessSources.glucose:t.strep?assessSources.strep:assessSources.lab)
 }
 const names=s=>unique((s||'').split(/[,;\n]/).map(mapped21).filter(Boolean))
 const duplicates=planned.names.filter(n=>names(r.allergies).includes(n))
 if(duplicates.length)problems.push('Medication also listed under allergies · '+duplicates.join(', ')+'. Verify with the clinician or pharmacist.')
 const missing=[['ageYears','age'],['duration','duration'],['history','history and exposures'],['drugList','medication list'],['allergies','allergy history']].filter(([k])=>!r[k]?.trim()&&!(k==='drugList'&&planned.current.length)).map(x=>x[1])
 if(missing.length)problems.push('Missing context · '+missing.join(', '))
 if(!r.obs.length)problems.push('No structured findings entered.')
 if(!tests.length)problems.push('No dated lab result on the encounter date.')
 if(c.extra.length)problems.push('Outside infection profiles · '+c.extra.join(', '))
 const unknown=r.obs.filter(x=>x[1]==='Unknown').map(x=>x[0])
 if(unknown.length)problems.push('Explicitly unknown · '+unknown.join(', '))
 const seen=[...c.flags].filter(x=>x[1]==='Present').map(x=>x[0])
 const candidates=c.rows.filter(x=>x.Present.length>=2)
 const single=c.rows.filter(x=>x.Present.length===1)
 const labelMap=new Map(reports.flatMap(x=>[...x.findings,...x.labs.map(l=>l[0])]).map(k=>[k.toLowerCase(),k]))
 const target=unique([...seen,...c.extra.filter(x=>raw.get(x)==='Present'),...today.filter(l=>l.value.trim()).map(l=>l.name.trim()).filter(Boolean)].map(k=>labelMap.get(k.toLowerCase())||k))
 const cover=reportCover(reports.map(x=>({...x,outcome:undefined})),target)
 const selected=reports.filter(x=>cover.exact.includes(x.id))
 const lines=['Greedy · '+(cover.greedy.join(', ')||'none')+'   /   Exact · '+(cover.exact.join(', ')||'none'),'Covered · '+(cover.possible.join(', ')||'none'),'Uncovered · '+(cover.missing.join(', ')||'none'),...selected.map(x=>x.id+' · '+x.name+' · '+x.outcome+' · '+reportLinks[x.source]),'All 256 subsets of eight CDC reports checked. Only recorded finding and lab names are matched. Values, severity and outcomes are not used to predict this case.']
 if(target.length)block('PvsNP · '+cover.possible.length+' of '+target.length+' terms covered',lines)
 return {course,z,score,alerts,problems,groups,candidates,single,cover,tests,duplicates}
}
const intake14={code:'Case ID',date:'Encounter date',ageYears:'Age in years',sex:'Sex as recorded',pregnancy:'Pregnancy status',duration:'Symptom duration',acute:'Acute sore throat',history:'History and exposures',vitals:'Vitals and exam notes',drugList:'Current drug names',allergies:'Allergy names',impression:'Clinician assessment',outcome:'Follow-up and outcome'}
const limits14='Research use only. No diagnosis, triage clearance or prescription. Text, attachments and vital signs require manual review. An empty warning list cannot establish safety.'
function sample14(kind){
 const r=blank();Object.assign(r,{code:'DEMO-'+kind,ageYears:'34',duration:'3 days',sex:'Female',pregnancy:'Not pregnant',history:'Fictional teaching example',drugList:'None reported',allergies:'None known',labs:[],dirty:true})
 if(kind==='COURSE')return demo25(r)
 if(kind==='DUAL')return dual24(r)
 if(kind==='FUSION')return demo23(r)
 if(kind==='COMBINED')return demo17(r)
 if(kind==='TRENDS')return case16(r)
 if(['SYSTEMS','MUSCLE'].includes(kind))return teaching15(r,kind)
 if(kind==='THROAT'){
  r.acute='Yes';r.obs=[['Sore throat','Present'],['Fever','Present'],['Cough','Absent'],[centorTerms[0],'Present'],[centorTerms[1],'Unknown'],[centorTerms[2],'Present']]
 }else if(kind==='GLUCOSE'){
  r.duration='Screening visit';r.labs=[{name:'HbA1c',value:'6.6',unit:'%',date:r.date,method:labMethods[1]},{name:'FPG',value:'118',unit:'mg/dL',date:r.date,method:labMethods[2]}]
 }else{
  r.obs=['Fever','Headache','Pain behind eyes','Rash'].map(t=>[t,'Present']).concat([['Cough','Absent'],['Joint pain','Unknown']])
  r.labs=[{name:'Platelets',value:'115',unit:'10⁹/L',date:r.date,low:'150',high:'400',rangeUnit:'10⁹/L'}]
 }
 return r
}
function assessment14(o,r){
 r.labs??=[]
 const select=(k,values)=>`<label>${intake14[k]}<select id="a_${k}">${opts(values)}</select></label>`
 const f=k=>field('a_'+k,intake14[k],r[k]||'',k==='date'?'date':'text',k==='ageYears'?3:120)
 const area=k=>`<label>${intake14[k]}<textarea rows=2 maxlength=4000 id="a_${k}">${esc(r[k]||'')}</textarea></label>`
 o.innerHTML=`<div id=assess>
 <div class="row aTop"><div><b id=dirty>${r.dirty?'Unsaved edits':'Local workspace'}</b> · Fictional data only</div><div class=row><select aria-label="Fictional sample" id=sample14>${opts(['Fever and rash','Sore throat','Glucose screening','Multi-system review','Statin interaction','Lab follow-up','Combined follow-up','Integrated review','Heart & lung overlap','Condition course'])}</select><button id=load14>Load example</button><button id=new14>New case</button></div></div>
 <div class=aCols><div id=aForm><section><div class=row><h2>Case information</h2><button class=primary id=run14>Run assessment</button></div>
 <div class=two>${f('code')+f('date')+f('ageYears')+f('sex')+select('pregnancy',['Unknown','Not pregnant','Pregnant'])+f('duration')}</div>
 <div id=history17></div><details ${r.drugList?"open":""}><summary>History, vitals and medications</summary><div class=two>${area('drugList')+area('allergies')}</div><details><summary>History and vitals</summary>${area('history')+area('vitals')}</details><p>Separate generic drug names with commas. Omit doses and brands. Use one ingredient per entry.<details><summary>Supported pairs (${pairs15.length})</summary><input aria-label="Search drug pairs" id=drugFind16 placeholder="Search generic drug names"><div id=rxList16></div></details></p></details></section>
 <section id=images23></section><section><h2>Findings</h2><div class=row><input type=search id=filter14 placeholder="Find a sign or symptom" aria-label="Filter findings"><select id=term14 aria-label="Finding"></select></div><div class=row id=states14>${['Present','Absent','Unknown'].map(t=>`<button>${t}</button>`).join('')}</div><div id=signs14></div><div id=throat14>${select('acute',['Unknown','Yes','No'])}<button id=criteria14>Add missing Centor criteria</button></div><div id=warn14></div></section>
 <section><div class=row><h2>Lab results</h2><button id=addlab>Add result</button></div><p>To plot results over time, repeat the same test name, units and lab / method ID on different dates within this case. Include specimen type in the ID.</p><div id=labrows></div><p><details><summary>System lab names and formats</summary>Numeric · ${tests15.filter(k=>!qualitative15.includes(k)).join(", ")}. Enter both bounds and repeat the units. For ${qualitative15.join(", ")} use Positive or Negative and qualitative units. System rules require the encounter date.</details>Use the interval and units printed on the report. Select a pathway only after verifying its prerequisites, including A1C assay suitability. No unit conversion.</p></section>
 <section>${area('impression')+area('outcome')}<button id=save14>Save case</button></section></div>
 <div id=aResult></div></div></div>`
 if(r.code.startsWith('DEMO-'))R('#sample14').selectedIndex=Math.max(0,['DEMO-RASH','DEMO-THROAT','DEMO-GLUCOSE','DEMO-SYSTEMS','DEMO-MUSCLE','DEMO-TRENDS','DEMO-COMBINED','DEMO-FUSION','DEMO-DUAL','DEMO-COURSE'].indexOf(r.code))
 const findPair=()=>{const q=val('drugFind16').toLowerCase()
 R('#rxList16').innerHTML=pairs15.filter(p=>(p.a+' + '+p.b).includes(q)).map(p=>`<details><summary>${esc(p.a+' + '+p.b)}</summary><p>${esc(p.desc)}</p><div class=aSource>${esc(refs15[p.src])}</div></details>`).join('')||'No entry. Check with a pharmacist.'}
 R('#drugFind16').oninput=findPair;findPair()
 const findings26=R('#filter14').closest('section')
 R('#aForm').prepend(findings26)
 historyEditor17(r,change);editor23(r,change)
 const result=R('#aResult')
 function resetResult(){result.innerHTML=typeof start26==='function'?start26():'<section>Model unavailable. Check neural26.js and refresh.</section>'}
 function change(){r.dirty=true;delete r.assessed14;delete r.assessed17;R('#dirty').textContent='Unsaved edits';resetResult();alerts()}
 function alerts(){const a=r.obs.filter(([t,v])=>v==='Present'&&[...urgentTerms,...special15.slice(0,5),'Dyspnea','Dyspnoea','Shortness of breath'].includes(t));R('#warn14').innerHTML=a.length?'<div class=aDanger>Emergency signs recorded. If current, contact emergency services immediately.</div>':''}
 function replace14(obj){const apply=()=>{current=obj;go(23)};if(r.dirty)dialog('Replace unsaved entries?','This clears unsaved edits to the current case.','Replace',apply);else apply()}
 R('#new14').onclick=()=>replace14(blank())
 R('#load14').onclick=()=>replace14(sample14(['RASH','THROAT','GLUCOSE','SYSTEMS','MUSCLE','TRENDS','COMBINED','FUSION','DUAL','COURSE'][R('#sample14').selectedIndex]))
 for(const k of Object.keys(intake14)){
  const input=R('#a_'+k)
  if(input.tagName==='SELECT')input.value=r[k]||'Unknown'
  input.oninput=()=>{r[k]=input.value;change()}
 }
 function signs(){
  R('#signs14').innerHTML=r.obs.map(([t,s],i)=>`<div class=aSign><span>${esc(t)}</span><select aria-label="State for ${esc(t)}">${opts(['Present','Absent','Unknown'])}</select><button aria-label="Remove ${esc(t)}">×</button></div>`).join('')
  R('#signs14').querySelectorAll('.aSign').forEach((row,i)=>{
   const s=row.querySelector('select');s.value=r.obs[i][1];s.onchange=()=>{r.obs[i][1]=s.value;change();signs()}
   row.querySelector('button').onclick=()=>{r.obs.splice(i,1);change();signs()}
  })
  R('#throat14').hidden=!r.obs.some(x=>x[0]==='Sore throat'&&x[1]==='Present')
  alerts()
 }
 R('#criteria14').onclick=()=>{for(const t of centorTerms)if(!r.obs.some(x=>x[0]===t))r.obs.push([t,'Unknown']);change();signs()}
 const filter=()=>{R('#term14').innerHTML=opts(assessmentTerms().filter(t=>t.toLowerCase().includes(val('filter14').toLowerCase())))}
 R('#filter14').oninput=filter;filter()
 R('#states14').querySelectorAll('button').forEach(b=>b.onclick=()=>{const t=val('term14');if(!t)return;const m=new Map(r.obs);m.set(t,b.textContent);r.obs=[...m];change();signs()})
 labEditor(r,change);signs()
 R('#save14').onclick=()=>task(async()=>{await saveCase();go(23);toast('Saved locally.')})
 R('#run14').onclick=()=>{
  if(!r.images23.length&&!r.obs.length&&!r.labs.length&&!r.drugList?.trim()&&!r.conditions17.length&&!r.courses17.length){toast('Add a finding, lab result or medication first.');return}
  const issues=periods17(r).issues.filter(s=>s.includes('enter one name'))
  if(issues.length){toast(issues[0]);return}
  if(r.target17?.trim()&&!(decimal14(r.target17)>0&&decimal14(r.target17)<=100)){toast('Enter a numeric A1C goal above 0 and up to 100%.');return}
  if(r.ageYears?.trim()&&(!/^\d+$/.test(r.ageYears.trim())||+r.ageYears>120)){toast('Age must be a whole number from 0 to 120 or blank.');return}
  r.assessed14=true;r.assessed17=true;r.dirty=true;R('#dirty').textContent='Unsaved assessment';R('#msg').textContent=''
  render14(r,result);result.scrollIntoView({block:'start'})
 }
 result.onclick=e=>{if(e.target.id==='runAgain14')R('#run14').click()}
 if(r.assessed17&&r.assessed14)render14(r,result);else resetResult()
}
function render14(r,el){
 const a=assess14(r)
 const covered=a.cover.possible.length,total=covered+a.cover.missing.length
 const list=items=>items.map(t=>`<div class=aLine>${esc(t)}</div>`).join('')
 const card=b=>`<section class="${b.title.startsWith('Emergency')?'aDanger':''}"><h2>${esc(b.title)}</h2>${list(b.lines)}${b.source?`<div class=aSource>${esc(b.source)}</div>`:''}</section>`
 const top=a.groups.filter(b=>!b.title.startsWith('PvsNP'))
 const pvs=a.groups.filter(b=>b.title.startsWith('PvsNP'))
 el.innerHTML=`<section class=aSummary><div class=row><strong>ASSESSMENT &nbsp; / &nbsp; ${esc(r.code||'Unnamed case')}</strong><button id=pdf14>Save & PDF</button></div><div class=aNums>${[[r.obs.length,'Findings'],[r.labs.length,'Lab entries'],[new Set(a.z.rows.map(p=>p.sys)).size+' / 12','Systems matched'],[a.z.rx.hits.length,'Pair flags']].map(([v,k])=>`<div><b>${v}</b>${k}</div>`).join('')}</div>${limits14}</section>
 ${top.filter(b=>b.title.startsWith('Emergency')).map(card).join('')}
 ${show15(a.z)}
 ${top.filter(b=>!b.title.startsWith('Emergency')).map(card).join('')}
 ${a.problems.length?`<section class=aCheck><h2>Review before interpretation</h2>${list(a.problems)}</section>`:''}
 ${pvs.map(g=>`<section class=aCase><h2>${esc(g.title)}</h2><div class=aFilled><i style="width:${100*covered/(total||1)}%"></i></div>
 <p>Smallest set of published reports covering the available terms · <b>${esc(a.cover.exact.join(' + ')||'none')}</b></p>
 ${list(g.lines.slice(1,3))}
 <details><summary>See the 256-subset check and source cases</summary>${list([g.lines[0],...g.lines.slice(3)])}</details>
 <div class=aLine>Coverage measures shared names only. It cannot predict a diagnosis or outcome.</div></section>`).join('')}
 <section><h2>Infection comparison</h2><p class=aWeak>${a.candidates.length} of 23 references share two or more findings. These are unranked symptom matches. Lab values do not rank the list. Missing or absent findings cannot exclude disease.</p>
 ${a.candidates.map(x=>`<details><summary>${esc(x.name)} · ${x.Present.length} shared</summary>${list(['Shared · '+x.Present.join(', '),'Absent · '+(x.Absent.join(', ')||'—'),'Unknown · '+(x.Unknown.join(', ')||'—'),'Unrecorded · '+(x.Unrecorded.join(', ')||'—')])}<div class=aSource>${x.url}</div></details>`).join('')||'No profile shares two findings.'}
 <details><summary>Single matches · ${a.single.length}</summary>${list(a.single.map(x=>x.name+' · '+x.Present[0]))}</details></section>
 <section><h2>Medication review</h2>${list(['Drug names · '+(a.z.rx.names.join(', ')||'Unknown'),'Allergy names · '+(r.allergies||'Unknown'),'Only listed pairs checked. Dosing and interactions require professional review.'])}<button onclick="go(20)">Pharmacology library</button></section>`
 bind15(a.z)
 R('#pdf14').onclick=()=>dialog('Save case and unencrypted PDF?','The report includes clinical data and assessment results outside any workspace password protection.','Save PDF',async()=>{await saveCase();go(23);await reportPDF(current,db)})
}
