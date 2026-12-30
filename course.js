const courseSources={
 kidney:'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf',
 diabetes:'https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/diabetic-kidney-disease',
 medicine:'https://www.niddk.nih.gov/health-information/kidney-disease/keeping-kidneys-safe',
 glucose:'https://www.niddk.nih.gov/health-information/diagnostic-tests/a1c-test'
}
const track17={
 'Chronic kidney disease':['egfr','uacr','serum creatinine','potassium','sodium'],
 'Type 2 diabetes':['hba1c','fpg','egfr','uacr'],
 'Type 1 diabetes':['hba1c','fpg','egfr','uacr'],
 'Hypertension':['egfr','uacr','serum creatinine','potassium'],
 'Heart failure':['bnp','nt-probnp','serum creatinine','potassium','sodium'],
 'Iron deficiency':['hemoglobin','ferritin'],
 'Hypothyroidism':['tsh','free t4'],
 'Hyperthyroidism':['tsh','free t4'],
 'Chronic liver disease':['alt','ast','total bilirubin','albumin','alkaline phosphatase'],
 'Inflammatory arthritis':['crp','rheumatoid factor'],
 'Gout':['uric acid']
}
const labels17=[...Object.keys(track17),clot24]
function key17(s){
 const v=s.toLowerCase().trim()
 return new Map([['a1c','hba1c'],['hemoglobin a1c','hba1c'],['fasting plasma glucose','fpg'],['urine albumin-to-creatinine ratio','uacr'],['urine acr','uacr'],['hgb','hemoglobin'],['estimated gfr','egfr']]).get(v)||v
}
const day17=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s
const text17=x=>x.name.trim()+' · '+(x.start||'unknown start')+' – '+(x.end||'ongoing')
function periods17(r){
 const date=r.date,issues=[],active=[],prior=[],meds=[],diagnoses=[]
 for(const [rows,drug] of [[r.conditions17||[],false],[r.courses17||[],true]]){
  for(const [i,x] of rows.entries()){
   const name=x.name.trim(),tag=(drug?'Medication ':'Condition ')+(i+1)
   if(!name||!day17(date)||!day17(x.start)||x.start>date||(x.end&&(!day17(x.end)||x.end<x.start||x.end>date))||(drug&&/[,;\n]/.test(name))){
    issues.push(tag+' · enter one name, a start date and an optional last day in order through the encounter date.');continue
   }
   const entry={...x,name:drug?mapped21(name):name,active:!x.end||x.end===date}
   if(drug)meds.push(entry)
   else {
    const t=events25(x,date)
    entry.raw25=name;entry.name=meta25(name).name;entry.timeline25=t||[];entry.bad25=!t
    if(!t)issues.push(tag+' · check observation dates. Use one per day within the condition and encounter dates. Course excluded, history retained.')
    if(t?.at(-1)?.state==='Resolved')entry.active=false
    diagnoses.push(entry)
   }
   if(entry.active)active.push(entry);else prior.push(entry)
  }
 }
 const current=unique(meds.filter(m=>m.active).map(m=>m.name))
 const undated=unique((r.drugList||'').split(/[,;\n]/).map(mapped21).filter(s=>s&&!['none','none reported','none known','unknown'].includes(s)))
 for(const n of undated)if(meds.some(x=>x.name===n)&&!current.includes(n))issues.push(n+' · listed as both current and stopped. Retained in current screening until reconciled.')
 if(current.length&&/^none( reported| known)?$/i.test((r.drugList||'').trim()))issues.push('The current list says none but ongoing medication periods were entered. Check both lists.')
 return {issues,meds,diagnoses,current,undated,active,prior,conditions:unique(diagnoses.filter(d=>d.active).map(d=>d.name)),names:unique([...current,...undated])}
}
function intervals17(h,date){
 const history=[],seen=new Set()
 for(const pair of pairs15){
  const a=h.meds.filter(m=>m.name===pair.a),b=h.meds.filter(m=>m.name===pair.b)
  for(const x of a)for(const y of b){
   const start=x.start>y.start?x.start:y.start,end=[x.end||date,y.end||date].sort()[0]
   const label=pair.a+' + '+pair.b+' · '+start+' to '+end
   if(start<=end&&!seen.has(label)){seen.add(label);history.push({start,end,label,current:end===date,source:refs15[pair.src]})}
  }
 }
 return history.sort((a,b)=>b.end.localeCompare(a.end))
}
function trajectory17(t){
 const last=t.last,prev=t.points.at(-2),d=last.v-prev.v
 const span=(Date.parse(last.date)-Date.parse(prev.date))/86400000
 let label='Direction only',out=false
 const comparable=last.range===prev.range&&last.range!=='unverified'
 const distance=p=>Math.max(p.lo-p.v,p.v-p.hi,0)
 if(comparable){
  const a=distance(prev),b=distance(last)
  if(!b)label=a?'Returned to interval':'Within interval'
  else{
   out=true
   label=a===0?'Crossed outside interval':(prev.v<prev.lo)!==(last.v<last.lo)?'Changed sides outside interval':b>a?'Farther outside interval':b<a?'Closer, still outside':'Still outside interval'
  }
 }
 const value=(d>0?'+':'')+Number(d.toPrecision(5))
 let run=0
 for(let i=t.points.length-1;i>0&&Math.sign(t.points[i].v-t.points[i-1].v)===Math.sign(d);i--)run++
 const windowText=t.days+' days · '+t.points.length+' results · '+run+' consecutive '+(d>0?'increase':d<0?'decrease':'unchanged interval')+(run===1?'':'s')
 return {windowText,label,out,span,prev,last,delta:d,line:t.name+' · '+prev.v+' → '+last.v+' '+t.unit+' · '+value+' in '+span+' days'}
}
function course17(r,z){
 const h=periods17(r),periods=intervals17(h,r.date),active=h.conditions
 const facts=[],notes=[...h.issues],panels=[],links=[],events=[]
 const add=(title,lines,source='')=>facts.push({title,lines,source})
 const known=active.includes('Chronic kidney disease'),dm=active.some(n=>n==='Type 1 diabetes'||n==='Type 2 diabetes')
 const now=z.trends.series.filter(t=>t.last.date===r.date)
 const audit=key=>now.filter(t=>key17(t.name)===key).length===1&&r.labs.filter(l=>l.date===r.date&&key17(l.name||'')===key).length===1
 const age=decimal14(r.ageYears),eligible=Number.isInteger(age)&&age>=18&&age<=120&&r.pregnancy==='Not pregnant'&&!z.preg
 for(const t of now){
  const a=trajectory17(t),key=key17(t.name)
  const linked=active.filter(n=>Object.hasOwn(track17,n)&&track17[n].includes(key))
  const changes=h.meds.flatMap(m=>[m.start>a.prev.date&&m.start<=r.date?'Started '+m.name+' · '+m.start:'',m.end&&m.end>=a.prev.date&&m.end<r.date?'Last recorded day of '+m.name+' · '+m.end:''].filter(Boolean))
  const title=t.name+' ['+t.unit+' · '+t.source+']'
  panels.push({...a,title,linked,changes,t})
  const signal=review19(t)
  if(signal)add('Recent lab review · '+title,[...signal,'Seven calendar dates including today. Historical abnormalities may have resolved. Confirm collection times, baseline and clinical context. No diagnosis inferred.'],t.name==='Sodium'?'Entered laboratory reference interval':'https://www.kidney.org/sites/default/files/PIIS027263861300471X.pdf')
  const evidence=[...linked.map(n=>'Condition · '+n)]
  for(const m of h.meds)if(m.start<=r.date&&(!m.end||m.end>=a.prev.date))evidence.push('Course · '+text17(m))
  links.push({name:title,support:unique(evidence)})
  if(linked.length>1)events.push(t.name+' connects '+linked.join(' and '))
  if(!audit(key)){notes.push(t.name+' · ambiguous current results. Disease thresholds withheld.');continue}
  if(known&&['egfr','uacr'].includes(key)){
   const ok=key==='egfr'?['mL/min/1.73m²','mL/min/1.73 m²','mL/min/1.73m2','mL/min/1.73 m2'].includes(t.unit):['mg/g','mg/mmol'].includes(t.unit)
   const priorCKD=h.diagnoses.some(d=>d.name==='Chronic kidney disease'&&d.active&&d.start<=a.prev.date)
   if(!priorCKD||!eligible||!ok||a.prev.v<=0||a.last.v<0||key==='egfr'&&!a.last.v){notes.push(t.name+' · kidney rule withheld. Verify established CKD before both results, adult eligibility, nonpregnant status, units and numeric values.');continue}
   if(key==='egfr'){
    const ratio=a.last.v/a.prev.v
    if(r.hemo17!=='No'&&r.hemo17!=='Yes')notes.push('eGFR · specify whether a hemodynamically active therapy was started between the last two tests. Threshold withheld.')
    else if(r.hemo17==='Yes'?ratio<0.7:ratio<0.8||ratio>1.2){
     add('Kidney function change for review',[a.line,(Math.abs(ratio-1)*100).toFixed(1)+'% '+(ratio<1?'decrease':'increase')+' exceeds the KDIGO '+(r.hemo17==='Yes'?'30% decline criterion after treatment initiation (2.1.4).':'20% change criterion (2.1.3).'),'Review test comparability, acute illness, fluid status and treatment timing. This does not establish chronic progression.'],courseSources.kidney)
    }
   }else if(t.last.v/a.prev.v>=2)add('Urine albumin change for review',[a.line,'UACR at least doubled. Review variability and confirm the finding (KDIGO 2.1.5).'],courseSources.kidney)
  }
  if(dm&&key==='hba1c'&&t.unit==='%'&&a.prev.v>0&&a.last.v>0&&a.prev.v<=100&&a.last.v<=100){
   const target=decimal14(r.target17)
   add('Diabetes follow-up',[a.line,'Change of '+Number(a.delta.toPrecision(5))+' percentage points. '+(target>0&&target<=100?'Latest value '+(t.last.v>target?'above':t.last.v===target?'at':'below')+' the entered goal of '+target+'%.':'No individual goal applied.'),'A1C reflects about three months of glucose exposure. Verify assay reliability and personal goals.'],courseSources.glucose)
  }
 }
 if(known&&dm)add('Diabetes and chronic kidney disease',['Review eGFR and urine albumin together. Coexistence cannot establish the cause of kidney disease.'],courseSources.diabetes)
 const nsaid=h.names.filter(n=>['ibuprofen','naproxen'].includes(n))
 if((known||dm||active.includes('Hypertension'))&&nsaid.length)add('Medication and kidney review',[nsaid.join(', ')+' listed with a kidney risk condition. Review exposure, hydration and renal results with the prescriber.'],courseSources.medicine)
 const targets=unique([...active.map(n=>'Condition · '+n),...h.meds.filter(m=>m.active).map(m=>'Course · '+text17(m)),...links.flatMap(x=>x.support)])
 const cover=links.length<=16?cover15(links,targets):null
 const coverage=cover?['Greedy selection · '+(cover.greedy.map(i=>links[i].name).join(', ')||'none'),'Exact minimum · '+(cover.exact.map(i=>links[i].name).join(', ')||'none'),cover.ties+' minimum solution'+(cover.ties===1?'':'s'),'Uncovered · '+(cover.missing.join(' / ')||'none')]:['More than 16 series. Exact review skipped.']
 const unsupported=active.filter(n=>!Object.hasOwn(track17,n))
 if(unsupported.length)notes.push('No predefined lab links for '+unsupported.join(', '))
 if(h.undated.length)notes.push('Undated current drugs are screened today only · '+h.undated.join(', '))
 if(z.trends.series.length>now.length)notes.push('Historical series without an encounter-day measurement stay in the trend charts only.')
 return {h,periods,facts,panels,notes:unique(notes),events,coverage,cover}
}
const limits17='Timing alone cannot establish a cause. Recorded dates do not verify adherence or account for effects after stopping. No treatment changes are recommended.'
function report17(a){
 const c=a.course
 if(!c)return []
 return [...c.facts,...c.panels.map(p=>({title:p.label+' · '+p.title,lines:[p.line,p.windowText,p.prev.date+' to '+p.last.date,'Condition links · '+(p.linked.join(', ')||'none'),...p.changes]})),{title:'Medication overlap · listed pairs only',lines:[...c.periods.map(p=>p.label+' · '+(p.current?'current':'historical')+' · '+p.source),...c.notes,limits17]},{title:'PvsNP · review coverage',lines:[...c.coverage,'This is a minimum index of dated records covering linked conditions and medication periods. Review all results.']}]
}
function demo17(r){
 const ago=n=>new Date(Date.parse(r.date)-86400000*n).toISOString().slice(0,10)
 const period=(name,a,b)=>({name,start:ago(a),end:b===undefined?'':ago(b)})
 Object.assign(r,{ageYears:'62',duration:'6 months',history:'Fictional follow-up. Established conditions entered manually.',conditions17:[period('Type 2 diabetes',1700),period('Hypertension',2100),period('Chronic kidney disease',490)],courses17:[period('spironolactone',350),period('ibuprofen',49,34),period('metformin',520)],drugList:'',target17:'7.0',hemo17:'No',obs:[['Fatigue','Present'],['Leg swelling','Present']],labs:[]})
 for(const [name,unit,values] of [['eGFR','mL/min/1.73 m²',[62,57,55,42]],['UACR','mg/g',[42,53,60,125]],['HbA1c','%',[6.7,6.9,7.1,7.8]]]){
  values.forEach((v,i)=>r.labs.push({name,unit,value:String(v),date:ago([180,120,60,0][i]),series:name+' · lab A'}))
 }
 return r
}
function historyEditor17(r,change){
 const box=R('#history17')
 r.conditions17??=[];r.courses17??=[]
 function paint(){
  box.innerHTML=`<datalist id=known17>${opts(labels17)}</datalist><datalist id=drugs17>${opts(drugNames15)}</datalist>`+
   ['conditions17','courses17'].map((key,i)=>`<div class="row head17"><h2>${i?'Medication history':'Documented conditions'}</h2><button data-add="${key}">+ Add</button></div>
   ${r[key].map((p,j)=>`<details class=period17 data-key="${key}" data-i="${j}" ${p.name?'':'open'}><summary></summary>
   <label>${i?'One generic name':'Recorded condition'}<input aria-label="${i?'Generic drug':'Condition'} ${j+1}" data-k=name list="${i?'drugs17':'known17'}" maxlength=300 value="${esc(p.name)}"></label><div class=two>
   <label>Start date<input type=date data-k=start value="${esc(p.start)}"></label><label>Last day, if ended<input type=date data-k=end value="${esc(p.end)}"></label></div><button>Remove entry</button></details>`).join('')}`).join('')+
   `<p>Search by name or code and choose a result. Add dated observations to track changes. A final Resolved state closes active matching. Use documented dates. The last day counts as active. Leave it blank for ongoing entries. Use the current list below for medicines with unknown start dates.</p>
   <details><summary>Monitoring settings</summary><p>For established CKD, was a hemodynamically active treatment started between the last two eGFR samples?</p><select id=hemo17 aria-label="Treatment started">${opts(['Unknown','No','Yes'])}</select>${field('target17','Individual A1C goal (%)',r.target17||'')}<p>Use eGFR in mL/min/1.73 m², UACR in mg/g or mg/mmol, and HbA1c in %. Supply a matching method ID on each date.</p></details>`
  R('#hemo17').value=r.hemo17||'Unknown'
  R('#hemo17').onchange=e=>{r.hemo17=e.target.value;change()}
  R('#target17').oninput=e=>{r.target17=e.target.value;change()}
  box.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{r[b.dataset.add].push({name:'',start:'',end:''});paint();change();box.querySelector('[data-key="'+b.dataset.add+'"][open] input')?.focus()})
  box.querySelectorAll('.period17').forEach(d=>{
   const arr=r[d.dataset.key],entry=arr[+d.dataset.i]
   const label=()=>{d.querySelector('summary').innerHTML='<b>'+esc(entry.name||'New entry')+'</b><span>'+esc(entry.start||'Start')+' – '+esc(d.dataset.key==='conditions17'?endLabel25(entry,r.date):entry.end||'ongoing')+'</span>'}
   label()
   d.querySelectorAll('input').forEach(input=>input.oninput=()=>{entry[input.dataset.k]=input.value;label();change()})
   if(d.dataset.key==='conditions17')picker25(d,entry,change,label,r)
   d.querySelector(':scope > button').onclick=()=>{arr.splice(+d.dataset.i,1);paint();change()}
  })
 }
 paint()
}
function combined17(c){
 if(!c)return ''
 const {h,panels,periods}=c
 const lines=xs=>xs.map(s=>'<div class=aLine>'+esc(s)+'</div>').join('')
 const spark=p=>{
  const points=p.t.points,vs=points.map(x=>x.v),lo=Math.min(...vs),hi=Math.max(...vs)
  const xy=points.map(x=>[5+124*(Date.parse(x.date)-Date.parse(points[0].date))/(p.t.days*86400000),lo===hi?22:38-32*(x.v-lo)/(hi-lo)])
  return `<svg viewBox="0 0 134 46" role=img aria-label="${esc(p.title)}"><path d="M4 42h126" stroke="#cedddf"/><polyline points="${xy.join(' ')}" fill=none stroke="#007f76" stroke-width="2.6"/>${xy.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="3.4" fill="#007f76"><title>${points[i].date} · ${vs[i]}</title></circle>`).join('')}</svg>`
 }
 return `<section id=combined17><div class=row><h2>Combined assessment</h2><span class=tag>${h.conditions.length} active conditions</span></div>
 <p>${esc(h.conditions.join(' · ')||'No active condition entered')}</p>
 ${panels.length?'<div class=ey17>Latest two results · expand for dates and medication changes</div>':''}
 ${panels.map(p=>`<details class=trace17><summary><div><b>${esc(p.line.split(' · ').slice(0,2).join(' · '))}</b><div>${esc(p.windowText)}</div><div>${esc(p.linked.join(' · ')||'No predefined condition link')}</div></div>${spark(p)}</summary>
 ${lines([p.title,p.line,p.prev.date+' to '+p.last.date,p.label,...p.changes])}</details>`).join('')}
 ${panels.length?'<div class=hint17>Each line has its own scale. Changes outside a stable reference interval are descriptive.</div>':''}
 ${c.facts.map(f=>`<div class=note17><b>${esc(f.title)}</b>${lines(f.lines)}<details><summary>Source</summary>${esc(f.source)}</details></div>`).join('')}
 <h2>Medication timeline</h2>${lines(['Active · '+(h.names.join(', ')||'none documented')])}
 ${periods.map(p=>`<div class=over17><b>${p.current?'Current overlap':'Past overlap'}</b> · ${esc(p.label)}</div>`).join('')||'<p>No matching dated pair in the limited reference set.</p>'}
 <div class=hint17>${limits17}</div>
 ${c.notes.length?'<div class=aCheck>'+lines(c.notes)+'</div>':''}
 <details class=math17><summary>PvsNP · Review coverage</summary>${lines([...c.events,...c.coverage])}<p>Conditions link by name. Medicines link by calendar overlap alone. This measures coverage, never causation or diagnostic likelihood. The smallest set covers the reachable labels. All results remain visible.</p></details></section>`
}
