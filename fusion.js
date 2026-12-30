const patterns23=[
 ['Heart failure review','Interstitial pulmonary edema','Shortness of breath|Leg swelling|Orthopnea','BNP↑|NT-proBNP↑','Heart failure|Hypertension|Chronic kidney disease','furosemide|spironolactone|bumetanide','heart-failure'],
 ['Pneumonia features','Pulmonary infiltrate','Cough|Fever|Shortness of breath','White blood cells↑','Asthma|Type 2 diabetes|COPD','','pneumonia'],
 ['Pulmonary embolism warning pattern','Pulmonary arterial filling defect','Chest pain|Sudden breathlessness|Pain on breathing|Shortness of breath|Coughing blood','D-dimer↑','Heart failure|Chronic kidney disease','apixaban|warfarin|rivaroxaban','venous-thromboembolism'],
 ['Stone or urinary obstruction','Hydronephrosis','Flank pain|Blood in urine','Serum creatinine↑|Urine blood+','Chronic kidney disease|Hypertension|Diabetes mellitus|Type 2 diabetes','valsartan|lisinopril|ibuprofen','kidney-stones'],
 ['Pancreatic inflammation review','Peripancreatic fat stranding','Upper abdominal pain|Abdominal pain|Nausea|Vomiting','Lipase↑','Type 2 diabetes|Diabetes mellitus','dulaglutide','pancreatitis'],
 ['Kidney function review','','Leg swelling|Itching|Fatigue','Serum creatinine↑','Hypertension|Chronic kidney disease|Type 2 diabetes|Diabetes mellitus','ibuprofen|naproxen|valsartan|spironolactone|metformin|furosemide',''],
 ['Low sodium review','','Nausea|Muscle cramps|New confusion','Sodium↓','Heart failure|Chronic kidney disease','hydrochlorothiazide|furosemide|sertraline','']
].map(([name,image,s,l,h,m,url],i)=>({name,image,s:s.split('|'),l:l.split('|'),h:h.split('|'),m:m.split('|').filter(Boolean),src:i<3?'https://www.nhlbi.nih.gov/health/'+url+'/diagnosis':i===3?'https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/diagnosis':i===4?'https://www.niddk.nih.gov/health-information/digestive-diseases/pancreatitis/diagnosis':null}))
const modes23=['Chest radiograph','CT','CT angiography','Ultrasound','MRI','Other report','Echocardiogram','Contrast chest CT']
const imageNames23=[...patterns23.map(p=>p.image).filter(Boolean),echo24]
const medSource23='https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=463050bd-2b1c-40f5-b3c3-0a04bb433309'
function join23(r,z,plan){
 const findings=unique(z.present22),drugs=plan.names,history=plan.conditions
 const observed=[],neg=[],issues=[],reports=[],flags=[...z.labs.flags],labText=[...z.labs.readings,...(r.paperLab23||[])]
 const images=r.images23||[]
 for(const key of imageNames23){
  const input=images.filter(i=>i.finding===key)
  const list=input.filter(i=>(!scan24.includes(key)||allowed24[scan24.indexOf(key)].includes(i.mode))&&modes23.includes(i.mode)&&day17(r.date)&&i.date===r.date&&['Present','Absent','Indeterminate'].includes(i.state))
  if(input.length!==list.length)issues.push(key+' · check modality, completeness or encounter date. Excluded.')
  for(const x of list)reports.push(x.mode+' · '+key+' · '+x.state)
  if(!list.length)continue
  if(new Set(list.map(i=>i.state)).size>1||list[0].state==='Indeterminate'){issues.push(key+' · uncertain or conflicting reports. Withheld.');continue}
  ;(list[0].state==='Present'?observed:neg).push(key)
 }
 if(images.some(i=>!imageNames23.includes(i.finding)))issues.push('Unmapped imaging finding. Excluded.')
 // Only accept these additional numeric results with explicit, matching reference units.
 for(const key of ['White blood cells','D-dimer']){
 const labs=r.labs.filter(l=>l.name.trim().toLowerCase()===key.toLowerCase()&&l.date===r.date)
 if(!labs.length)continue
 const l=labs[0],v=decimal14(l.value),lo=decimal14(l.low),hi=decimal14(l.high)
 if(labs.length!==1||!l.unit||l.unit!==l.rangeUnit||v===null||v<0||lo===null||hi===null||lo<0||hi<=lo){issues.push(key+' · check value, reference interval and units.');continue}
 const state=v>hi?'↑':v<lo?'↓':'↔'
 flags.push(key+state);labText.push(key+' '+v+' '+l.unit+' '+state)
 }
 const rows=[],notes=[]
 for(const p of pathways15){
 const e=patterns23.find(t=>t.name===p.name)
 const old=z.rows.find(x=>x.name===p.name)
 const s=unique([...p.signs,...(e?.s||[])]).filter(x=>findings.includes(x))
 const l=unique([...p.tests,...(e?.l||[])]).filter(x=>flags.includes(x))
 const image=observed.includes(e?.image)?[e.image]:[]
 const h=e?e.h.filter(x=>history.includes(x)):[]
 const m=e?e.m.filter(x=>drugs.includes(x)):[]
 const scanConflict=neg.includes(e?.image)
 // Non-specific WBC and D-dimer cannot open a pathway. Context never votes.
 if(!old&&!(image.length&&s.length))continue
 const support=[...s,...l,...image].map(x=>String(x))
 const details=[...s,...l,...image]
 const context=[...h,...m]
 const check=[...new Set([...(old?.absent||[]),...p.signs.filter(n=>r.obs.some(([a,b])=>a===n&&b==='Absent'))])]
 if(scanConflict)check.push(e.image+' absent on report')
 rows.push({name:p.name,s,l,image,h,m,context,details,check,support,src:e?.src||refs15[p.src[0]],channels:+!!s.length + +!!l.length + +!!image.length})
 }
 rows.sort((a,b)=>b.channels-a.channels||b.support.length-a.support.length)
 const targets=unique([...findings,...observed,...flags.filter(x=>/[↑↓+]$/.test(x))])
 const tagged=(h,m)=>[...h.map(x=>'History · '+x),...m.map(x=>'Medicine · '+x)]
 const review=rows.map(row=>({name:row.name,support:[...row.support,...tagged(row.h,row.m)]}))
 const cover=rows.length<=16?cover15(review,unique([...targets,...tagged(history,drugs)])):null
 if(!cover)issues.push('More than 16 patterns. Exact optimization skipped.')
 if(drugs.includes('dulaglutide')&&findings.some(x=>['Upper abdominal pain','Abdominal pain'].includes(x)))notes.push('Dulaglutide and abdominal pain recorded. Review timing and prescribing information with the clinician. This does not establish medication causality.')
 if(!observed.length&&reports.length)notes.push('No usable positive imaging finding. Negative findings cannot exclude a disease.')
 if(cover?.missing.length)notes.push('No pattern link · '+cover.missing.join(' / '))
 if(!rows.length)notes.push('No review pattern met the rules. Missing or negative evidence cannot rule out disease.')
 const channels=[['Symptoms',findings],['Lab results',labText],['Imaging',reports],['Conditions',history],['Medicines',drugs]]
 return {rows,cover,channels,issues,notes,observed,flags}
}
function report23(f){
 if(!f)return []
 return [{title:'Integrated evidence · research only',lines:[...f.channels.map(([a,b])=>a+' · '+(b.join(', ')||'no usable entry')),...f.issues,...f.notes,...(f.cover?['Minimum review cover · '+(f.cover.exact.map(i=>f.rows[i].name).join(', ')||'none')]:[]),'Context does not add diagnostic votes. Review all results and medication warnings.']},...f.rows.map(x=>({title:x.name,lines:[x.details.join(' · '),'Context · '+(x.context.join(', ')||'none linked'),'Absent · '+(x.check.join(', ')||'none recorded')],source:x.src}))]
}
function editor23(r,change){
 const host=R('#images23');r.images23??=[]
 function paint(){
 host.innerHTML='<div class=row><h2>Imaging reports</h2><button type=button id=add23>+ Finding</button></div><p>Copy a finding from a report for the encounter date. Images and attachments are not read.</p>'+r.images23.map((x,i)=>'<div class="two scan23">'+[['mode','Modality',modes23],['date','Report date'],['finding','Finding',imageNames23],['state','Report status',['Indeterminate','Present','Absent']]].map(([k,title,values])=>'<label>'+title+(values?'<select data-k="'+k+'">'+opts(values)+'</select>':'<input type=date data-k="date">')+'</label>').join('')+'<button type=button data-drop="'+i+'">Remove finding</button></div>').join('')
 host.querySelector('#add23').onclick=()=>{r.images23.push({mode:'CT',date:r.date,finding:imageNames23[0],state:'Indeterminate'});change();paint()}
 host.querySelectorAll('.scan23').forEach((div,i)=>{
 div.querySelectorAll('[data-k]').forEach(t=>{const k=t.dataset.k;t.value=r.images23[i][k];t.oninput=()=>{r.images23[i][k]=t.value;change()}})
 div.querySelector('button').onclick=()=>{r.images23.splice(i,1);change();paint()}
 })
 }
 paint()
}
