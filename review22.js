function comparePanel22(x){
 const codes=rank22(x)
 if(!codes.length)return '<p>No comparison meets the minimum frequency. No condition can be excluded.</p>'
 const {rows,cover}=separate22(x,codes)
 return `<div class=matrix22><table><thead><tr><th>Earlier visits · primary ICD-10-CM group</th>${x.map(s=>'<th>'+esc(ed22.sym[s])+'</th>').join('')}</tr></thead><tbody>
 ${codes.map(k=>'<tr><td><b>'+k+'</b> · '+esc(ed22.labels[k][1])+'</td>'+x.map(s=>{const n=ed22.train[s]?.[k]||0;return '<td>'+(n<3?'Sparse':(100*n/ed22.counts[k]).toFixed(1)+'%')+'</td>'}).join('')+'</tr>').join('')}</tbody></table></div>
 <p>Cells show how often each symptom was recorded within that code group. They are not disease probabilities.</p>
 <div class=ex22><b>PvsNP · distinguishing symptoms</b> &nbsp; ${codes.length<2?'Too few candidates':esc(cover.exact.map(i=>rows[i].name).join(', ')||'No supported distinction')}<br>
 ${cover.missing.length?'Unresolved pairs · '+esc(cover.missing.join(' · ')):'No unresolved pairs among the compared codes.'}
 <br>Exact cover · ${cover.exact.length} &nbsp; / &nbsp; Greedy · ${cover.greedy.length} &nbsp; / &nbsp; ${cover.possible.length} of ${cover.possible.length+cover.missing.length} pairs separated by the frequency rule</div>`
}
function assessment22(z){
 const map={'Fever':10100,'Fatigue':10150,'Weakness':10200,'Chest pain':10501,'Headache':12100,'Dizziness':12250,'Palpitations':12600,'Shortness of breath':14150,'Wheezing':14250,'Cough':14400,'Sore throat':14552,'Nausea':15250,'Vomiting':15300,'Abdominal pain':15451,'Lower abdominal pain':15452,'Upper abdominal pain':15453,'Diarrhea':15950,'Painful urination':16500,'Vaginal bleeding':17550,'Weight loss':10450,'Weight gain':10400}
 const x=Object.entries(map).filter(([n])=>z.present22?.includes(n)).map(([,k])=>String(k))
 if(x.length<2||x.length>5)return ''
 return '<section><details><summary>Research comparison · historical emergency visits</summary><p>Uses only the symptoms shown. No age, lab, medication or outcome adjustment. Unvalidated for care.</p>'+comparePanel22(x)+'</details></section>'
}
function scoreCover22(){
 let tested=0,all=0,some=0,none=0,exact=0,greedy=0
 const cache=new Map()
 for(const [x,,n] of ed22.hold){
 if(x.length<2)continue
 const id=x.join()
 if(!cache.has(id)){
 const k=rank22(x)
 cache.set(id,k.length===3?separate22(x,k).cover:null)
 }
 const c=cache.get(id)
 if(!c)continue
 tested+=n;exact+=n*c.exact.length;greedy+=n*c.greedy.length
 if(!c.missing.length)all+=n;else if(c.possible.length)some+=n;else none+=n
 }
 return {tested,all,some,none,exact,greedy}
}
function page22(){
 const host=document.querySelector('article')
 host.innerHTML=`<div id=audit18><div class=bar18><h1>Symptom comparison</h1><button id=btn22 class=primary>Run benchmark</button></div><div id=result22></div></div>`
 const q=s=>host.querySelector(s),fmt=n=>n.toLocaleString('en-US'),pct=(a,b)=>(100*a/b).toFixed(1)+'%'
 const stat=(v,l,t)=>`<div><strong>${v}</strong>${l}<small>${t}</small></div>`
 function run(){
 const rows=score22(),c=scoreCover22(),sum=k=>rows.reduce((a,r)=>a+r[k],0),n=sum('n')
 q('#result22').innerHTML=`<div class=intro18>CDC emergency visits &nbsp; / &nbsp; 2016–17 reference · 11,119 visits &nbsp; / &nbsp; 2018–22 test · unweighted records</div>
 <div class=stats18>${stat(fmt(n),'Test visits','12 body systems')}${stat(pct(sum('top'),n),'First code matched',fmt(sum('top'))+' visits')}${stat(pct(sum('three'),n),'Match in first three',pct(sum('base'),n)+' with first symptom only')}${stat(pairs15.length,'Medication pairs',pairs15.length-start22+' new rules')}</div>
 <section><div class=bar18><h2>Similar presentations</h2><select id=example22 aria-label="Symptom example"><option>Cough, fever, wheezing</option><option>Abdominal pain, vomiting</option><option>Chest pain, breathlessness</option><option>Custom symptoms</option></select></div>
 <div id=pick22 style="display:flex;gap:6px;flex-wrap:wrap;margin:12px 0"></div><div id=compare22></div></section>
 <section><h2>Recorded primary code in the first three</h2><p>Three-character code groups · ${fmt(sum('multi'))} visits had multiple mapped symptoms. ${sum('none')} visits with no candidate count as misses.</p>
 <table><thead><tr><th>Body system</th><th>Visits</th><th>First symptom</th><th>All symptoms</th><th>Matched</th><th>Missed</th></tr></thead><tbody>
 ${rows.map((r,i)=>`<tr><td><b>${i===3?'Renal / urinary':esc(r.name)}</b></td><td>${fmt(r.n)}</td><td>${pct(r.base,r.n)}</td><td>${pct(r.three,r.n)}<div class=meter18><span style="width:${pct(r.three,r.n)}"></span></div></td><td>${fmt(r.three)}</td><td>${fmt(r.n-r.three)}</td></tr>`).join('')}</tbody></table>
 <p>Agreement with an ED code is not clinical confirmation. This symptom-only comparison does not evaluate the full assessment engine.</p>
 <details id=details22><summary>PvsNP comparison and test design</summary><p>For ${fmt(c.tested)} visits with multiple mapped symptoms and three candidates, ${fmt(c.all)} separated all pairs, ${fmt(c.some)} separated some and ${fmt(c.none)} separated none. Exact cover selected ${fmt(c.exact)} symptom instances vs ${fmt(c.greedy)} for greedy. This is an explanation step after ranking.</p>
 <p>Each pair requires at least 20 reference visits per code, three with the symptom per code and a twofold frequency difference. This exploratory rule has no validated diagnostic threshold. An unresolved pair stays visible.</p>
 <p>CDC / NCHS NHAMCS ED public-use files · 2016–2022. A visit needs one allowlisted symptom from up to five reasons and a non-provisional first diagnosis in scope. Symptoms are deduplicated. Code grouping uses FY2022 ICD-10-CM categories G, I, J, N00–39, K, E, D50–89, M, A/B, L, N40–99 plus O, and H. Infections coded under an organ system remain there. Repeat people cannot be excluded.</p>
 <p>Ranking sums historical shares of each code among visits with each symptom, with at least 20 observations per symptom and three per association. Ties use code order. The reference years are separate from test years. No weighting, demographic adjustment or national inference. Free-text and disease-module reasons are excluded.</p></details></section>
 <section><div class=bar18><h2>Medication interaction review</h2><select id=drug22 aria-label="Interaction group"><option>Paxlovid</option><option>Dofetilide</option></select></div><p>US DailyMed labeling · confirm formulation, indication, organ function, timing and complete medication history. No automatic prescribing.</p><div id=list22></div></section>`
 const choose=q('#example22'),pick=q('#pick22')
 const opts='<option value="">Select symptom</option>'+Object.entries(ed22.sym).sort((a,b)=>a[1].localeCompare(b[1])).map(([k,v])=>'<option value="'+k+'">'+esc(v)+'</option>').join('')
 pick.innerHTML=Array.from({length:3},(_,i)=>'<select aria-label="Symptom '+(i+1)+'">'+opts+'</select>').join('')
 const change=()=>{const x=unique([...pick.children].map(v=>v.value).filter(Boolean));q('#compare22').innerHTML=x.length?comparePanel22(x):'<p>Select presenting symptoms above.</p>'}
 pick.onchange=()=>{choose.selectedIndex=3;change()}
 choose.onchange=()=>{const x=[['14400','10100','14250'],['15451','15300'],['10501','14150'],[]][choose.selectedIndex];[...pick.children].forEach((v,i)=>v.value=x[i]||'');change()}
 choose.onchange()
 const drug=q('#drug22')
 drug.onchange=()=>{const pairs=pairs15.slice(start22).filter(p=>p.a===drug.value.toLowerCase())
 q('#list22').innerHTML=unique(pairs.map(p=>p.desc)).map(t=>'<details><summary>'+esc(pairs.filter(p=>p.desc===t).map(p=>p.b).join(', '))+'</summary><p>'+esc(t)+'</p><small>'+esc(refs15[pairs[0].src])+'</small></details>').join('')}
 drug.onchange()
 }
 q('#btn22').onclick=run;run()
}
