const freq22=Object.fromEntries(Object.entries(ed22.train).map(([x,v])=>[x,Object.values(v).reduce((a,b)=>a+b,0)]))
function rank22(symptoms){
 const score=new Map()
 for(const s of new Set(symptoms)){
  if(!(freq22[s]>=20))continue
  for(const [k,n] of Object.entries(ed22.train[s]))if(n>=3)score.set(k,(score.get(k)||0)+n/freq22[s])
 }
 return Array.from(score.keys()).sort((a,b)=>score.get(b)-score.get(a)||(a<b?-1:1)).slice(0,3)
}
function separate22(symptoms,codes){
 const pairs=codes.flatMap((k,i)=>codes.slice(i+1).map(l=>[k,l]))
 const rows=symptoms.map(s=>({name:ed22.sym[s],support:pairs.filter(([k,l])=>{
 const a=ed22.train[s]?.[k]||0,b=ed22.train[s]?.[l]||0
 if(Math.min(a,b)<3||Math.min(ed22.counts[k],ed22.counts[l])<20)return false
 const x=a/ed22.counts[k],y=b/ed22.counts[l]
 return Math.max(x,y)>=2*Math.min(x,y)
 }).map(p=>p.join(' / '))}))
 const cover=cover15(rows,pairs.map(p=>p.join(' / ')))
 return {rows,cover}
}
function score22(){
 const result=labels15.map(name=>({name,n:0,base:0,top:0,three:0,none:0,multi:0}))
 const cache=new Map()
 const rank=x=>{const id=x.join();if(!cache.has(id))cache.set(id,rank22(x));return cache.get(id)}
 for(const [x,k,n] of ed22.hold){
  const pred=rank(x),base=rank(x.slice(0,1))
  const r=result[ed22.labels[k][0]]
  r.n+=n;if(x.length>1)r.multi+=n
  if(base.includes(k))r.base+=n
  if(pred[0]===k)r.top+=n
  if(pred.includes(k))r.three+=n
  if(!pred.length)r.none+=n
 }
 return result
}
