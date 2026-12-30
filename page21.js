function page21(){
 const host=document.querySelector('article')
 host.innerHTML=`<div id=audit18 class=study19><div class=bar18><h1>Assessment & medication audit</h1><button class=primary id=rerun21>Run audit</button></div><div id=out21></div></div>`
 const q=s=>host.querySelector(s),fmt=n=>n.toLocaleString('en-US'),pct=(a,b)=>(100*a/b).toFixed(1)+'%'
 const stat=(v,l,t)=>`<div><strong>${v}</strong>${l}<small>${t}</small></div>`
 function render(){
 const m=audit21(),prior=auditRx20(),r=replay21(),scores=compare21()
 const flagged=[0,1].map(k=>ext20.icu.reduce((s,c)=>{
 const x=evidence20(c.p[k],k)
 return [s[0]+x.signals.length,s[1]+x.exact.length,s[2]+x.greedy.length]
 },[0,0,0]))
 const bars=[['Previous pair list',prior.recognized],['Normalized · in pair list',m.listed],['All ingredient matches',m.recognized]]
 q('#out21').innerHTML=`<div class=intro18>eICU Demo · same 11,231 named orders &nbsp; / &nbsp; NLM RxTerms · December 2026 &nbsp; / &nbsp; 12 published case replays</div>
 <div class=stats18>${stat(fmt(m.recognized),'Ingredient matches',pct(m.recognized,m.total)+' of all named orders')}${stat(fmt(m.listed),'In interaction list',pairs15.length+' supported pairs')}${stat(m.people+' / '+prior.named,'Patients with a match',m.overlaps+' possible order overlaps')}${stat('12 / 12','Body systems exercised','One selected report each')}</div>
 <section><div class=bar18><h2>Medication recognition</h2><span class=tag>${fmt(m.total-m.recognized)} unresolved orders</span></div>
 ${bars.map(([label,v])=>`<div style="display:grid;grid-template-columns: minmax(160px,23%) 1fr 125px;gap:14px;align-items:center;margin:10px 0"><b>${label}</b><div style="background:#e4eff0;border-radius:4px"><div style="height:11px;background:#087f76;width:${pct(v,m.total)};border-radius:4px"></div></div><b>${fmt(v)} · ${pct(v,m.total)}</b></div>`).join('')}
 <p>Ingredient matches include ${fmt(m.recognized-m.listed)} orders outside the interaction list. Name matching does not confirm dose, exposure or safety.</p>
 <details id=lookup21><summary>Inspect order names and mappings</summary><input type=search placeholder="Find an order or ingredient" style="width:100%;margin:10px 0" id=find21><div id=match21></div></details></section>
 <section><div class=bar18><h2>Would a stricter rule lose coded cases?</h2><span class=tag style="background:#fff1da;color:#8b490d">Simulation only · disabled</span></div>
 <p>Compare any signal with two abnormal readings or a qualifying creatinine rise. Hospital codes may be incomplete.</p>
 <table><thead><tr><th>eICU · first 24 h</th><th>Code matches</th><th>Unmatched flags</th><th>Matches lost</th><th>Missed codes</th></tr></thead><tbody>
 ${scores.map(([a,b],i)=>`<tr><td><b>${i?'Low sodium':'Kidney function'}</b></td><td>${a.tp} → ${b.tp}</td><td>${a.fp} → ${b.fp}</td><td class=warn18>${a.tp-b.tp}</td><td>${a.fn} → ${b.fn}</td></tr>`).join('')}</tbody></table>
 <p>Single lab signals remain visible as findings. No automatic dismissal. All urgent warnings remain active.</p>
 <details><summary>PvsNP · minimum cover of flagged time points</summary>${flagged.map(([n,a,b],i)=>'<p>'+(i?'Sodium':'Kidney')+' · '+n+' signal instances · '+a+' exact groups · '+b+' greedy groups</p>').join('')}<p>Grouped per person and analyte. Each group covers one or more timestamps. Grouping does not establish correctness.</p></details></section>
 <section><div class=bar18><h2>Published cases by body system</h2><select id=filter21 aria-label="Case result"><option>All cases</option><option>Related pattern</option><option>Missed</option><option>Mimic</option></select></div>
 <p>${r.filter(c=>c.result==='Related pattern').length} related patterns · ${r.filter(c=>c.result==='Missed').length} missed · ${r.filter(c=>c.result==='Mimic').length} mimics. Selected symptom excerpts only. No population accuracy estimate.</p>
 <div id=rows21></div></section>
 <section><details><summary>Sources and interpretation</summary><p>eICU-CRD Demo 2.0.1 · PhysioNet · ODbL. Retrospective replay of the same orders used in development. RxTerms and RxTermsIngredients 202612 · US National Library of Medicine. Exact single-ingredient mappings plus limited aliases and presentation formats. No approximate matches. Review all unresolved formulations, combination products and administration records.</p><p>PMC references below each case identify the source. Presenting symptoms were manually mapped without entering the published diagnosis. The reports were selected with knowledge of their diagnoses. A mimic is a case where a related presentation led to a different final explanation.</p></details></section>`
 const show=()=>{const f=q('#filter21')
 q('#rows21').innerHTML=r.filter(c=>!f.selectedIndex||c.result===f.value).map(c=>`<details style="border-top:1px solid #dce7ea"><summary style="display:grid;grid-template-columns:1.05fr 1.45fr 1.1fr .72fr;gap:8px;padding:6px 0;cursor:pointer;font-size:13px"><b>▸ ${esc(c.system)}</b><span>${esc(c.dx)}</span><span style="font-weight:400">${esc(c.names.join(', ')||'No pattern')}</span><span style="color:${c.result==='Related pattern'?'#007266':'#9e5016'}">${c.result}</span></summary><p>Entered · ${esc(c.signs.split('|').join(', '))}</p><p>Exact cover · ${esc(c.exact.join(', ')||'none')} · ${c.urgent} urgent prompts</p><p>https://pmc.ncbi.nlm.nih.gov/articles/PMC${c.pmc}/</p></details>`).join('')}
 q('#filter21').onchange=show;show()
 const counts=order21[0].map(()=>0)
 for(const person of order21[1])for(const [n] of person)counts[n]++
 const search=()=>{const text=q('#find21').value.trim().toLowerCase()
 const rows=order21[0].map((name,i)=>[name,m.matches[i]||'unresolved',counts[i]]).filter(([n,k])=>(n+' '+k).includes(text)).sort((a,b)=>b[2]-a[2])
 q('#match21').innerHTML='<div style="max-height:300px;overflow:auto"><table><thead><tr><th>Order text</th><th>Ingredient</th><th>In pair list</th><th>Orders</th></tr></thead><tbody>'+rows.map(([n,k,v])=>'<tr><td>'+esc(n)+'</td><td>'+esc(k)+'</td><td>'+(drugNames15.includes(k)?'Yes':'No')+'</td><td>'+v+'</td></tr>').join('')+'</tbody></table></div>'}
 q('#find21').oninput=search;q('#lookup21').ontoggle=()=>{if(q('#lookup21').open)search()}
 }
 q('#rerun21').onclick=render;render()
}
