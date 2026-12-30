const reportLinks=['preview/mmwrhtml/00018770.htm','preview/mmwrhtml/00001244.htm','volumes/72/wr/mm7241a3.htm','preview/mmwrhtml/mm5919a1.htm','preview/mmwrhtml/mm5707a1.htm'].map(p=>'https://www.cdc.gov/mmwr/'+p)
const liverPanel=(ast,bili,alp)=>[['AST',ast,'U/L'],['Total bilirubin',bili,'mg/dL'],['Alkaline phosphatase',alp,'U/L']]
const reports=[
 ['M01','Malaria',2,1,'Fever|Muscle aches|Malaise',[['Parasitemia',3.2,'%','Admission'],['Parasitemia',0.2,'%','Before discharge']],'P. falciparum PCR positive. Babesia PCR negative.','Improved and discharged','The original working diagnosis was babesiosis. Confirmation of malaria followed discharge. Long-term recovery was not reported.'],
 ['E01','Hepatitis E',0,1,'Headache|Nausea|Jaundice',liverPanel(2100,7.5,516),'Anti-HEV positive. Hepatitis A, B and C markers negative.','Full recovery','Travel preceded symptoms. The specific source was uncertain.'],
 ['E02','Hepatitis E',0,2,'Diarrhea|Sore throat|Fever|Malaise|Weight loss|Jaundice',liverPanel(1262,5.5,245),'Anti-HEV detected. Hepatitis A, B and C markers negative.','Full recovery','Eye yellowing was recorded as jaundice. Symptoms began during travel.'],
 ['E03','Hepatitis E',0,3,'Nausea|Fever|Fatigue|Jaundice',liverPanel(2256,6.4,258),'Anti-HEV detected. Hepatitis A, B and C markers negative.','Full recovery','Eye yellowing was recorded as jaundice. The report also describes upper abdominal discomfort.'],
 ['B01','Babesiosis',1,1,'Fever|Malaise|Weakness',[['Hemoglobin',14.9,'g/dL','Admission'],['Parasitemia',50,'%','Aug 5'],['Parasitemia',20,'%','Aug 7'],['Parasitemia',5,'%','Aug 8']],'B. microti on repeat blood film after an initially negative result.','Recovered and discharged','Subsequent blood films were negative. Rash was explicitly absent.'],
 ['B02','Babesiosis',1,2,'Fever|Chills',[['Parasitemia',2.4,'%','Initial, approx.'],['Parasitemia',1.4,'%','Day 3'],['Parasitemia',0.1,'%','Day 5']],'Blood films showed B. microti.','Recovered and discharged','Fever and chills developed after prior hospitalization. Only the numeric series is plotted.']
,
 ['D01','Dengue',3,1,'Fever|Headache|Chills|Malaise|Pain behind eyes',[['White blood cells',3900,'/µL'],['Platelets',115000,'/µL'],['Hematocrit',43,'%']],'DENV-1 RNA detected and IgM positive.','Full recovery','Recovery documented at follow-up after emergency discharge.'],
 ['R01','Measles',4,5,'Cough|Conjunctivitis|Runny nose|Fever|Rash|Seizure',[],'Measles RNA and IgM positive.','Recovered and discharged','Four-day hospitalization. No numeric lab result abstracted.']
].map(([id,name,source,num,findings,labs,test,outcome,note])=>({id,name,source,num,findings:findings.split('|'),labs,test,outcome,note}))
// Adapted from PvsNP_Project / flow_problems / minimum_cover.py.
// The ground set contains descriptive evidence tags. No disease scores.
function reportSet(r){return new Set([...r.findings,...r.labs.map(a=>a[0]),r.outcome])}
function reportCover(pool,target){
 const sets=pool.map(reportSet),all=new Set(sets.flatMap(s=>[...s])),wanted=unique(target),missing=wanted.filter(t=>!all.has(t)),possible=wanted.filter(t=>all.has(t))
 let left=new Set(possible),greedy=[]
 while(left.size){
  let best=-1,gain=0
  sets.forEach((s,i)=>{let n=[...left].filter(t=>s.has(t)).length;if(n>gain){gain=n;best=i}})
  if(best<0)break
  greedy.push(pool[best].id);for(const t of sets[best])left.delete(t)
 }
 let exact=null,ties=0
 for(let mask=0;mask<2**sets.length;mask++){
  const selected=sets.map((s,i)=>i).filter(i=>mask&(1<<i))
  if(!possible.every(t=>selected.some(i=>sets[i].has(t))))continue
  if(!exact||selected.length<exact.length){exact=selected.map(i=>pool[i].id);ties=1}
  else if(selected.length===exact.length)ties++
 }
 return {possible,missing,greedy,exact,ties}
}
function evidencePage(){
 $('article').innerHTML=`<div id="evidence"><div class="row"><div><div class="eyebrow">CDC / MMWR &nbsp; · &nbsp; CASE LIBRARY</div><h1>Published cases</h1></div><button onclick="go(22)">All cohorts</button><button onclick="go(19)">Infection review →</button></div>
 <div class="evmetrics">${[[reports.length,'Published cases'],[reports.reduce((n,r)=>n+r.labs.length,0),'Lab measurements'],[clinicRefs.length,'Infection profiles'],[reportLinks.length,'Source reports']].map(([v,t])=>`<div><strong>${v}</strong> ${t}</div>`).join('')}</div>
 <div class="evsplit"><section><div class="eyebrow">CASE INDEX</div><input aria-label="Filter published cases" id=evq placeholder="Search cases or labs" oninput="evidenceList()"><div id=evlist></div></section><div id=evdetail></div></div>
 <section><div class=row><h2>PvsNP · Minimum case cover</h2><select id=evscope aria-label="Evidence to cover" onchange="evidenceMath()"><option>Lab names and outcomes</option><option>Findings and lab names</option><option>Present worksheet findings</option></select></div><div id=evmath></div></section>
 <p>Eight selected historical case summaries, checked against published reports. No underlying charts were audited. The sample cannot estimate diagnostic accuracy, prognosis or treatment effects. Fictional examples are kept separate.</p></div>`
 evidenceList()
}
let evPool=[],evIndex=0
function evidenceList(){
 const q=$('#evq').value.toLowerCase().trim()
 evPool=reports.filter(r=>[r.id,r.name,...r.findings,...r.labs.flat(),r.test,r.outcome].join(' ').toLowerCase().includes(q))
 $('#evlist').innerHTML=evPool.map((r,i)=>`<button onclick="evidenceDetail(${i})"><b>${r.name}</b><small>${r.id} &nbsp; · &nbsp; ${r.labs.length} measurements</small></button>`).join('')||'<p>No matching report</p>'
 evidenceDetail(0);evidenceMath()
}
function evidenceMath(){
 const mode=$('#evscope').selectedIndex
 const comparison=clinicalCompare(obs)
 const wanted=mode===2?[...[...comparison.flags].filter(x=>x[1]==='Present').map(x=>x[0]),...comparison.extra.filter(n=>obs.get(n)==='Present')]:reports.flatMap(r=>[...r.labs.map(a=>a[0]),...(mode?r.findings:[r.outcome])])
 const {possible,missing,greedy,exact,ties}=reportCover(evPool,wanted)
 $('#evmath').innerHTML=wanted.length?`<div class=evmath><div>Greedy selection <b>${greedy.join(' · ')||'—'}</b></div><div>Exact minimum <b>${exact.join(' · ')||'—'}</b></div><div>Tags covered <b>${possible.length} / ${possible.length+missing.length}</b></div></div>
 <p>${2**evPool.length} subsets checked · ${ties} minimum solutions for the reachable tags. The search filter changes the available cases. ${missing.length?'Uncovered · '+esc(missing.join(', ')):''}</p>
 <details><summary>Inspect the calculation</summary><p>Each case supplies distinct tag names. Your minimum_cover.py method takes the case adding the most remaining tags at each step. Exhaustive search checks the smallest subset covering every reachable tag. Ties use case order. Only names are compared, never numeric values or predicted outcomes.</p><p>Covered · ${esc(possible.join(', ')||'None')}</p></details>`:'<p>Add present findings to the case worksheet to compare coverage.</p>'
}
function evidenceDetail(i){
 evIndex=i
 const r=evPool[i],el=$('#evdetail')
 if(!r){el.innerHTML='';return}
 $('#evlist').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const points=r.labs.filter(a=>a[0]==='Parasitemia'),peak=Math.max(...points.map(a=>a[1]))
 el.innerHTML=`<section><div class=row><div class=eyebrow>${r.id} &nbsp; / &nbsp; ${['1989–92','1982','2023','2009','2007'][r.source]} &nbsp; · &nbsp; ${r.source===0?'PATIENT':'CASE'} ${r.num}</div><span class=tag>Published outcome</span></div>
 <h2>${r.name}</h2><div>${r.findings.join(' &nbsp; · &nbsp; ')}</div><p>${r.test}</p>
 ${points.length?`<div class=evtrend><b>Parasitemia</b> &nbsp; · &nbsp; % of red blood cells
 ${points.map(a=>`<div><span>${a[3]}</span><i><em style="width:${a[1]/peak*100}%"></em></i><b>${a[1]}%</b></div>`).join('')}<small>Within-case scale from 0 to ${peak}% · time intervals vary</small></div>`:''}
 ${r.labs.filter(a=>a[0]!=='Parasitemia').map(a=>`<div class="line row"><span>${a[0]}</span><b>${a[1]} ${a[2]}</b></div>`).join('')}
 <div class=evend><div class=eyebrow>REPORTED OUTCOME</div><b>${r.outcome}</b><div>${r.note}</div></div>
 <p class=evsrc>CDC MMWR · ${reportLinks[r.source]}</p>
 <div class=row><button class=primary onclick="reviewPublished()">Review symptoms →</button><button onclick="pharmPage(clinicRefs.findIndex(x=>x.name.startsWith(evPool[evIndex].name)))">Pharmacology</button></div></section>`
}
function reviewPublished(){
 const r=evPool[evIndex]
 const apply=()=>{obs=new Map(r.findings.map(n=>[n,'Present']));if(r.id==='B01')obs.set('Rash','Absent');go(19)}
 if(obs.size)dialog('Replace temporary worksheet?', 'Copy only the reported symptoms from '+r.id+'. Saved cases stay unchanged.', 'Replace',apply);else apply()
}
