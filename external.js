function external20(){
 const host=document.querySelector('article')
 host.innerHTML=`<div id=audit18 class=study19><div class=bar18><h1>External case review</h1><select id=study20 aria-label="Review group"><option>eICU · Kidney</option><option>eICU · Sodium</option><option>Apollo · Kidney</option></select><button class=primary id=run20>Run comparison</button></div><div id=board20></div></div>`
 const q=s=>host.querySelector(s)
 const pct=(a,n)=>n?(100*a/n).toFixed(1)+'%':'—'
 const stat=(v,l,t)=>`<div><strong>${v}</strong>${l}<small>${t}</small></div>`
 const groups=['eICU · Kidney','eICU · Sodium','Apollo · CKD']
 function run(){
 const {icu,india,scores}=evaluate20(ext20),rx=auditRx20(),dead=ext20.icu.filter(c=>c.death).length
 q('#board20').innerHTML=`<div class=intro18>Independent data sources &nbsp; / &nbsp; Fixed rules · labels withheld during replay &nbsp; / &nbsp; Research use only</div>
 <div class=stats18>${stat(icu.length.toLocaleString('en-US'),'eICU patients','One adult ICU stay per person')}${stat(icu.length-dead,'Discharged alive',dead+' in-hospital deaths')}${stat(india.length,'Apollo records','Adult complete pairs of 400')}${stat(scores.reduce((n,x)=>n+x[1].diff,0),'Cover size differences','PvsNP exact vs greedy')}</div>
 <section><h2>What changed when we added evidence?</h2>
 <p>eICU uses repeated results through hour 24. Apollo adds albumin grade. Each row compares the same records before and after.</p>
 <table><thead><tr><th>Review</th><th>Tested</th><th>Caught</th><th>Sensitivity</th><th>Missed</th><th>Flag only</th><th>Specificity</th><th>Flags matched</th></tr></thead><tbody>
 ${scores.map(([a,b],i)=>`<tr><td><b>${groups[i]}</b><small>${i===2?'CKD label':'ICU codes'}</small></td><td>${b.n}</td><td>${a.tp} → ${b.tp} / ${b.tp+b.fn}</td><td><b>${pct(a.tp,a.tp+a.fn)} → ${pct(b.tp,b.tp+b.fn)}</b><div class=meter18><span style="width:${pct(b.tp,b.tp+b.fn)}"></span></div></td><td>${a.fn} → ${b.fn}</td><td class="${b.fp>a.fp?'warn18':''}">${a.fp} → ${b.fp}</td><td>${pct(a.tn,a.tn+a.fp)} → ${pct(b.tn,b.tn+b.fp)}</td><td>${pct(b.tp,b.tp+b.fp)}</td></tr>`).join('')}</tbody></table>
 <p>Flag only = no matching code or label. Codes are incomplete. Apollo has no follow-up outcomes. These samples cannot establish diagnostic accuracy for clinical use.</p></section>
 <section><div class=bar18><h2>Missed cases</h2><select id=which20 aria-label="Review outcome"><option>Recovered</option><option>Still missed</option><option>New flag only</option></select><select id=case20 aria-label="Case"></select></div><div id=explain20></div></section>
 <section><div class=bar18><h2>Medication safety · ${pairs15.length} listed pairs</h2><span class=tag>${pairs15.length-original20} added</span></div>
 <p>Exploratory eICU order review · ${rx.matched} of ${rx.named} patients with eligible named orders had a recognized medicine. ${rx.flagged} had potential order overlaps. Exposure and harm are unknown.</p>
 <details id=ordersDetails><summary>Review flagged orders and coverage gaps</summary>
 <p>${rx.recognized} of ${rx.total.toLocaleString('en-US')} named orders recognized. Frozen single-word screen matched ${ext20.icu.filter(c=>c.med.some(n=>drugNames15.includes(n))).length} patients. Separate follow-up includes selected strengths, multiword ingredients and three brands. No cancellation, order placed by hour 24, scheduled interval overlaps ICU day one. Missing stop times extend to the cutoff.</p>
 ${rx.rows.map((x,i)=>x.pairs.map(p=>'<div class=review20><b>Stay '+(i+1)+' · '+esc(p.a+' + '+p.b)+'</b> · '+esc(p.desc)+'<small>'+esc(refs15[p.src])+'</small></div>').join('')).join('')}
 <p>Check actual administration, route, indication, dose and timing with a pharmacist. Unmatched names and combinations remain unassessed.</p></details></section>
 <section><details><summary>Methods, exclusions and provenance</summary>
 <p>Pollard et al. eICU Collaborative Research Database Demo v2.0.1 · PhysioNet · ODbL. Lowest eligible unit stay ID per adult with known hospital survival, a coded diagnosis and a target lab. ICU minutes 0–1440, limited by discharge, both result and revision within window. Excludes conflicting simultaneous values. Any ICD-9 584/585 or ICD-10 N17/N18, and 276.1/E87.1. Diagnosis timing may differ. Survival is descriptive only.</p>
 <p>UCI Chronic Kidney Disease · Apollo Hospitals, Karaikudi · CC BY 4.0. Excludes malformed rows, missing fields and children. The recorded albumin field is treated as an ordinal grade. Label construction may share evidence with the screen. No medication data used for prediction.</p>
 <p>Fixed research cutoffs from general reference ranges, not site-specific: creatinine above 1.3 mg/dL or rise of 0.3 mg/dL within 48 h or 1.5× baseline within 7 days subject to the 24 h cutoff. Sodium below 135 mmol/L. Apollo compares creatinine alone with either creatinine or albumin grade above zero. Cover selects signal types spanning flagged time points. It does not predict diagnoses. This replay does not validate the full interactive assessment.</p></details></section>`
 function list(){
 const k=q('#study20').selectedIndex,filter=q('#which20').selectedIndex,sel=q('#case20')
 const rows=(k===2?india:icu).map((p,i)=>({i,pair:k===2?p:p.pred[k],ref:k===2?ext20.india[i][2]:ext20.icu[i].y[k]})).filter(x=>x.pair&&!x.pair[0].flag&&[x.ref&&x.pair[1].flag,x.ref&&!x.pair[1].flag,!x.ref&&x.pair[1].flag][filter])
 sel.innerHTML=rows.length?rows.map((x,j)=>'<option>Record '+(x.i+1)+' · '+(j+1)+' of '+rows.length+'</option>').join(''):'<option>None</option>'
 sel.onchange=()=>{
 const x=rows[sel.selectedIndex],target=q('#explain20')
 if(!x){target.textContent='No records in this group.';return}
 const i=x.i,b=x.pair[1],c=ext20.icu[i]
 const readings=k===2?['Creatinine '+ext20.india[i][0]+' mg/dL','Albumin grade '+ext20.india[i][1]]:c.p[k].map(([t,v])=>(t/60).toFixed(1)+' h · '+v+(k?' mmol/L':' mg/dL'))
 target.innerHTML=`<div class=split18><div><b>${groups[k]} · ${x.ref?'reference positive':'code absent'}</b><div>${readings.join(' &nbsp; / &nbsp; ')}</div></div><div><b>First screen unflagged → ${b.flag?'review':'still unflagged'}</b><div>${unique(b.signals.map(x=>x[1])).join(', ')||'No qualifying lab signal'} · ${k===2?'outcome unavailable':c.death?'in-hospital death':'discharged alive'}</div></div></div>`
 };sel.onchange()
 }
 q('#study20').onchange=q('#which20').onchange=list;list()
 }
 q('#run20').onclick=run;run()
}
