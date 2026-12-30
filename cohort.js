const sourceGroups=[
 ['CDC case reports','Laboratory evidence','Named medications reported in the article. No entry means a drug name was not abstracted.','Case narratives · positive test evidence, historical treatment and reported status. No treatment recommendations.','CDC MMWR'],
 ['Hospital & ED','Coded diagnoses','Given = eMAR Administered. Order = prescription without a matching given name.','Johnson et al. (2023), PhysioNet MIMIC-IV and ED demos v2.2. Grouped ED complaints by linked admission. Only numeric lab rows with an admission ID are shown. Time is hours relative to admission. ICD coding is not proof of a diagnosis.','10.13026/dp1f-ex47 · 10.13026/jzz5-vs76 · ODbL 1.0'],
 ['HIV trial','Study eligibility','Randomized arm, independent of adherence. Historical trial only.','ACTG 175 · HIV-1 study. CD4 and CD8 counts at baseline and weeks 20 or 96 where reported. Event means CD4 decline ≥50%, AIDS progression or death. Censoring means the event was not observed before follow-up ended.','Hammer et al. · speff2trial 1.0.5 · GPL-2'],
 ['Biliary disease','Study population','Study assignment, including placebo.','Primary biliary cholangitis · Y yes, N no. Edema S includes untreated or resolved edema. Censoring does not establish recovery. Units follow UCI. Ambiguous units remain unspecified.','Dickson et al. · 10.24432/C5R02G · CC BY 4.0'],
 ['Hepatitis C','Study population','No per-person drug names published here.','Symptom codes 1 and 2 retained as published because the code direction is unclear. RNA EOT is the end-of-treatment measurement only. Units and assay thresholds are not inferred. A value of 5 does not establish cure.','Kamal et al. · 10.24432/C5989V · CC BY 4.0'],
 ['Diabetes stays','ICD-9 categories','Recorded diabetes drug status. Up, Down and Steady describe changes.','Diabetes encounters, 1999–2008. Up to three diagnosis categories. Only reported glucose and A1C categories appear. Readmission is the recorded category, not recovery. Repeat visits may involve the same person.','Clore et al. · 10.24432/C5230J · CC BY 4.0']
]
const rxHistory={M01:['Artemether-lumefantrine after confirmation'],B01:['Clindamycin + quinine'],B02:['Clindamycin + quinine']}
const cdcRows=reports.map(r=>[r.id,[r.name],r.findings,[['Confirmation',r.test],...r.labs.map(a=>[a[0],a.slice(1).join(' · ')])],rxHistory[r.id]||[],r.outcome])
const series=[cdcRows,hospitalData,trialData,liverData,hepatitisData,diabetesData]
const evidenceLabels=['Diagnosis','Presentation','Labs','Medication','Outcome']
const pop5=Array.from({length:32},(_,i)=>i.toString(2).replaceAll('0','').length)
function fieldMask(r){let m=0;for(let i=1;i<=5;i++)if(r[i].length)m|=1<<(i-1);return m}
// PvsNP greedy cover followed by an exact dynamic program over the 32 field masks.
function minimumFields(reps){
 const all=[...reps.keys()].reduce((a,b)=>a|b,0),greedy=[]
 let have=0,dp=new Map([[0,[]]])
 while(have!==all){
  let pick=0
  for(const mask of reps.keys())if(pop5[mask&~have]>pop5[pick&~have])pick=mask
  greedy.push(reps.get(pick));have|=pick
 }
 for(const [mask,id] of reps)for(const [prev,ids] of [...dp]){
  const m=prev|mask
  if(!dp.has(m)||dp.get(m).length>ids.length+1)dp.set(m,ids.concat(id))
 }
 return {all,greedy,exact:dp.get(all)}
}
let cohortMatches=[],cohortPage=0,cohortSelected=0
function cohorts(){
 $('article').innerHTML=`<div id=evidence><div class=row><div><div class=eyebrow>RESEARCH LIBRARY &nbsp; / &nbsp; 1.3</div><h1>Cases & outcomes</h1></div><button onclick="go(21)">CDC reports & trends →</button></div>
 <div class=evmetrics id=summary13></div>
 <div class=row style="justify-content:start"><select id=series13 aria-label="Source">${opts(['All sources',...sourceGroups.map(x=>x[0])])}</select><select id=type13 aria-label="Coverage">${opts(['Any coverage','All five fields','Lab evidence in CDC reports','Documented administration','Reported lab result','Medication field','CDC evidence + named drug'])}</select><input id=search13 placeholder="Drug, test, code or outcome" aria-label="Search records"><button class=primary id=apply13>Search</button><button onclick="cohorts()">Reset</button></div>
 <p>Counts include repeat encounters. Study membership and diagnosis codes are separate from laboratory confirmation. Missing fields remain blank in the coverage calculation.</p>
 <div class=evsplit><section><div class=eyebrow id=range13></div><div id=evlist></div><div class=row><button id=back13>←</button><button id=more13>→</button></div></section><div id=evdetail></div></div>
 <section id=math13></section><p>Inspect source credits and data licenses in Privacy & terms. Historical cases are separate from local clinical records.</p></div>`
 for(const k of ['series13','type13'])$('#'+k).onchange=runCohort
 $('#apply13').onclick=runCohort;$('#search13').onkeydown=e=>{if(e.key==='Enter')runCohort()}
 $('#back13').onclick=()=>listCohort(cohortPage-1);$('#more13').onclick=()=>listCohort(cohortPage+1)
 runCohort()
}
function runCohort(){
 const src=$('#series13').selectedIndex-1,filter=$('#type13').selectedIndex,q=$('#search13').value.trim().toLowerCase(),reps=new Map(),counts=[0,0,0,0,0]
 cohortMatches=[];let n=0
 series.forEach((rows,g)=>{
  if(src!==-1&&g!==src)return
  for(const r of rows){
   const m=fieldMask(r)
   if(filter===6&&(g!==0||!r[4].length)||filter===1&&m!==31||filter===2&&g!==0||filter===3&&(g!==1||!r[4].some(x=>x.startsWith('Given ·')))||filter===4&&!(m&4)||filter===5&&!(m&8))continue
   if(q&&!r.join(' ').toLowerCase().includes(q)&&!sourceGroups[g][0].toLowerCase().includes(q))continue
   cohortMatches.push([g,r])
   if(!reps.has(m))reps.set(m,r[0])
   if(m===31)n++
   for(let j=0;j<5;j++)if(m&1<<j)counts[j]++
  }
 })
 const len=cohortMatches.length,{all,greedy,exact}=minimumFields(reps)
 $('#summary13').innerHTML=[[len,'Records'],[counts[2],'With labs'],[counts[3],'With medication field'],[n,'All five fields']].map(([v,t])=>`<div><strong>${fmt(v)}</strong><br>${t}</div>`).join('')
 $('#math13').innerHTML=`<h2>PvsNP · Coverage of filtered records</h2><div class=evmath><div>Greedy cover<b>${greedy.join(' + ')||'—'}</b></div><div>Exact minimum<b>${exact.join(' + ')||'—'}</b></div><div>Available fields<b>${pop5[all]} / 5</b></div></div>
 ${evidenceLabels.map((k,i)=>`<div style="display:grid;grid-template-columns:105px auto 105px;align-items:center;gap:16px;margin:8px 0">${k}<div style="background:#e6eff3;border-radius:5px"><div style="background:#088574;height:9px;border-radius:5px;width:${100*counts[i]/(len||1)}%"></div></div><b>${fmt(counts[i])}</b></div>`).join('')}
 <p>Adapted from minimum_cover.py. Each record supplies up to five fields. Greedy search adds the most missing fields first. Dynamic programming checks the smallest set covering all available fields with 32 possible states. A populated field may represent a code, an assignment or censoring. This checks availability only.</p>`
 listCohort(0)
}
function listCohort(p){
 cohortPage=p;const start=p*6,rows=cohortMatches.slice(start,start+6)
 $('#range13').textContent=rows.length?(start+1)+' – '+(start+rows.length)+' OF '+fmt(cohortMatches.length):'NO MATCHES'
 $('#evlist').innerHTML=rows.map(([g,r],i)=>`<button onclick="showCohort(${start+i})"><b>${esc(g===0?r[1][0]:sourceGroups[g][0])}</b><small>${r[0]} · ${pop5[fieldMask(r)]}/5 fields</small></button>`).join('')
 $('#back13').disabled=!p;$('#more13').disabled=start+6>=cohortMatches.length
 showCohort(start)
}
function showCohort(i){
 cohortSelected=i;const el=$('#evdetail')
 if(!cohortMatches[i]){el.innerHTML='<section>No matching records. Change a filter or search term.</section>';return}
 const [g,r]=cohortMatches[i],meta=sourceGroups[g]
 $('#evlist').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i%6))
 const block=(title,items)=>`<div style="margin:10px 0"><b>${title}</b><div style="max-height:120px;overflow:auto">${esc(items.join(' • ')||'Not recorded in this extract')}</div></div>`
 el.innerHTML=`<section><div class=row><span class=eyebrow>${r[0]} &nbsp; / &nbsp; ${meta[0]}</span><span class=tag>${meta[1]}</span></div>
 ${block('Diagnosis or study group',r[1])}${block('Presentation or symptom status',r[2])}
 <div class=evtrend><b>Laboratory evidence · ${r[3].length}</b> ${g===1&&r[3].length?'<input id=labfind placeholder="Filter tests" aria-label="Filter tests" oninput="drawTests()">':''}<article id=labtable style="max-height:210px;overflow:auto;padding:0"></article></div>
 ${block('Medication history or assignment',r[4])}<small style="text-transform:none;letter-spacing:0">${meta[2]}</small>
 <div class=evend><div class=eyebrow>REPORTED ENDPOINT</div><b>${esc(r[5]||'Unavailable')}</b></div>
 <p>${meta[3]}</p><p class=evsrc>${g===0?reportLinks[reports[iFor(r)].source]:meta[4]}</p></section>`
 drawTests()
}
function iFor(r){return cdcRows.indexOf(r)}
function drawTests(){
 const [g,r]=cohortMatches[cohortSelected],q=$('#labfind')?.value.toLowerCase()||''
 const names={cd40:'CD4 baseline',cd420:'CD4 week 20',cd496:'CD4 week 96',cd80:'CD8 baseline',cd820:'CD8 week 20',A1Cresult:'A1C category',max_glu_serum:'Max glucose category'}
 const units={Bilirubin:'mg/dL',Cholesterol:'mg/dL',Albumin:'g/dL',Copper:'µg/day',Alk_Phos:'U/L',Prothrombin:'s'}
 $('#labtable').innerHTML=r[3].filter(a=>a[0].toLowerCase().includes(q)).map(([k,v,t])=>`<div class="row line"><span>${esc(names[k]||k)}${g===1?' · '+t+' h':''}</span><b>${esc(v)} ${g===3?units[k]||'':''}</b></div>`).join('')||'<p>No results to show.</p>'
}
