// Input values are normalized to mg/dL. For date-only observations use the maximum possible elapsed hours.
function rise19(a,b,hours){
 return Number.isFinite(a)&&Number.isFinite(b)&&a>0&&b>0&&hours>0&&
 ((hours<=48&&b-a>=.3-1e-10)||(hours<=168&&b>=1.5*a-1e-10))
}
function review19(t){
 const renal=t.name==='Serum creatinine',sodium=t.name==='Sodium'
 if(!(renal||sodium))return
 const reasons=[]
 for(const p of t.points){
  const days=(Date.parse(t.last.date)-Date.parse(p.date))/86400000
  if(days>6||days<0||p.v<=0)continue
  if(p.range!=='unverified'&&(renal?p.v>p.hi:p.v<p.lo))
   reasons.push(p.date+' · '+p.v+' '+t.unit+' outside '+p.range)
  if(renal&&t.unit==='mg/dL'&&days>0&&rise19(p.v,t.last.v,24*(days+1)))
   reasons.push(p.date+' → '+t.last.date+' · '+p.v+' → '+t.last.v+' mg/dL · creatinine rise for review')
 }
 return reasons.length?reasons:null
}
function predict19(labs,rx,limit){
 const eligible=labs.filter(x=>x[6]>=0&&x[1]<=24).sort((a,b)=>a[1]-b[1])
 const first=eligible.filter((x,i)=>eligible.findIndex(y=>y[0]===x[0])===i)
 const base=replay18(first,rx.map(n=>[n]))
 const rows=[],terms=[]
 const byTest=targets18.slice(0,2).map(([name,lab,rule],k)=>{
  const measured=first.some(x=>x[0]===lab)
  const readings=labs.filter(x=>x[0]===lab&&x[1]<=limit).sort((x,y)=>x[6]-y[6])
  const evidence=[]
  for(const x of readings){
   if(k?+x[2]<+x[3]:+x[2]>+x[4])evidence.push({type:x[6]<0?'ED result':'Inpatient result',x})
   if(k===0&&x[5]==='mg/dL'){
    const prior=readings.find(y=>y[7]===x[7]&&y[5]===x[5]&&rise19(+y[2],+x[2],x[6]-y[6]))
    if(prior)evidence.push({type:'Creatinine rise',x,prior})
   }
  }
  if(measured&&evidence.length){
   const support=evidence.map((e,i)=>lab+' #'+i)
   rows.push({name:rule,support});terms.push(...support)
  }
  return {measured,rule,readings,evidence,before:base.exact.includes(rule)}
 })
 const cover=cover15(rows,terms)
 return byTest.map(t=>({...t,after:cover.exact.some(i=>rows[i].name===t.rule),greedy:cover.greedy.some(i=>rows[i].name===t.rule)}))
}
function compare19(cases,limit=24){
 const pred=cases.map(c=>predict19(c.labs,c.rx,limit))
 return targets18.slice(0,2).map(([name,lab,rule,pattern],k)=>{
  const rows=pred.map((p,i)=>{
   const c=cases[i],codes=c.codes.filter(pair=>pattern.test(pair.join(':'))).map(a=>a[1])
   return {...p[k],i,c,codes,ref:!!codes.length}
  }).filter(x=>x.measured)
  function counts(key){
   const n=(ref,flag)=>rows.filter(x=>x.ref===ref&&x[key]===flag).length
   return {tp:n(true,true),fn:n(true,false),fp:n(false,true),tn:n(false,false)}
  }
  return {name,lab,rows,before:counts('before'),after:counts('after')}
 })
}
