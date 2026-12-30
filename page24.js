function panel24(c,inspect=false){
 if(!c||!inspect&&!c.rows.length&&!c.issues.length&&!c.neg.length)return ''
 const names=c.distinct.exact.map(i=>c.witnesses[i].name)
 return `<section class=fusion23><div class=row><h2>Heart & lung review</h2><span class=tag>${c.rows.length} open</span></div>
 ${c.issues.map(t=>'<div class=warn23>'+esc(t)+'</div>').join('')}
 ${c.shared.length?'<div class=cover23><b>Shared evidence</b> · '+esc(c.shared.join(' · '))+'</div>':''}
 ${c.rows.map(row=>`<div class=pattern23><b>${esc(row.name)} review</b><div>${esc(row.support.join(' · ')||'Shared evidence only. No separate supporting item.')}</div></div>`).join('')||'<p>No pathway opened. This cannot rule out disease.</p>'}
 ${c.neg.length?'<p>Reported absent · '+esc(c.neg.join(', '))+'</p>':''}
 <div class=cover23><b>PvsNP · separate evidence</b><br>${esc(names.join(' / ')||'No separate supporting item')}<div>${c.distinct.possible.length} of ${c.rows.length} reviews have unshared evidence.</div>
 <details><summary>How the cover works</summary>Choose the fewest unshared findings covering the open reviews. Unshared means specific to this list, not specific to a disease. Exact · ${c.distinct.exact.length}. Greedy · ${c.distinct.greedy.length}. Shared findings remain visible.</details></div>
 <p>Research prompts only. Coexisting conditions are possible. These flags do not establish a diagnosis or rule one out.</p></section>`
}
function page24(){
 const host=document.querySelector('article')
 host.innerHTML=`<div id=audit18><div class=bar18><h1>Heart & lung review</h1><button id=again24 class=primary>Replay cases</button></div><div id=results24></div></div>`
 const q=s=>host.querySelector(s)
 const stat=(v,k,t)=>`<div><strong>${v}</strong>${k}<small>${t}</small></div>`
 const flag=f=>['HF','PE'].filter((_,j)=>f[j]).join(' + ')||'—'
 function run(){
 const {papers,ct,hos,ctN,hosN,noHx}=replay24()
 const both=papers.filter(p=>p.ref==='HF + PE'&&p.post.flags[0]&&p.post.flags[1]).length
 q('#results24').innerHTML=`<div class=intro18>Heart failure (HF) and pulmonary embolism (PE) &nbsp; / &nbsp; Version 2.3 vs 2.4 &nbsp; / &nbsp; Research only</div>
 <div class=stats18>${stat(papers.length,'Published cases','With imaging descriptions')}${stat(both+' / 2','Dual cases flagged','After report findings')}${stat(ctN.toLocaleString('en-US'),'ED visits','Chest CT ordered or provided')}${stat(hosN,'Linked admissions','MIMIC-IV Demo · reused')}</div>
 <section><h2>Hospital records without imaging results</h2>
 <p>Each row counts matches against diagnosis codes. A scan order never counts as a positive result. No matching code does not rule out disease.</p>
 <table><thead><tr><th>Source</th><th>Review</th><th>Coded</th><th>2.3 → 2.4 matches</th><th>Missed</th><th>Flag only</th><th>Flagged with code</th></tr></thead><tbody>
 ${[ct,hos].map((group,i)=>group.map(([a,b],j)=>`<tr><td>${i?'MIMIC-IV':'NHAMCS'}</td><td><b>${j?'Pulmonary embolism':'Heart failure'}</b></td><td>${b.tp+b.fn}</td><td>${a.tp} → ${b.tp}</td><td class=warn18>${b.fn}</td><td>${b.fp}</td><td>${b.tp+b.fp?b.tp+' / '+(b.tp+b.fp):'No flags'}</td></tr>`).join('')).join('')}</tbody></table><p style="background:#fff3de;padding:10px;border-radius:8px"><b>Clot history check</b> · Without the history field, NHAMCS PE matches fell from ${ct[1][1].tp} to ${noHx.tp} of ${noHx.tp+noHx.fn} and unmatched flags from ${ct[1][1].fp} to ${noHx.fp}. History may overlap with the recorded diagnosis.</p>
 <details style="margin-top:10px"><summary>What each hospital test used</summary><p>CDC NHAMCS 2018–22 · unweighted adult ED visits with chest CT ordered or provided and at least one nonprovisional coded diagnosis. Up to five symptom codes and recorded clot history only. No CHF checkbox, scan results or laboratory findings used. Any nonprovisional I50 or I26 among five diagnosis positions. The older symptom rules had no mapped HF or PE anchors in these fields. Zero baseline matches reflect that limitation. History coding may overlap with current illness.</p>
 <p>Reused MIMIC-IV and ED Demo v2.2 subset · mapped complaints, selected first-day labs, prior discharge codes and medication history. I50 or 428 and I26 or 415.1. One individual can have multiple admissions. No NT-proBNP available among 17 HF-coded admissions. A prior HF label can recur as a code without an acute exacerbation. No independent validation.</p></details></section>
 <section><h2>Published cases with imaging</h2><p>Selected examples with known outcomes. The scan wording can reveal the diagnosis. Only HF and PE prompts are counted. A dash means neither opened.</p>
 <table><thead><tr><th>Source</th><th>Reported condition</th><th>2.4 before imaging</th><th>2.3 with imaging</th><th>2.4 with imaging</th></tr></thead><tbody>
 ${papers.map(p=>`<tr><td>PMC${p.id}</td><td><b>${p.ref}</b></td><td>${flag(p.pre.flags)}</td><td>${flag(p.post.base)}</td><td class="${flag(p.post.flags)!==p.ref?'warn18':''}">${flag(p.post.flags)}</td></tr>`).join('')}</tbody></table>
 <p>Presenting findings were abstracted manually. Positive CT descriptions were mapped to the pulmonary arterial defect field for both versions. No pixels were analyzed. Some findings occurred later in the same admission.</p></section>
 <section><div class=bar18><h2>Inspect a case</h2><select id=pick24 aria-label="Published case">${papers.map(p=>'<option>PMC'+p.id+'</option>').join('')}</select><select id=stage24 aria-label="Imaging stage"><option>With imaging</option><option>Before imaging</option></select></div><div id=trace24></div></section>`
 function trace(){
 const p=papers[q('#pick24').selectedIndex],pre=q('#stage24').selectedIndex
 q('#trace24').innerHTML='<p>Entered · '+esc(p.s.join(' / '))+'</p>'+panel24(pre?p.pre:p.post,true)+'<p>Reference · '+esc(p.note)+'</p><p>https://pmc.ncbi.nlm.nih.gov/articles/PMC'+p.id+'/</p>'
 }
 q('#pick24').onchange=q('#stage24').onchange=trace;trace()
 }
 q('#again24').onclick=run;run()
}
