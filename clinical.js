// CDC symptom excerpts paraphrased into a small controlled vocabulary.
const clinicRefs=[
['COVID-19 · SARS-CoV-2','Fever|Cough|Shortness of breath|Fatigue|Headache|Muscle aches|Nausea|Vomiting|Diarrhea|New loss of taste or smell|Sore throat|Runny nose|Chills','covid/signs-symptoms/index.html','Nirmatrelvir with ritonavir has significant drug interactions. Remdesivir is another antiviral. Eligibility depends on risk, timing and clinical assessment.','covid/hcp/clinical-care/outpatient-treatment.html'],
['Influenza · flu viruses','Fever|Chills|Cough|Sore throat|Runny nose|Muscle aches|Headache|Fatigue|Vomiting|Diarrhea','flu/signs-symptoms/index.html','Antivirals include oseltamivir, zanamivir, peramivir and baloxavir. Inhaled zanamivir is unsuitable for people with asthma or COPD.','flu/hcp/antivirals/summary-clinicians.html'],
['RSV · respiratory syncytial virus','Runny nose|Poor appetite|Cough|Sneezing|Fever|Wheezing','rsv/symptoms/index.html','Antivirals are not routinely recommended for RSV. Management generally involves supportive care.'],
['Norovirus','Vomiting|Diarrhea|Nausea|Abdominal pain|Fever|Headache|Muscle aches','norovirus/about/index.html','No specific antiviral treatment. Fluid replacement addresses dehydration.'],
['Rotavirus','Vomiting|Watery diarrhea|Fever|Abdominal pain|Dehydration','rotavirus/about/index.html','No specific antiviral treatment. Fluid replacement is important in dehydration.'],
['Measles virus','Fever|Cough|Runny nose|Red watery eyes|Rash|Koplik spots','measles/signs-symptoms/','No FDA-approved specific antiviral. Suspected measles requires immediate contact with a healthcare provider by phone before visiting.','measles/hcp/clinical-overview/index.html'],
['Chickenpox · varicella-zoster virus','Itchy blistering rash|Fever|Fatigue|Poor appetite|Headache','chickenpox/signs-symptoms/index.html','Acyclovir and valacyclovir are antivirals considered for selected patients at increased risk.','chickenpox/hcp/clinical-guidance/index.html'],
['Dengue viruses','Fever|Pain behind eyes|Muscle aches|Joint pain|Nausea|Vomiting|Rash','dengue/signs-symptoms/index.html','No specific antiviral. CDC advises avoiding aspirin and ibuprofen in suspected dengue because of bleeding risk.','dengue/treatment/'],
['Hepatitis A virus','Jaundice|Dark urine|Pale stools|Abdominal pain|Nausea|Vomiting|Diarrhea|Fever|Fatigue|Poor appetite|Joint pain','hepatitis-a/signs-symptoms/index.html','Supportive care. Medication use requires review because liver function may be affected.','hepatitis-a/hcp/clinical-care/'],
['Hand, foot and mouth disease · enteroviruses','Fever|Mouth sores|Rash on palms or soles|Sore throat','hand-foot-mouth/signs-symptoms/','Care generally focuses on discomfort and hydration.','hand-foot-mouth/about/'],
['Mononucleosis · often Epstein–Barr virus','Fatigue|Fever|Sore throat|Swollen lymph nodes|Headache|Rash|Muscle aches','epstein-barr/about/mononucleosis.html','Other infections also cause this syndrome. CDC cautions against amoxicillin and ampicillin with infectious mononucleosis.'],
['Giardiasis · Giardia parasite','Greasy stools|Diarrhea|Gas|Dehydration|Abdominal cramps|Nausea','giardia/signs-symptoms/index.html','Antiparasitic options include tinidazole, nitazoxanide and metronidazole. Selection requires a clinical assessment.','giardia/hcp/clinical-care/index.html'],
['Malaria · Plasmodium parasites','Fever|Headache|Chills|Fatigue|Muscle aches|Nausea|Vomiting|Diarrhea','malaria/symptoms/','Treatment depends on species, severity, pregnancy and local resistance. Fever with possible malaria exposure requires urgent medical evaluation.','malaria/hcp/clinical-guidance/treatment-of-uncomplicated-malaria.html']
].map(([name,list,url,therapy,drug=url])=>({name,features:list.split('|'),url:'https://www.cdc.gov/'+url,therapy,drug:'https://www.cdc.gov/'+drug}))
clinicRefs.push(...moreRefs)
const clinicTerms=[...new Set(clinicRefs.flatMap(x=>x.features))].sort()
const clinicFields={history:'Onset, course, age group and exposure history',tests:'Test, date, units and reported result',meds:'Current medications, allergies and reactions',risk:'Pregnancy, renal or hepatic considerations and interactions reviewed',impression:'Reviewer assessment, alternatives and evidence',outcome:'Confirmation status, follow-up and outcome'}
const scenarios={
'Digestive illness':['Vomiting','Watery diarrhea','Abdominal pain','Nausea'],
'Jaundice':['Dark urine','Pale stools','Jaundice','Fatigue'],
'Fever and rash':['Fever','Pain behind eyes','Joint pain','Rash'],
'Mouth and skin':['Mouth sores','Rash on palms or soles','Fever'],
'Sore throat':['Sore throat','Fatigue','Swollen lymph nodes'],
'Intestinal parasite review':['Greasy stools','Gas','Diarrhea','Abdominal cramps'],
'Respiratory illness':['Runny nose','Cough','Wheezing'],
'Original cough example':['Productive cough']}
function clinicalCompare(entries){
 const flags=new Map(),extra=[],conflicts=[]
 for(const [label,state] of entries){
  const term=({'Productive cough':'Cough','Dry cough':'Cough','Dyspnea':'Shortness of breath','Dyspnoea':'Shortness of breath','Myalgia':'Muscle aches','Rhinorrhea':'Runny nose','Diarrhoea':'Diarrhea','Loss of appetite':'Poor appetite'})[label]||label
  if(!clinicTerms.includes(term)){extra.push(label);continue}
  if(term==='Cough'&&label!==term&&state!=='Present'){extra.push(label);continue}
  const old=flags.get(term)
  if(old&&old!==state&&state!=='Unknown'&&old!=='Unknown')conflicts.push(term)
  if(!old||state!=='Unknown')flags.set(term,state)
 }
 for(const [child,parent] of [['Watery diarrhea','Diarrhea'],['Itchy blistering rash','Rash'],['Rash on palms or soles','Rash']]){
   if(flags.get(child)==='Present'&&!conflicts.includes(child)){
     if(flags.get(parent)==='Absent')conflicts.push(parent,child)
     else flags.set(parent,'Present')
   }
 }
 for(const c of conflicts)flags.set(c,'Unknown')
 const rows=clinicRefs.map(ref=>{
  const groups={Present:[],Absent:[],Unknown:[],Unrecorded:[]}
  for(const t of ref.features)groups[flags.get(t)||'Unrecorded'].push(t)
  return {...ref,...groups}
 })
 return {rows,extra,conflicts,flags}
}
const clinicalLimit='Educational symptom overlap only. These short lists omit many findings and causes, including noninfectious conditions. Counts cannot establish likelihood, exclude illness or determine treatment. History, tests, medications, files and notes require human review and are never scored.'
function caseView(){return `<p>Start with fictional or de-identified observations. Choose a sample or add findings from any system.</p>
<section><div class=row><b>Fictional examples</b><select id=sample aria-label="Example">${opts(Object.keys(scenarios))}</select><button onclick="example($('#sample').value)">Replace with sample</button><button onclick="obs.clear();caseRun()">Clear worksheet</button></div>
<div class=row style="margin:16px 0"><input aria-label="Filter findings" placeholder="Find a symptom…" oninput="filterObs(this.value)"><select style="max-width:270px" aria-label="Observation" id=ob></select><select aria-label="State" id=state>${opts(['Present','Absent','Unknown'])}</select><button class=primary id=addobs onclick="if($('#ob').value){obs.set($('#ob').value,$('#state').value);caseRun()}">Add or update</button></div>
<div class=row><span>Quick add as present</span>${['Fever','Fatigue','Rash','Diarrhea','Jaundice','Headache','Cough'].map(n=>`<button onclick="obs.set('${n}','Present');caseRun()">+ ${n}</button>`).join('')}</div><div id=list></div>
<div class=row style="margin-top:16px"><button class=primary onclick="go(19)">Review infections →</button><button onclick="go(16)">Records & PDF</button></div></section><div id=out></div>`}
function filterObs(q){
 const matches=a=>opts(a.filter(n=>n.toLowerCase().includes(q.toLowerCase().trim())))
 $('#ob').innerHTML='<optgroup label="Reference findings">'+matches(clinicTerms)+'</optgroup><optgroup label="Additional worksheet findings">'+matches(pres.filter(n=>!clinicTerms.includes(n)))+'</optgroup>'
 $('#addobs').disabled=!$('#ob').value
}
function example(label='Original cough example'){
 obs=new Map(scenarios[label].map(x=>[x,'Present']))
 if(label==='Original cough example'){obs.set('Dry cough','Absent');obs.set('Hypoxemia','Unknown')}
 caseRun()
}
function reviewPage(){
 const {rows,extra,conflicts,flags}=clinicalCompare(obs)
 const count=rows.filter(x=>x.Present.length).length
 const multiple=rows.filter(x=>x.Present.length>1).length
 const ordered=rows.map((r,i)=>({...r,i})).sort((a,b)=>Math.min(2,b.Present.length)-Math.min(2,a.Present.length))
 return `<section><div class=row><h2>Infection review</h2><button onclick="go(6)">Edit findings</button><button onclick="go(21)">Published cases</button><button onclick="go(20)">Pharmacology</button><button class=primary onclick="go(16)">Records & PDF →</button></div>
 <p>16 viral references and 7 parasitic diseases · ${count} with at least one shared finding. Grouped by overlap, then in library order. A single shared symptom is weak evidence. Flu and COVID-19 can look alike.</p>
 <div class=notice>${clinicalLimit}</div>
 ${conflicts.length?'<p>Conflicting states counted as unknown · '+esc(conflicts.join(', '))+'</p>':''}
 ${extra.length?'<p>Recorded outside comparison · '+esc(extra.join(', '))+'</p>':''}
 <p>Present in comparison · ${esc([...flags].filter(x=>x[1]==='Present').map(x=>x[0]).join(', ')||'None')}</p>
 <p>Dry or productive cough marked present counts once as cough. Absence of a subtype cannot establish absence of cough. Watery diarrhea and specific rashes also count under the broader finding. Unknown and unrecorded remain separate.</p>
 <p><b>${multiple} with multiple shared findings</b> · ${count-multiple} with one · ${rows.length-count} with none. Grouping is for display only.</p>
 <label><input style="width:auto" type=checkbox onchange="document.querySelectorAll('.zeroRef').forEach(x=>x.hidden=!this.checked)"> Include references with zero shared findings</label></section>
 ${ordered.map((r,j)=>`${j===0&&multiple?'<h2>Multiple shared findings</h2>':''}${j===multiple&&count>multiple?'<h2>Single shared finding · limited overlap</h2>':''}<section ${r.Present.length?'':'class=zeroRef hidden'}><div class=row><h2>${r.name}</h2><b style="color:#007669">${r.Present.length} shared of ${r.features.length} listed</b></div>
 <div style="display:flex;gap:4px;margin:10px 0">${Object.entries({Present:'#087d70',Absent:'#b66920',Unknown:'#7787a0',Unrecorded:'#dae3e7'}).map(([k,c])=>r[k].map(n=>`<span title="${k} · ${n}" style="background:${c};height:7px;flex:1;border-radius:4px"></span>`).join('')).join('')}</div>
 ${['Present','Absent','Unknown','Unrecorded'].map(k=>`<div><b>${k}</b> · ${r[k].join(', ')||'—'}</div>`).join('')}
 <p style="overflow-wrap:anywhere">CDC · ${r.url}</p><button onclick="pharmPage(${r.i})">Medication reference →</button></section>`).join('')}`
}
function pharmPage(i){
 if(page!==20){go(20);if(i==null)return}
 $('article').innerHTML=`<h1>Pharmacology</h1><p>23 CDC-based profiles covering treatment or prevention for education. Use Assessment for limited generic-name pair screening. No prescribing or dose calculation. Check current guidance with a clinician or pharmacist.</p><section><div class=row><h2>Interaction references · ${pairs15.length} pairs</h2><button class=primary onclick="go(23)">Open assessment →</button></div><p>${medLimit15}</p><input id=pairLook16 placeholder="Search interactions by generic name" aria-label="Search interactions" style="width:100%" oninput="pairFilter16()"><div id=pairLibrary16 style="max-height:260px;overflow:auto"></div></section><div class=row><input id=drugq placeholder="Search drugs or infections" aria-label="Drug or infection" oninput="drugFilter()"><button onclick="pharmPage()">Show all</button><button onclick="go(19)">Return to review</button><button onclick="go(16)">Document medications</button></div><div class=row style="justify-content:start;margin-top:14px"><label>Reference group &nbsp;<select aria-label="Reference group" id=rxGroup onchange="drugFilter()"><option>All profiles</option><option>Viral</option><option>Parasitic</option></select></label><span class=tag id=rxCount></span></div><div id=drugs style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:12px;margin-top:14px"></div>`
 $('#drugq').value=clinicRefs[i]?.name||'';drugFilter()
}
function drugFilter(){
 const q=$('#drugq').value.toLowerCase().trim()
 const group=$('#rxGroup').selectedIndex
 const results=clinicRefs.filter((x,i)=>(!group||group===([11,12,18,19,20,21,22].includes(i)?2:1))&&(x.name+' '+x.therapy).toLowerCase().includes(q))
 $('#rxCount').textContent=results.length+' of '+clinicRefs.length+' profiles'
 $('#drugs').innerHTML=results.map(x=>`<section style="margin:0;border-top:4px solid #147e75"><h2>${x.name}</h2><p>${x.therapy}</p><small style="overflow-wrap:anywhere">CDC · ${x.drug}</small></section>`).join('')||'<p>No match in this limited library.</p>'
}

function pairFilter16(){
 const q=val('pairLook16').toLowerCase().split(/[, +]+/).filter(Boolean)
 R('#pairLibrary16').innerHTML=!q.length?'':pairs15.filter(p=>q.every(t=>(p.a+' '+p.b).includes(t))).map(p=>`<div class=line><b>${esc(p.a+' + '+p.b)}</b><div>${esc(p.desc)}</div><div style="overflow-wrap:anywhere">${esc(refs15[p.src])}</div></div>`).join('')||'No listed pair. Interaction status remains unknown.'
}
