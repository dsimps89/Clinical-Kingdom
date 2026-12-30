function audit19(){
 const host=document.querySelector('article')
 host.innerHTML=`<div id="audit18" class="study19"><div class="bar18"><h1>Missed case review</h1><select id="pop19" aria-label="Cohort"><option value="1">New patients</option><option value="0">Original patients</option></select><select id="limit19" aria-label="Time limit"><option value="24">24 h · primary</option><option value="72">72 h · exploratory</option></select><button class="primary" id="run19">Run comparison</button></div><div id="summary19"></div></div>`
 const q=s=>host.querySelector(s)
 const pct=(x,n)=>n?(100*x/n).toFixed(1)+'%':'—'
 function interval(x,n){
 if(!n)return '—'
 const z=1.96,p=x/n,d=1+z*z/n,m=(p+z*z/(2*n))/d,w=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d
 return pct(Math.max(0,m-w),1)+' – '+pct(Math.min(1,m+w),1)
 }
 function run(){
 const fresh=+q('#pop19').value,limit=+q('#limit19').value,cases=sample19[fresh],groups=compare19(cases,limit),d=cases.filter(x=>x.death).length
 const flat=groups.flatMap(g=>g.rows),diff=flat.filter(x=>x.greedy!==x.after).length
 const stat=(v,l,t)=>`<div><strong>${v}</strong>${l}<small>${t}</small></div>`
 q('#summary19').innerHTML=`<div class="intro18">MIMIC-IV Demo 2.2 &nbsp; / &nbsp; One admission per person &nbsp; / &nbsp; ${fresh?'No patient overlap with prior benchmark':'Development group'} · same hospital</div>
 <div class="stats18">${stat(cases.length,'Patients tested','Codes hidden during replay')}${stat(cases.length-d,'Discharged alive',d+' in-hospital deaths')}${stat(cases.filter(c=>c.orders.length).length,'With medication orders',cases.filter(c=>c.rx.length).length+' with administration data')}${stat(diff,'Flag differences','PvsNP exact vs greedy')}</div>
 <section><h2>Which hospital codes did the review flags catch?</h2>
 <p>First inpatient result vs emergency and repeat results through hour ${limit}. Each comparison uses the same patients.</p>
 <table><thead><tr><th>Review</th><th>Tested</th><th>Codes caught</th><th>Sensitivity</th><th>Missed</th><th>Flag only</th><th>Specificity</th><th>Agreement</th></tr></thead><tbody>
 ${groups.map(g=>['before','after'].map((k,i)=>{
 const {tp,fn,fp,tn}=g[k],n=g.rows.length
 return `<tr class="${i?'after19':''}"><td><b>${g.name}</b><small>${i?'Expanded window':'First result'}</small></td><td>${n}</td><td>${tp} / ${tp+fn}</td><td><b>${pct(tp,tp+fn)}</b><div class="meter18"><span style="width:${pct(tp,tp+fn)}"></span></div></td><td>${fn}</td><td>${fp}</td><td>${pct(tn,tn+fp)}</td><td>${pct(tp+tn,n)}</td></tr>`
 }).join('')).join('')}</tbody></table>
 <p>Flag only means no matching code. A code can reflect a later event. These figures measure code agreement, not confirmed diagnosis.</p>
 <details><summary>Uncertainty · 95% Wilson intervals for sensitivity</summary>${groups.map(g=>'<p>'+g.name+' · '+['before','after'].map(k=>interval(g[k].tp,g[k].tp+g[k].fn)).join(' → ')+'</p>').join('')}</details></section>
 <section><div class="bar18"><h2>Evidence timeline</h2><select id="g19" aria-label="Review"><option>Kidney function</option><option>Low sodium</option></select><select id="f19" aria-label="Result"><option>Original misses</option><option>Still missed</option><option>New flag only</option><option>All tested</option></select><select id="case19" aria-label="Case"></select></div><div id="trace19"></div></section>
 <section><h2>Research limits</h2><p>Small retrospective sample. No external validation. Medication orders cannot establish exposure. Outcomes are descriptive. This screen cannot guide treatment or exclude illness.</p>
 <details><summary>Rules, exclusions and provenance</summary><p>Johnson et al. MIMIC-IV Demo 2.2 · PhysioNet, ODbL. Prior cohort required a recorded administration within 24 hours. New group excludes every patient in that benchmark and drops this requirement. One first qualifying admission with coded diagnosis, known survival and eligible lab. Each row requires that test within 24 hours. No recalibration.</p>
 <p>Any-position ICD-9 584/585 or ICD-10 N17/N18 and ICD-9 276.1 or ICD-10 E87.1. Original uses first stored eligible inpatient result by 24 hours. Expanded review uses above-range blood creatinine, below-range blood sodium, or a creatinine increase of at least 0.3 mg/dL within 48 hours or 1.5× within 7 days, restricted to the displayed window and same item ID. Numeric results with units and both reference limits required.</p>
 <p>Emergency samples within 24 hours before admission linked by unique emergency registration interval and patient, including unassigned labs, stored by hour 24. Inpatient results collected and stored before discharge and cutoff. Time linkage may be imperfect. No medication input to these two lab rules. Exact cover groups positive findings by review. No prediction of outcomes or assessment of treatment safety.</p>
 <p>Interactive dated assessment uses a separate seven-calendar-date summary with conservative time bounds. The benchmark evaluates timestamped replay only. Source for rise criteria · KDOQI commentary on KDIGO AKI, 2013.</p></details></section>`
 function list(){
 const g=groups[q('#g19').selectedIndex],f=q('#f19').selectedIndex,sel=q('#case19')
 const rows=g.rows.filter(x=>[x.ref&&!x.before,x.ref&&!x.after,!x.ref&&x.after&&!x.before,true][f])
 sel.innerHTML=rows.length?rows.map((x,j)=>'<option>Case '+(x.i+1)+' · '+(j+1)+' of '+rows.length+'</option>').join(''):'<option>None</option>'
 sel.onchange=()=>{
 const x=rows[sel.selectedIndex],target=q('#trace19')
 if(!x){target.textContent='No matching cases.';return}
 const first=x.readings.filter(r=>r[6]>=0).sort((a,b)=>a[1]-b[1])[0]
 target.innerHTML=`<div class="split18"><div><b>${esc(g.lab)} · ${x.before?'flag':'no flag'} → ${x.after?'flag':'no flag'}</b><div>${esc([...new Set(x.evidence.map(e=>e.type))].join(' · ')||'No qualifying signal in these results')}</div></div><div><b>${esc(x.codes.join(', ')||'No matching code')}</b> · ${x.c.death?'In-hospital death':'Discharged alive'}<div>Code and outcome withheld during assessment</div></div></div>
 <div class="series19">${x.readings.map(r=>`<div class="${x.evidence.some(e=>e.x===r)?'signal19':''}"><small>${r[6]<0?'ED':'Ward'} · ${r[6].toFixed(1)} h</small><b>${esc(r[2]+' '+r[5])}</b><small>${esc(r[3]+'–'+r[4])}</small>${r===first?'First result':x.evidence.some(e=>e.x===r)?'Review':''}</div>`).join('')}</div>
 <p>Collection time relative to admission · each card shows the source reference interval.</p>
 <details><summary>Medication orders · first day (${x.c.orders.length})</summary>${esc(x.c.orders.join(' · '))}</details><details><summary>Administration records · first day (${x.c.rx.length})</summary>${esc(x.c.rx.join(' · ')||'None available. Exposure unknown.')}</details>`
 };sel.onchange()
 }
 q('#g19').onchange=q('#f19').onchange=list;list()
 }
 q('#run19').onclick=q('#pop19').onchange=q('#limit19').onchange=run;run()
}
