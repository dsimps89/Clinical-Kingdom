const refs15=["https://medlineplus.gov/lab-tests/vitamin-b-test/","https://medlineplus.gov/lab-tests/natriuretic-peptide-tests-bnp-nt-probnp/","https://medlineplus.gov/lab-tests/alpha-1-antitrypsin-test/","https://medlineplus.gov/lab-tests/creatinine-test/","https://medlineplus.gov/lab-tests/liver-function-tests/","https://medlineplus.gov/lab-tests/tsh-thyroid-stimulating-hormone-test/","https://medlineplus.gov/lab-tests/ferritin-blood-test/","https://medlineplus.gov/lab-tests/rheumatoid-factor-rf-test/","https://medlineplus.gov/lab-tests/mononucleosis-mono-tests/","https://medlineplus.gov/lab-tests/celiac-disease-screening/","https://medlineplus.gov/lab-tests/pregnancy-test/","https://medlineplus.gov/lab-tests/strep-a-test/","https://www.nhs.uk/medicines/warfarin/taking-warfarin-with-other-medicines-and-herbal-supplements/","https://www.nhs.uk/medicines/spironolactone/taking-spironolactone-with-other-medicines-and-herbal-supplements/","https://www.nhs.uk/medicines/lithium/taking-lithium-with-other-medicines-and-herbal-supplements/","https://www.nhs.uk/medicines/clarithromycin/taking-clarithromycin-with-other-medicines-and-herbal-supplements/","https://www.nhs.uk/medicines/apixaban/taking-apixaban-with-other-medicines-and-herbal-supplements/","https://www.niddk.nih.gov/health-information/digestive-diseases/celiac-disease/dermatitis-herpetiformis","https://www.nhs.uk/conditions/vitamin-b12-or-folate-deficiency-anaemia/symptoms/","https://www.cdc.gov/stroke/signs-symptoms/index.html","https://medlineplus.gov/lab-tests/troponin-test/","https://www.nhs.uk/medicines/warfarin/","https://www.nhs.uk/medicines/spironolactone/","https://medlineplus.gov/ency/article/001480.htm","https://www.nhs.uk/medicines/ibuprofen-for-adults/","https://www.sps.nhs.uk/articles/managing-interactions-between-macrolides-and-statins/","https://www.nhs.uk/conditions/ectopic-pregnancy/symptoms/","https://medlineplus.gov/lab-tests/potassium-blood-test/","https://www.nhs.uk/medicines/lithium/","https://www.nhlbi.nih.gov/health/asthma/diagnosis","https://www.nhlbi.nih.gov/health/asthma/symptoms","https://www.nhs.uk/conditions/underactive-thyroid-hypothyroidism/diagnosis/","https://medlineplus.gov/ency/article/003705.htm","https://www.nhs.uk/conditions/vitamin-b12-or-folate-deficiency-anaemia/diagnosis/","https://www.nhs.uk/medicines/apixaban/"]
const labels15=['Neurologic','Cardiovascular','Respiratory','Renal / Electrolytes','GI / Hepatobiliary','Endocrine / Metabolic','Hematology / Immune','Musculoskeletal / Rheum','Infectious Disease','Dermatologic','Reproductive / OB-GYN','Ophthalmic / ENT']
const pathways15=[
 ['B12 deficiency review','Numbness|Balance problems|Muscle weakness|Fatigue','Vitamin B12↓','Low B12 can accompany sensory or balance changes. Review the blood count and clinical history. Other neurologic causes remain possible.',[18,33]],
 ['Heart failure review','Leg swelling|Shortness of breath|Fatigue','BNP↑|NT-proBNP↑','Natriuretic peptides can rise with heart failure or kidney disease. Review cardiac assessment and renal function together.',[1]],
 ['Asthma pattern','Wheezing|Cough|Nighttime cough','', 'Symptoms alone do not establish asthma. Review symptom variability, spirometry and bronchodilator response.',[29,30]],
 ['Alpha-1 antitrypsin deficiency','Recurrent respiratory infections|Wheezing|Exertional breathlessness','Alpha-1 antitrypsin↓','Low AAT with respiratory findings merits review of confirmatory testing. This is a limited inherited lung disease pathway.',[2]],
 ['Kidney function review','Leg swelling|Fatigue|Itching|Puffy eyelids','Serum creatinine↑','A raised serum creatinine may reflect reduced filtration or other factors. Review prior results, hydration and eGFR. A single result cannot establish chronicity.',[3]],
 ['Hepatobiliary pattern','Jaundice|Dark urine|Pale stools|Abdominal pain|Fatigue','ALT↑|AST↑|Total bilirubin↑|Alkaline phosphatase↑','Review the enzyme and bilirubin pattern together. Isolated abnormalities have multiple possible causes. Check medication and exposure history.',[4]],
 ['Underactive thyroid review','Cold intolerance|Fatigue|Weight gain','TSH↑|Free T4↓','A raised TSH with low free T4 can fit primary hypothyroidism. Review the paired values, pregnancy status and medications.',[5,31]],
 ['Iron deficiency review','Pale skin|Fatigue|Weakness','Ferritin↓','Low ferritin suggests reduced iron stores. Review hemoglobin and blood loss history. Iron deficiency alone does not establish anemia.',[6]],
 ['Inflammatory arthritis review','Joint swelling|Morning joint stiffness|Joint pain','Rheumatoid factor↑','Review joint distribution and inflammatory examination. Rheumatoid factor can be raised in other illnesses and can be absent in rheumatoid arthritis.',[7]],
 ['Mononucleosis review','Swollen lymph nodes|Sore throat|Fever|Fatigue','Monospot+','Review symptom timing and EBV-specific testing. A heterophile test alone cannot establish the viral cause.',[8]],
 ['Dermatitis herpetiformis review','Itchy blistering rash|Itchy elbow rash|Itchy knee rash|Diarrhea','tTG-IgA+','A characteristic itchy rash may occur with celiac disease. Review serology and skin biopsy evidence. Antibodies alone do not establish the skin diagnosis.',[9,23]],
 ['Pregnancy assessment','Missed period|Breast tenderness|Fatigue','Pregnancy test+','A positive hCG result supports pregnancy but cannot establish its location or viability. Verify the result and pregnancy history.',[10,26]],
 ['Pharyngitis review','Sore throat|Fever|Tonsillar exudate|Tender anterior cervical nodes','Strep A+','Review viral causes and group A strep evidence. The adult Centor panel uses separate eligibility criteria.',[11]]
].map(([name,signs,tests,note,src],i)=>({name,signs:signs.split('|'),tests:tests?tests.split('|'):[],note,src,sys:i>2?i-1:i}))
const special15=['Sudden one-sided weakness','Sudden speech difficulty','Sudden vision loss','Chest pain','Sudden severe abdominal pain','Vaginal bleeding','Pelvic pain']
const names15={'b12':'Vitamin B12','cobalamin':'Vitamin B12','creatinine':'Serum creatinine','ntprobnp':'NT-proBNP','aat':'Alpha-1 antitrypsin','bilirubin total':'Total bilirubin','alp':'Alkaline phosphatase','ft4':'Free T4','rf':'Rheumatoid factor','ttg iga':'tTG-IgA','urine pregnancy test':'Pregnancy test','group a strep':'Strep A','group a streptococcus':'Strep A','gas':'Strep A','k':'Potassium','k+':'Potassium','ck':'Creatine kinase'}
const tests15=Array.from(new Set([...pathways15.flatMap(p=>p.tests.map(t=>t.slice(0,-1))),'Potassium','Creatine kinase']))
for(const k of tests15)names15[k.toLowerCase()]=k
const qualitative15=['Strep A','Pregnancy test','Monospot','tTG-IgA']
const pairs15=[]
function pair15(a,b,desc,src){for(const drug of b.split('|'))pairs15.push({a,b:drug,desc,src})}
pair15('simvastatin','clarithromycin|erythromycin','Contraindicated combination in SPS guidance. Risk of serious muscle injury. Prompt prescriber or pharmacist review is needed.',25)
pair15('atorvastatin','clarithromycin|erythromycin','Macrolides may increase atorvastatin exposure and muscle toxicity. Review with a pharmacist.',25)
pair15('clarithromycin','digoxin|warfarin|ticagrelor|ivabradine|ranolazine|domperidone','NHS lists a potential interaction with clarithromycin. Verify the exact combination before use.',15)
pair15('spironolactone','ibuprofen|aspirin|diclofenac','NHS lists this NSAID combination for review. Check kidney function and potassium with the prescriber.',22)
pair15('spironolactone','potassium chloride|potassium supplement','Potassium exposure warrants review for hyperkalemia.',22)
pair15('lithium','ibuprofen|furosemide','Potential lithium interaction. Review lithium monitoring and kidney function with a pharmacist.',28)
pair15('warfarin','ibuprofen','Anticoagulant and NSAID combination. Review bleeding risk.',24)
pair15('ibuprofen','naproxen|aspirin','Overlapping NSAIDs can increase adverse effects including gastrointestinal harm. Check indication and formulation.',24)
pair15('apixaban','warfarin|ibuprofen|naproxen|diclofenac','Review increased bleeding risk and any planned anticoagulant transition.',34)
const drugNames15=[...new Set(pairs15.flatMap(x=>[x.a,x.b]))].sort()
function rx15(r){
 const names=unique((r.drugList||'').toLowerCase().split(/[,;\n]/).map(x=>x.trim()).filter(x=>x&&!['none','none reported','none known','unknown'].includes(x)))
 const hits=pairs15.filter(p=>names.includes(p.a)&&names.includes(p.b))
 const checked=new Set(hits.map(p=>[p.a,p.b].sort().join('|'))),unchecked=[]
 for(let i=0;i<names.length&&unchecked.length<30;i++)for(let j=i+1;j<names.length&&unchecked.length<30;j++){
  if(!checked.has([names[i],names[j]].sort().join('|')))unchecked.push(names[i]+' + '+names[j])
 }
 return {review:rxCover16(hits),names,hits,unchecked,unsupported:names.filter(x=>!drugNames15.includes(x)),uncovered:names.length*(names.length-1)/2-hits.length}
}
function lab15(r){
 const map=new Map(),skipped=[]
 for(const l of r.labs||[]){
  if(l.date&&r.date&&l.date<r.date)continue
  const n=Object.hasOwn(names15,l.name.trim().toLowerCase())?names15[l.name.trim().toLowerCase()]:null
  const skip=reason=>skipped.push((l.name||'Unnamed test')+' · '+reason)
  if(!n){if(!['white blood cells','d-dimer'].includes(l.name.trim().toLowerCase()))skip('no system rule');continue}
  if(!l.date||!r.date||l.date!==r.date){skip('outside encounter date or date missing');continue}
  const u=l.unit.trim(),v=decimal14(l.value),lo=decimal14(l.low),hi=decimal14(l.high)
  let state
  if(qualitative15.includes(n)){
   if(u.toLowerCase()!=='qualitative'||!/^(positive|negative)$/i.test(l.value.trim())){skip('requires Positive or Negative and qualitative units');continue}
   state=l.value.trim().toLowerCase()==='positive'?'+':'−'
  }else{
   if(v===null||lo===null||hi===null||lo>=hi||v<0||!u||u!==l.rangeUnit?.trim()||u.toLowerCase()==='qualitative'){skip('check numeric result, ordered bounds and identical interval units');continue}
   state=v>hi?'↑':v<lo?'↓':'↔'
  }
  if(!map.has(n))map.set(n,[])
  map.get(n).push({state,text:n+' '+l.value+' '+u+' '+state})
 }
 const flags=[],readings=[]
 for(const [k,entries] of map){
  if(new Set(entries.map(x=>x.state)).size>1){skipped.push(k+' · discordant results withheld');continue}
  flags.push(k+entries[0].state);readings.push(...entries.map(x=>x.text))
 }
 return {flags,readings,skipped}
}
// Greedy maximum uncovered gain follows the uploaded minimum_cover.py.
// Enumerate subsets of triggered pathways only. Keep all matches visible.
function cover15(rows,terms){
 const target=new Set(terms),sets=rows.map(x=>new Set(x.support.filter(k=>target.has(k))))
 const possible=unique(sets.flatMap(s=>[...s])),missing=terms.filter(k=>!possible.includes(k))
 const left=new Set(possible),greedy=[]
 while(left.size){
  let best=-1,max=0
  sets.forEach((s,i)=>{const gain=[...s].filter(t=>left.has(t)).length;if(gain>max){max=gain;best=i}})
  if(best<0)break
  for(const t of sets[best])left.delete(t)
  greedy.push(best)
 }
 return {possible,missing,greedy,...exact16(sets,possible)}
}
function systems15(r,c){
 const flags=new Map(r.obs)
 for(const [term,state] of c.flags)flags.set(term,state)
 const yes=t=>flags.get(t)==='Present',rx=rx15(r),labs=lab15(r),urgent=[]
 if(special15.slice(0,3).some(yes))urgent.push(['Sudden neurologic symptoms may signal stroke. If current or recent, contact emergency services immediately even if symptoms resolved.',19])
 if(yes('Chest pain'))urgent.push(['Current chest pain requires immediate emergency assessment.',20])
 const preg=(r.labs||[]).some(l=>names15[l.name.toLowerCase().trim()]==='Pregnancy test'&&l.value.trim().toLowerCase()==='positive'&&l.date===r.date)||r.pregnancy==='Pregnant'
 if(yes('Sudden severe abdominal pain'))urgent.push(['Sudden severe abdominal pain requires emergency evaluation.',26])
 if(preg&&['Vaginal bleeding','Pelvic pain','Abdominal pain'].some(yes))urgent.push(['Pregnancy with bleeding or pelvic or abdominal pain needs urgent assessment for possible ectopic pregnancy. Severe pain or fainting warrants emergency services.',26])
 extraSafety16(yes,urgent)
 const rows=pathways15.map(p=>{
  const s=p.signs.filter(yes),l=p.tests.filter(t=>labs.flags.includes(t))
  return {...p,support:[...s,...l],absent:p.signs.filter(t=>flags.get(t)==='Absent'),unknown:p.signs.filter(t=>!flags.has(t)||flags.get(t)==='Unknown'),trigger:l.length>0||s.length>=2&&p.signs.slice(0,p.anchorCount||(p.sys===9?3:1)).some(yes)}
 }).filter(p=>p.trigger)
 const terms=unique([...r.obs.filter(([t])=>yes(t)&&!c.conflicts.includes(t)).map(x=>x[0]),...rows.flatMap(x=>x.support),...labs.flags.filter(x=>/[↑↓+]$/.test(x))])
 const cover=cover15(rows,terms)
 const context=[]
 context20(r,rx,labs,context)
 if(rx.names.includes('spironolactone')&&labs.flags.includes('Potassium↑'))context.push(['Potassium is above the entered interval with spironolactone listed. Prompt clinical review is needed.',22])
 if(rx.hits.some(x=>x.src===25)&&(yes('Muscle aches')||yes('Muscle weakness')||labs.flags.includes('Creatine kinase↑')))context.push(['Muscle findings or elevated CK occur alongside a flagged statin pair. Promptly review possible muscle injury.',25])
 if(preg&&r.pregnancy==='Not pregnant')context.push(['Pregnancy history and test result disagree. Reconcile before interpreting glucose thresholds.',10])
 return {trends:longitudinal16(r),rx,labs,urgent,rows,cover,context,preg}
}
const medLimit15='Verify ingredient mappings. Strength, route and dose are not evaluated. Only listed pairs are checked. Unmatched combinations have unknown status. Verify the full list with a pharmacist. Do not change treatment based on this screen.'
function summary15(z){
 const {rx,rows,cover,labs}=z
 const names=indices=>indices.map(i=>rows[i].name).join(' · ')||'None'
 const evidence=rows.map(p=>({title:isolated21(p)?labels15[p.sys]+' / Isolated result · '+p.support[0]:labels15[p.sys]+' / '+p.name,lines:['Shared · '+p.support.join(', '),'Absent · '+(p.absent.join(', ')||'none recorded'),'Unknown or unrecorded · '+(p.unknown.join(', ')||'none'),(isolated21(p)?'Lab review only. '+p.name+' requires clinical context. ':'')+p.note],source:p.src.map(i=>refs15[i]).join(' · ')}))
 const interactions=rx.hits.map(p=>({title:p.a+' + '+p.b,lines:[p.desc],source:refs15[p.src]}))
 const bounds=['Greedy · '+names(cover.greedy),'Minimum · '+names(cover.exact),'Reachable · '+(cover.possible.join(', ')||'none'),'Uncovered · '+(cover.missing.join(', ')||'none'),cover.states+' states evaluated · '+cover.ties+' minimum solution'+(cover.ties===1?'':'s')+'. This measures overlap only. It cannot determine causes or probabilities.']
 const missing=[...(rx.mapping||[]),'Outside interaction list · '+(rx.unsupported.join(', ')||'none'),rx.uncovered+' pairs outside this list.',...rx.unchecked,medLimit15]
 return {evidence,interactions,bounds,missing,blocks:[...z.urgent.map(([t,i])=>({title:'Emergency review',lines:[t],source:refs15[i]})),...z.context.map(([t,i])=>({title:'Medication or history review',lines:[t],source:refs15[i]})),...interactions,...(rx.review&&rx.hits.length>1?[{title:'PvsNP · interaction review index',lines:rx.review.lines}]:[]),...trendReport16(z),{title:'Interaction coverage',lines:missing},...evidence,{title:'System evaluation limits',lines:['Educational reference patterns only. All other explanations remain possible. Current encounter date only.',...labs.skipped]},{title:'PvsNP system evidence coverage',lines:bounds}]}
}
function show15(z){
 const {evidence,interactions,bounds,missing}=summary15(z)
 const {rx,rows,cover,labs}=z
 const lines=arr=>arr.map(t=>'<div class=aLine>'+esc(t)+'</div>').join('')
 const source=s=>'<div class=aSource>'+esc(s)+'</div>'
 const matched=new Set(rows.map(x=>x.sys))
 const group=(x)=>'<details><summary>'+esc(x.title)+'</summary>'+lines(x.lines)+source(x.source)+'</details>'
 return `${z.urgent.map(([t,i])=>'<section class=aDanger>'+esc(t)+source(refs15[i])+'</section>').join('')}
 ${panel24(z.cardio)}
 ${!rx.hits.length&&!z.context.length?(z.nn26?panel26(z.nn26):'<section>Neural comparison unavailable</section>'):''}
 ${!rx.hits.length&&!z.context.length?panel25(z.profile25):""}
 ${!rx.hits.length&&!z.context.length?panel23(z.fusion):""}
 ${!rx.hits.length&&!z.context.length&&z.course?combined17(z.course):''}
 <section class="med15 ${rx.hits.length||z.context.length?'highlight15':''}"><div class=row><h2>Medication & history checks</h2><b>${rx.hits.length} pair flag${rx.hits.length===1?'':'s'}</b></div>
 ${interactions.map(x=>'<div class=pair15><b>'+esc(x.title)+'</b> · '+esc(x.lines[0])+'<div class=aSource>'+x.source+'</div></div>').join('')}
 ${z.context.map(([t,i])=>'<div class=pair15>'+esc(t)+source(refs15[i])+'</div>').join('')}
 <div class=scope15>${rx.names.length} entries · ${rx.uncovered} pair${rx.uncovered===1?"":"s"} unchecked · ${pairs15.length} reference pairs</div>
 ${rx.review&&rx.hits.length>1?`<details id="rxIndex16"><summary>PvsNP · ${rx.hits.length} warnings in ${rx.review.picked.length} review group${rx.review.picked.length===1?"":"s"}</summary>${lines(rx.review.lines)}</details>`:''}
 ${rx.unchecked.length?`<details><summary>Unchecked combinations · first ${rx.unchecked.length}</summary>${lines(rx.unchecked)}</details>`:''}
 ${rx.mapping?.length?'<div class=aLine>Check ingredient mappings</div>'+lines(rx.mapping):''}
 ${rx.unsupported.length?'<b>Outside interaction list · '+esc(rx.unsupported.join(', '))+'</b>':''}
 <div class=aLine>${medLimit15}</div></section>
 ${rx.hits.length||z.context.length?(z.nn26?panel26(z.nn26):'<section>Neural comparison unavailable</section>'):''}
 ${rx.hits.length||z.context.length?panel25(z.profile25):""}
 ${rx.hits.length||z.context.length?panel23(z.fusion):""}
 ${rx.hits.length||z.context.length?combined17(z.course):''}
 ${trends16(z.trends)}
 <section class=grid15>
 ${labs.readings.length?`<div class=reading15><b>Encounter lab results</b><div class=chips15>${labs.readings.map(t=>'<span>'+esc(t)+'</span>').join('')}</div><div class=scope15>↑ above interval · ↓ below · ↔ within · + positive · − negative</div></div>`:''}<div class=row><h2>Body systems</h2><b>${matched.size} of 12 with matches</b></div>
 <div class=tiles15>${labels15.map((n,i)=>`<button type=button data-system="${i}" class="${matched.has(i)?'match15':''}">${matched.has(i)?'●':'○'} ${esc(n)}</button>`).join('')}</div>
 <div class=scope15>Select any system for its rules. A blank circle cannot rule out disease.</div><div id=detail15></div>
 ${evidence.map((x,i)=>`<details id="rule15${i}" ${i===0?'open':''}><summary>${esc(x.title)}</summary><b>${esc(x.lines[0])}</b><div class=aLine>${esc(x.lines[3])}</div>${lines(x.lines.slice(1,3))}${source(x.source)}</details>`).join('')||'<p>No reference pattern triggered.</p>'}
 ${labs.skipped.length?'<details open><summary>Lab entries outside system rules</summary>'+lines(labs.skipped)+'</details>':''}
 <details><summary>How the display works</summary>Each pathway opens for a matching lab flag or its anchor finding plus another listed finding. These are display rules without validated diagnostic weights. Only exact same-day results count. ↑ above, ↓ below, + positive. Absence and unknowns do not exclude a condition.</details></section>
 <section class=aCase><h2>PvsNP · System coverage</h2>${lines(bounds)}<p>All triggered references stay visible, including those outside the minimum set.</p></section>`
}
function bind15(z){
 R('#aResult').querySelectorAll('[data-system]').forEach(button=>button.onclick=()=>{
  const i=+button.dataset.system,panel=R('#detail15')
  panel.innerHTML='<b>'+esc(labels15[i])+'</b>'+pathways15.filter(p=>p.sys===i).map(p=>'<div class=aLine>'+esc(p.name)+' · anchor '+esc(p.signs.slice(0,p.anchorCount||(i===9?3:1)).join(' or '))+' plus another listed finding, or a matching test where available.</div><div>Findings · '+esc(p.signs.join(', '))+'</div><div>Test flags · '+esc(p.tests.join(', ')||'none')+'</div><div class=aSource>'+p.src.map(x=>refs15[x]).join(' · ')+'</div>').join('')
  z.rows.forEach((p,j)=>R('#rule15'+j).open=p.sys===i)
 })
}
function teaching15(r,kind){
 const lab=(name,value,unit,low,high)=>({name,value:String(value),date:r.date,unit,low:String(low),high:String(high),rangeUnit:unit})
 if(kind==='SYSTEMS'){
  Object.assign(r,{ageYears:'58',duration:'2 weeks',drugList:'Spironolactone, ibuprofen',obs:['Fatigue','Leg swelling','Cold intolerance','Pale skin'].map(t=>[t,'Present']),labs:[lab('Serum creatinine',1.6,'mg/dL',0.6,1.1),lab('Potassium',5.3,'mmol/L',3.5,5.1),lab('Ferritin',11,'ng/mL',15,150),lab('TSH',6.7,'mIU/L',0.4,4)]})
 }else if(kind==='MUSCLE'){
  Object.assign(r,{drugList:'Simvastatin, clarithromycin',obs:[['Muscle aches','Present'],['Joint swelling','Absent']],labs:[lab('CK',370,'U/L',30,180)]})
 }
 return r
}
