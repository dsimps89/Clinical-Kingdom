const sources16={"0":"https://www.nhs.uk/conditions/migraine/","1":"https://www.nhs.uk/conditions/arrhythmia/","2":"https://www.nhs.uk/conditions/asthma/","3":"https://www.nhs.uk/conditions/kidney-stones/","4":"https://www.nhs.uk/conditions/gallstones/","5":"https://www.nhs.uk/conditions/overactive-thyroid-hyperthyroidism/","6":"https://www.nhs.uk/conditions/vitamin-b12-or-folate-deficiency-anaemia/","7":"https://www.nhs.uk/conditions/gout/","8":"https://www.nhs.uk/conditions/urinary-tract-infections-utis/","9":"https://www.nhs.uk/conditions/atopic-eczema/","10":"https://www.nhs.uk/conditions/endometriosis/","11":"https://www.nhs.uk/conditions/sinusitis-sinus-infection/","12":"https://www.nhs.uk/conditions/pneumonia/","13":"https://www.nhs.uk/conditions/iron-deficiency-anaemia/","14":"https://www.nhs.uk/conditions/haemophilia/","15":"https://www.nhs.uk/conditions/underactive-thyroid-hypothyroidism/","16":"https://www.nhs.uk/conditions/diabetic-ketoacidosis/","17":"https://www.nhs.uk/conditions/hay-fever/","18":"https://www.nhs.uk/conditions/pulmonary-embolism/","19":"https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/","20":"https://www.nhs.uk/conditions/cellulitis/","21":"https://www.nhs.uk/conditions/appendicitis/","22":"https://www.nhs.uk/conditions/meningitis/","30":"https://www.nhs.uk/medicines/fluconazole/","31":"https://www.nhs.uk/medicines/trimethoprim/","32":"https://www.nhs.uk/medicines/methotrexate/","34":"https://www.nhs.uk/medicines/metronidazole/","35":"https://www.nhs.uk/medicines/digoxin/","36":"https://www.nhs.uk/medicines/allopurinol/","37":"https://www.nhs.uk/medicines/colchicine/","38":"https://www.nhs.uk/medicines/clopidogrel/","39":"https://www.nhs.uk/medicines/sertraline/","40":"https://www.nhs.uk/medicines/omeprazole/","41":"https://www.nhs.uk/medicines/citalopram/","42":"https://www.nhs.uk/medicines/tramadol/","43":"https://www.nhs.uk/medicines/carbamazepine/","44":"https://www.nhs.uk/medicines/phenytoin/","46":"https://www.nhs.uk/medicines/gabapentin/","47":"https://www.nhs.uk/medicines/levothyroxine/","48":"https://www.nhs.uk/medicines/ramipril/","49":"https://www.nhs.uk/medicines/naproxen/","50":"https://www.nhs.uk/medicines/doxycycline/","51":"https://www.nhs.uk/medicines/ciprofloxacin/","52":"https://www.nhs.uk/medicines/atorvastatin/","53":"https://www.nhs.uk/medicines/rivaroxaban/","60":"https://medlineplus.gov/lab-tests/uric-acid-test/","63":"https://medlineplus.gov/lab-tests/partial-thromboplastin-time-ptt-test/","64":"https://medlineplus.gov/lab-tests/electrolyte-panel/","65":"https://medlineplus.gov/lab-tests/lipase-tests/","66":"https://medlineplus.gov/lab-tests/platelet-tests/","67":"https://medlineplus.gov/lab-tests/blood-in-urine/","69":"https://medlineplus.gov/lab-tests/iron-tests/","70":"https://medlineplus.gov/lab-tests/nitrites-in-urine/","71":"https://medlineplus.gov/lab-tests/calcium-blood-test/","72":"https://medlineplus.gov/lab-tests/magnesium-blood-test/","73":"https://medlineplus.gov/lab-tests/sodium-blood-test/","74":"https://medlineplus.gov/lab-tests/c-reactive-protein-crp-test/","80":"https://www.sps.nhs.uk/articles/managing-interactions-with-methotrexate/","81":"https://www.sps.nhs.uk/articles/using-clopidogrel-with-proton-pump-inhibitors-ppis/","82":"https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/","83":"https://www.nhs.uk/conditions/menopause/symptoms/","84":"https://www.nhs.uk/conditions/cataracts/","85":"https://www.nhs.uk/conditions/bells-palsy/","86":"https://www.nhs.uk/conditions/conjunctivitis/","87":"https://www.nhs.uk/conditions/diabetes-insipidus/","88":"https://www.nhs.uk/conditions/ringworm/","89":"https://www.nhs.uk/conditions/osteoarthritis/symptoms/"}
for(const [i,url] of Object.entries(sources16))refs15[100+Number(i)]=url
const newPaths16=[
[0,'Migraine features','Throbbing headache|Nausea|Light sensitivity|Sound sensitivity','',[0],'Review headache onset, previous episodes and accompanying symptoms. New neurological signs need separate urgent assessment.'],
[1,'Rhythm disturbance','Palpitations|Dizziness|Shortness of breath|Chest pain','',[1],'Review timing and ECG evidence. A symptom pattern cannot identify the rhythm.'],
[1,'Possible deep vein thrombosis','One-sided leg swelling|One-sided calf pain|Leg discoloration','',[19],'Unilateral painful swelling requires urgent evaluation. A clot needs objective assessment.'],
[2,'Pneumonia features','Cough|Fever|Shortness of breath|Chest pain','',[12],'Review respiratory examination, severity and available imaging. Symptoms overlap with other infections.'],
[2,'Pulmonary embolism warning pattern','Sudden breathlessness|Pain on breathing|Coughing blood','',[18],'Urgent clinical assessment is needed. A clot cannot be excluded from a symptom list.'],
[3,'Stone or urinary obstruction','Flank pain|Groin pain|Blood in urine|Nausea','',[3,67],'Review urinary findings, imaging and other sources of bleeding. An infection can coexist.'],
[3,'Low sodium review','Muscle cramps|Nausea|New confusion','Sodium↓',[73],'Review the sodium value, its timing, fluid balance and medication history. Nonspecific symptoms do not establish an electrolyte disorder.'],
[4,'Biliary pain','Right upper abdominal pain|Nausea|Vomiting|Jaundice','',[4],'Review duration, liver tests and imaging. Fever or jaundice with severe abdominal pain needs immediate attention.'],
[4,'Pancreatic inflammation review','Upper abdominal pain|Back pain|Vomiting|Nausea','Lipase↑',[65],'Review the degree of elevation, symptoms and imaging. A high lipase alone cannot establish acute pancreatitis.'],
[4,'Appendicitis features','Right lower abdominal pain|Fever|Poor appetite|Nausea','',[21],'Assess worsening or migrating abdominal pain urgently. Other causes include urinary and gynecologic disease.'],
[5,'Overactive thyroid review','Heat intolerance|Palpitations|Weight loss|Difficulty sleeping','TSH↓|Free T4↑',[5],'Interpret thyroid results together and review medication effects. A single abnormal result is insufficient.'],
[5,'Thirst and excess urine','Extreme thirst|Large urine volumes|Frequent urination','',[87],'Review fluid balance and alternative causes including glucose disorders. The symptoms do not distinguish diabetes types.'],
[6,'Bleeding and clotting review','Prolonged bleeding|Easy bruising|Joint swelling','aPTT↑|Platelets↓',[14,63,66],'Review platelet count, coagulation tests and medication exposure. These findings have distinct causes and do not establish an inherited disorder.'],
[7,'Gout features','Sudden severe joint pain|Hot joint|Joint swelling','Uric acid↑',[7,60],'An elevated urate alone does not diagnose gout. Infection is an important alternative in an acutely inflamed joint.'],
[7,'Mechanical joint symptoms','Joint tenderness|Joint pain|Stiffness after rest','',[89],'Review activity-related symptoms and joint function. Other arthritides remain possible.'],
[8,'Urinary infection review','Painful urination|Frequent urination|Urinary urgency|Lower abdominal pain','Urine nitrites+',[8,70],'Interpret nitrites with symptoms and the rest of the urinalysis. A negative result does not exclude infection.'],
[9,'Atopic eczema features','Itching|Dry cracked skin|Scaly skin','',[9],'Review distribution and recurrence. Pain, warmth and swelling may signal infection.'],
[9,'Cellulitis features','Hot skin|Painful skin|Swollen skin','',[20],'Promptly review painful, warm and swollen skin. Other causes can resemble cellulitis.'],
[10,'Endometriosis features','Severe period pain|Pelvic pain|Heavy periods|Pain with bowel movements','',[10],'Review the menstrual pattern, functional impairment and other sources of pelvic pain.'],
[10,'Menopausal transition','Hot flushes|Irregular periods|Palpitations','',[83],'Review menstrual history, age and alternative explanations. Symptoms alone cannot determine reproductive status.'],
[11,'Sinus inflammation','Facial pressure|Blocked nose|Runny nose|Reduced sense of smell','',[11],'Review duration and location of symptoms. This pattern does not distinguish viral from bacterial illness.'],
[11,'Conjunctival inflammation','Red eyes|Gritty eyes|Sticky eye discharge','',[86],'Review discharge and eye symptoms. Eye pain or changes in vision need urgent assessment.'],
[11,'Lens opacity review','Gradual blurred vision|Difficulty seeing at night|Difficulty reading','',[84],'Review gradual visual changes with an eye examination. Sudden loss of vision is a separate emergency.']
]
for(const [sys,name,s,t,ids,note] of newPaths16){
 const tests=t?t.split('|'):[]
 pathways15.push({sys,name,signs:s.split('|'),tests,src:ids.map(i=>100+i),note,anchorCount:1})
 for(const k of tests){
  const key=k.slice(0,-1)
  if(!tests15.includes(key))tests15.push(key)
  names15[key.toLowerCase()]=key
  if(k.endsWith('+'))qualitative15.push(key)
 }
}
Object.assign(names15,{urate:'Uric acid','platelet count':'Platelets','serum sodium':'Sodium',ptt:'aPTT'})
const rules16=[
 [80,'methotrexate','trimethoprim|co-trimoxazole','Risk of severe bone marrow suppression. Promptly verify exposure with a prescriber or pharmacist. SPS guidance addresses low-dose methotrexate.'],
 [80,'methotrexate','fluconazole|isotretinoin|atorvastatin|simvastatin','Potential liver toxicity with low-dose methotrexate. Review the monitoring history.'],
 [81,'clopidogrel','omeprazole|esomeprazole','SPS advises avoiding this combination because it can reduce clopidogrel activation. Request a prescriber review.'],
 [30,'fluconazole','erythromycin|rifampicin|nifedipine|losartan|warfarin|escitalopram|citalopram|amitriptyline|nortriptyline'],
 [32,'methotrexate','aspirin|ibuprofen|insulin|metformin|amoxicillin|ciprofloxacin|omeprazole|lansoprazole'],
 [35,'digoxin','verapamil|felodipine|erythromycin|azithromycin|itraconazole|ibuprofen|aspirin|omeprazole'],
 [36,'allopurinol','aspirin|warfarin|theophylline|amoxicillin|azathioprine'],
 [37,'colchicine','erythromycin|clarithromycin|verapamil|diltiazem|digoxin|ritonavir|cimetidine|ciclosporin'],
 [38,'clopidogrel','ibuprofen|fluoxetine|sertraline|citalopram|warfarin|montelukast'],
 [39,'sertraline','warfarin|apixaban|aspirin|ibuprofen|moclobemide|selegiline'],
 [40,'omeprazole','lansoprazole|famotidine|warfarin|diazepam|phenytoin|nelfinavir|atazanavir'],
 [41,'citalopram','sumatriptan|tramadol|buprenorphine|ibuprofen|diclofenac|omeprazole|esomeprazole|aspirin|warfarin|moclobemide'],
 [43,'carbamazepine','aripiprazole|warfarin'],
 [47,'levothyroxine','carbamazepine|omeprazole|semaglutide|sertraline|digoxin|calcium supplement|iron supplement'],
 [47,'levothyroxine','biotin','Biotin can interfere with thyroid test results. Verify assay and supplement history.'],
 [49,'naproxen','warfarin|prednisolone|citalopram|furosemide|enalapril|methotrexate'],
 [50,'doxycycline','warfarin|iron supplement|zinc supplement'],
 [51,'ciprofloxacin','ibuprofen|warfarin|sotalol|quetiapine|prednisolone|tizanidine|phenytoin'],
 [52,'atorvastatin','itraconazole|fluconazole|fusidic acid|diltiazem|verapamil|ciclosporin|warfarin'],
 [53,'rivaroxaban','warfarin']
]
for(const [id,a,b,desc] of rules16)pair15(a,b,desc||'NHS lists this combination for review. Verify route, timing, indication and current prescribing information with a pharmacist.',id+100)
drugNames15.splice(0,drugNames15.length,...[...new Set(pairs15.flatMap(x=>[x.a,x.b]))].sort())
function extraSafety16(yes,urgent){
 if(yes('Sudden breathlessness')||yes('Coughing blood')||yes('Pain on breathing'))urgent.push(['Urgent respiratory assessment is needed. Severe breathlessness, chest pain or collapse requires emergency services now.',118])
 if(yes('One-sided leg swelling')||yes('One-sided calf pain'))urgent.push(['Seek urgent evaluation for possible thrombosis. With chest pain or breathlessness contact emergency services immediately.',119])
 if(yes('Right lower abdominal pain'))urgent.push(['Worsening or persistent right lower abdominal pain needs urgent evaluation.',121])
 if(yes('Sudden severe joint pain')&&(yes('Hot joint')||yes('Fever')))urgent.push(['An acutely painful hot joint or associated fever needs urgent assessment for infection.',107])
 if(yes('Hot skin')&&yes('Painful skin')&&yes('Swollen skin'))urgent.push(['Painful, hot, swollen skin warrants urgent assessment.',120])
 if(yes('Palpitations')&&(yes('Dizziness')||yes('Shortness of breath')||yes('Chest pain')))urgent.push(['If palpitations with dizziness, breathlessness or chest pain are occurring now, call emergency services.',101])
}
refs15[190]='https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=14bcfbac-8f6a-42af-b3a4-ba10d99f2468'
refs15[191]='https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=ba216276-b0bd-420a-9e0d-090bdfcc2460'
pair15('tizanidine','fluvoxamine','Contraindicated combination in the US tizanidine label. Urgent medication review is needed.',190)
Object.assign(pairs15.find(p=>p.a==='ciprofloxacin'&&p.b==='tizanidine'),{desc:'Contraindicated combination in the US tizanidine label. Urgent medication review is needed.',src:190})
Object.assign(pairs15.find(p=>p.a==='colchicine'&&p.b==='clarithromycin'),{desc:'Risk of serious colchicine toxicity. Contraindicated with renal or hepatic impairment. Prompt professional review is needed.',src:191})
drugNames15.splice(0,drugNames15.length,...[...new Set(pairs15.flatMap(x=>[x.a,x.b]))].sort())
// Solve the coverage problem by exact include/exclude DP.
// Key is the remaining evidence and suffix index. Skip states missing a required term.
function exact16(sets,possible){
 const bit=new Map(possible.map((t,i)=>[t,1n<<BigInt(i)]))
 const masks=sets.map(s=>[...s].reduce((m,t)=>m|bit.get(t),0n))
 const suffix=Array(sets.length+1).fill(0n),memo=new Map()
 for(let i=sets.length-1;i>=0;i--)suffix[i]=suffix[i+1]|masks[i]
 function solve(i,need){
  if(!need)return {exact:[],ties:1}
  if(need&~suffix[i])return null
  const key=i+'/'+need
  if(memo.has(key))return memo.get(key)
  const a=solve(i+1,need)
  const b=need&masks[i]?solve(i+1,need&~masks[i]):null
  let best=a
  if(b&&(!a||b.exact.length+1<=a.exact.length))best={exact:[i,...b.exact],ties:b.ties+(a&&b.exact.length+1===a.exact.length?a.ties:0)}
  memo.set(key,best)
  return best
 }
 return {...solve(0,suffix[0]),states:memo.size}
}
function longitudinal16(r){
 const by=new Map(),issues=[],units=new Map()
 for(const l of r.labs||[]){
  const key=l.name.trim().toLowerCase(),name=Object.hasOwn(names15,key)?names15[key]:key
  const v=decimal14(l.value),unit=l.unit.trim(),source=l.series?.trim()
  if(!name||unit.toLowerCase()==='qualitative'||qualitative15.includes(name))continue
  if(!l.date||!r.date||l.date>r.date||!/^\d{4}-\d\d-\d\d$/.test(l.date)||!Number.isFinite(Date.parse(l.date))||new Date(l.date).toISOString().slice(0,10)!==l.date){issues.push(name+' · missing, invalid or future date');continue}
  if(v===null||!unit){issues.push(name+' · missing units or nonnumeric value');continue}
  if(!source){issues.push(name+' · add a matching lab and method ID to chart it');continue}
  const id=JSON.stringify([name,unit,source])
  if(!units.has(name))units.set(name,new Set())
  units.get(name).add(id)
  if(!by.has(id))by.set(id,{name:names15[key]&&Object.hasOwn(names15,key)?name:l.name.trim(),unit,source,dates:new Map()})
  const dates=by.get(id).dates
  const lo=decimal14(l.low),hi=decimal14(l.high),bounds=lo!==null&&hi!==null&&lo<hi&&unit===l.rangeUnit?.trim()
  const range=bounds?lo+'–'+hi:'unverified'
  if(!dates.has(l.date))dates.set(l.date,{date:l.date,v,range,lo,hi})
  else if(dates.get(l.date).v!==v||dates.get(l.date).range!==range)dates.get(l.date).conflict=true
 }
 for(const [n,x] of units)if(x.size>1)issues.push(n+' · separate series for different units or lab methods')
 const series=[]
 for(const {name,unit,source,dates} of by.values()){
  const points=[...dates.values()].sort((a,b)=>a.date.localeCompare(b.date))
  if(points.some(p=>p.conflict)){issues.push(name+' · conflicting entries for the same date. Series withheld.');continue}
  if(points.length<2){issues.push(name+' · needs two distinct dates in '+source+' ('+unit+')');continue}
  const first=points[0],last=points.at(-1),delta=last.v-first.v,days=(Date.parse(last.date)-Date.parse(first.date))/86400000
  if(!Number.isFinite(delta)){issues.push(name+' · numeric span too large');continue}
  const fmt16=x=>(x>0?'+':'')+Number(x.toPrecision(5))
  const pct=first.v>0&&Number.isFinite(delta/first.v*100)?' ('+Number((delta/first.v*100).toPrecision(3))+'%)':''
  const change=fmt16(delta)+' '+unit+pct+' over '+days+' days'
  const caveat=new Set(points.map(p=>p.range)).size>1?'Reference intervals changed or were incomplete.':first.range==='unverified'?'Interval unavailable.':'Reported interval '+first.range+' '+unit
  series.push({name,unit,source,points,first,last,change,days,caveat})
 }
 return {series,issues:unique(issues)}
}
function trendCard16(t){
 const vs=t.points.map(p=>p.v),min=Math.min(...vs),max=Math.max(...vs)
 const band=t.points.every(x=>x.range===t.first.range&&x.range!=='unverified')
 const floor=band?Math.min(min,t.first.lo):min,ceil=band?Math.max(max,t.first.hi):max
 const y=v=>floor===ceil?59:99-80*(v-floor)/(ceil-floor)
 const coords=t.points.map(p=>[60+438*((Date.parse(p.date)-Date.parse(t.first.date))/86400000/t.days),y(p.v)])
 const chart=`<svg viewBox="0 0 520 122" role="img" aria-label="${esc(t.name)} on ${vs.length} dates">
 ${band?`<rect x="60" y="${y(t.first.hi)}" width="438" height="${y(t.first.lo)-y(t.first.hi)}" rx="4" fill="#d9f2e9"/>`:''}
 ${[...new Set([ceil,floor])].map(v=>`<text x="52" y="${y(v)+4}" text-anchor="end" fill="#426271" font-size="12">${Number(v.toPrecision(4))}</text><path d="M60 ${y(v)}H498" stroke="#a6c8c3" stroke-dasharray="4 4"/>`).join('')}
 <polyline fill="none" stroke="#007865" stroke-width="3" points="${coords.join(' ')}"/>${coords.map(([x,h],i)=>`<circle cx="${x}" cy="${h}" r="5" fill="${band&&(vs[i]<t.first.lo||vs[i]>t.first.hi)?'#af4e17':'#007865'}" stroke="white" stroke-width="2"><title>${t.points[i].date} · ${vs[i]}</title></circle>`).join('')}</svg>`
 return `<div class=trend16><div class=row><b>${esc(t.name)} · ${esc(t.unit)}</b><strong>${esc(t.change)}</strong></div>
 <div class=scope15>${esc(t.source)} · ${vs.length} dates · ${band?"Shaded area · ":""}${esc(t.caveat)}</div>${chart}
 <div class=row><span>${t.first.date} · <b>${t.first.v}</b></span><span>${t.last.date} · <b>${t.last.v}</b></span></div>
 <details><summary>Measurements · range of plotted values ${min} to ${max}</summary>${t.points.map(p=>`<div class="line row"><span>${p.date}</span><b>${p.v} ${esc(t.unit)}</b><span>${esc(p.range)}</span></div>`).join('')}</details></div>`
}
const trendLimit16='Within this case only. Verify the same laboratory, specimen and method. Each chart uses its own scale. Changes are descriptive and do not establish cause or treatment effect.'
function trends16(t){
 if(!t.series.length&&!t.issues.length)return ''
 return `<section class=lab16><div class=row><h2>Laboratory trends</h2><b>${t.series.length} series</b></div>${t.series.map(trendCard16).join('')}
 ${t.issues.length?`<details><summary>Trend exclusions and notes · ${t.issues.length}</summary>${t.issues.map(x=>'<p>'+esc(x)+'</p>').join('')}</details>`:''}
 <div class=scope15>${trendLimit16}</div></section>`
}
function trendReport16(z){
 return [...z.trends.series.map(t=>({title:t.name+' · '+t.source,lines:[t.change,t.caveat,...t.points.map(p=>p.date+' · '+p.v+' '+t.unit+' · interval '+p.range)]})),...(z.trends.issues.length||z.trends.series.length?[{title:'Laboratory trends · limitations',lines:[trendLimit16,...z.trends.issues],source:sources16[82]}]:[])]
}
function case16(r){
 r.ageYears='46';r.duration='Six weeks';r.drugList='Clopidogrel, omeprazole'
 r.obs=['Fatigue','Pale skin','Palpitations','Dizziness'].map(k=>[k,k==='Dizziness'?'Absent':'Present'])
 r.labs=[]
 const start=Date.parse(r.date)
 for(const [name,unit,low,high,values] of [['Ferritin','ng/mL','15','150',[42,37,26,29,12]],['Platelets','10⁹/L','150','400',[218,242,231,216,220]]]){
  values.forEach((v,j)=>r.labs.push({name,value:String(v),unit,rangeUnit:unit,low,high,series:'Central lab · method A',date:new Date(start-[84,63,35,21,0][j]*86400000).toISOString().slice(0,10)}))
 }
 return r
}
// Treat each warning as a required item and each medication heading as a set.
// This groups documentation only. Neither drug in a pair is presumed causal.
function rxCover16(hits){
 if(!hits.length)return null
 const terms=hits.map(p=>p.a+' + '+p.b)
 const drugs=unique(hits.flatMap(p=>[p.a,p.b])).sort()
 const rows=drugs.map(name=>({name,support:terms.filter((_,i)=>hits[i].a===name||hits[i].b===name)}))
 const left=new Set(terms),greedy=[]
 while(left.size){
  let best=-1,count=0
  rows.forEach((row,i)=>{const n=row.support.filter(t=>left.has(t)).length;if(n>count){best=i;count=n}})
  greedy.push(best)
  for(const t of rows[best].support)left.delete(t)
 }
 const selected=drugs.length<=16?exact16(rows.map(r=>new Set(r.support)),terms).exact:null
 const picked=selected||greedy,used=new Set()
 const lines=picked.map(i=>{
  const matches=rows[i].support.filter(t=>!used.has(t))
  for(const t of matches)used.add(t)
  return rows[i].name+' · '+matches.join(' / ')
 })
 return {picked,greedy,complete:used.size===terms.length,lines:[
  hits.length+' flagged pairs · '+'Greedy groups '+greedy.length+' · '+(selected?'Exact minimum '+selected.length:'exact check skipped above 16 involved names'),
  ...lines,'These are index headings for reviewing all flagged pairs. They do not identify a culprit, rank risk or suggest changing medication.']}
}
