function panel23(f,standalone=false){
 if(!f||(!standalone&&!f.channels.some(([,xs])=>xs.length)&&!f.issues.length))return ''
 const count=f.channels.filter(a=>a[1].length).length
 return `<section class="fusion23"><div class=row><h2>Integrated assessment</h2><span class=tag>${count} / 5 inputs</span></div>
 <div class=inputs23>${f.channels.map(([name,values])=>`<div class="${values.length?'yes23':''}"><b>${values.length||'—'}</b>${name}</div>`).join('')}</div>
 <p>Review patterns ordered by evidence types. History and medicines add context only. Unknowns do not exclude illness.</p>
 ${[...f.issues,...f.notes].map(t=>'<div class=warn23>'+esc(t)+'</div>').join('')}
 ${f.rows.map(x=>`<div class=pattern23><div class=row><b>${esc(x.channels===1&&x.l.length?'Isolated laboratory finding':x.name)}</b><span class=tag>${x.channels} / 3 types</span></div>
 ${[['Symptoms',x.s],['Lab signals',x.l],['Imaging',x.image],['History',x.h],['Medicines',x.m],['Absent',x.check]].filter(v=>v[1].length).map(([k,v])=>'<div class=pair23><b>'+k+'</b><span>'+esc(v.join(' · '))+'</span></div>').join('')}
 <details><summary>Review source</summary>${esc(x.name)}<div>${esc(x.src||'See individual system references')}</div></details></div>`).join('')}
 ${f.cover?`<div class=cover23><b>PvsNP · minimum cover</b><br>Exact · ${f.cover.exact.length} groups &nbsp; / &nbsp; Greedy · ${f.cover.greedy.length} &nbsp; / &nbsp; ${f.cover.possible.length} linked items
 <details><summary>How evidence was grouped</summary>Exact selection · ${esc(f.cover.exact.map(i=>f.rows[i].name).join(', ')||'none')}. Each symptom, positive lab or imaging finding, condition and medicine is counted once. Context helps organize review only. All review patterns stay visible. Coverage does not indicate likelihood.</details></div>`:''}
 <details><summary>All recorded inputs and context</summary>${f.channels.map(([a,b])=>'<p><b>'+a+'</b> · '+esc(b.join(' / ')||'No usable entry')+'</p>').join('')}<p>Medication links are prompts for reconciliation. No inference about cause or adherence.</p>${f.notes.some(x=>x.includes('Dulaglutide'))?medSource23:''}</details></section>`
}
function page23(){
 const host=document.querySelector('article')
 host.innerHTML=`<div id=audit18><div class=bar18><h1>Combined evidence</h1><button class=primary id=again23>Replay cases</button></div><div id=dashboard23></div></div>`
 const q=s=>host.querySelector(s)
 const stat=(v,k,t)=>`<div><strong>${v}</strong>${k}<small>${t}</small></div>`
 function run(){
 const {published,hospital,summary}=run23()
 const count=k=>published.filter(p=>p.hits[k]).length
 const total=(j,k)=>summary.reduce((a,p)=>a+p.res[j][k],0)
 q('#dashboard23').innerHTML=`<div class=intro18>Repeat assessment &nbsp; / &nbsp; 5 selected case reports &nbsp; / &nbsp; ${hospital.length} hospital admissions with mapped complaints</div>
 <div class=stats18>${stat(count(0)+' / 5','Symptoms alone','Published pattern present')}${stat(count(1)+' / 5','Before imaging','Labs, history and medicines')}${stat(count(2)+' / 5','With report findings','Selected cases only')}${stat(total(1,'hit')+' / '+(total(1,'hit')+total(1,'miss')),'Hospital code matches','Seven review groups · no imaging')}</div>
 <section><h2>Published cases · did the related pattern appear?</h2>
 <p>Manual abstractions chosen with the outcomes known. Imaging can reveal the answer. Four reports lack complete numeric lab intervals. Their reported lab findings are displayed only. These examples cannot measure accuracy.</p>
 <table><thead><tr><th>Reference pattern</th><th>Symptoms only</th><th>Before imaging</th><th>With imaging</th><th>Source</th></tr></thead><tbody>
 ${published.map(p=>'<tr><td><b>'+esc(p.name)+'</b></td>'+p.hits.map(v=>v?'<td style="color:#006b60;font-weight:650">Matched</td>':'<td class=warn18>Missed</td>').join('')+'<td>PMC'+p.c.id+'</td></tr>').join('')}</tbody></table>
 <p>A match requires the target anywhere on the review list. Other flags and misses are visible below. No image files were interpreted.</p></section>
 <section><div class=bar18><h2>Hospital test · MIMIC-IV Demo</h2><span class=tag>Imaging unavailable</span></div>
 <p>Each row counts admissions with the related hospital code. Flag only means no matching code was recorded.</p>
 <table><thead><tr><th>Review</th><th>Coded</th><th>Symptoms only</th><th>Combined</th><th>Missed</th><th>Flag only</th></tr></thead><tbody>
 ${summary.map(g=>'<tr><td>'+esc(g.name)+'</td><td>'+g.ref+'</td><td>'+g.res[0].hit+'</td><td><b>'+g.res[1].hit+'</b></td><td class="'+(g.res[1].miss?'warn18':'')+'">'+g.res[1].miss+'</td><td>'+g.res[1].other+'</td></tr>').join('')}</tbody></table>
 <p>Across these groups · ${total(1,'miss')} missed code matches and ${total(1,'other')} flags without matching codes. Admissions can contribute to several rows. No outcome prediction.</p>
 <details><summary>Eligibility, missing data and reference codes</summary>
 <p>PhysioNet MIMIC-IV and ED Demo v2.2, ODbL. Previously used records. Of ${hospital23.length} linked admissions with a complaint, codes and a qualifying numeric lab, ${hospital.length} had a mapped symptom. ${hospital.filter(x=>x.c.history.length).length} had a selected prior diagnosis. ${hospital.filter(x=>x.c.med.length).length} had medication reconciliation entries. No radiology reports used. ${hospital.filter(x=>x.c.death).length} in-hospital deaths. These are visits, with possible repeat patients.</p>
 <p>Earliest eligible stored result per analyte within 24 hours of ED entry and before discharge. Prior codes use earlier discharges only. Medication histories are unconfirmed. Current admission codes and outcomes were held out. Overlapping acute and chronic code families, sparse symptoms and absent tests limit interpretation.</p>
 <p>ICD-9 / ICD-10 families in table order · 428 / I50, 480–486 / J12–J18, 415.1 / I26, 591–592 / N13 and N20–23, 577.0 / K85, 584–585 / N17–18, 276.1 / E87.1.</p></details></section>
 <section><div class=bar18><h2>Inspect a report</h2><select id=case23 aria-label="Published case">${published.map(p=>'<option>PMC'+p.c.id+'</option>').join('')}</select><select id=stage23 aria-label="Evidence stage"><option>Symptoms only</option><option>Before imaging</option><option selected>With imaging</option></select></div><div id=trace23></div></section>`
 function trace(){
 const p=published[q('#case23').selectedIndex],stage=q('#stage23').selectedIndex
 q('#trace23').innerHTML='<p>Reference · '+esc(p.name)+' &nbsp; / &nbsp; '+esc(p.c.outcome)+'</p><p>https://pmc.ncbi.nlm.nih.gov/articles/PMC'+p.c.id+'/</p>'+panel23(p.runs[stage],true)
 }
 q('#case23').onchange=q('#stage23').onchange=trace;trace()
 }
 q('#again23').onclick=run;run()
}
