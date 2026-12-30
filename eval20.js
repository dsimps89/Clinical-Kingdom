function evidence20(points,k,grade=null){
 const signals=[]
 for(const [t,v] of points)if(k?v<135:v>1.3)signals.push([t,k?'Low sodium':'High creatinine'])
 if(!k)for(const [t,v] of points)if(points.some(([s,w])=>rise19(w,v,(t-s)/60)))signals.push([t,'Creatinine rise'])
 if(!k&&grade>0)signals.push([0,'Albumin grade'])
 const rows=[...new Set(signals.map(e=>e[1]))].map(name=>({name,support:signals.filter(e=>e[1]===name).map(e=>String(e[0]))}))
 const cover=cover15(rows,unique(rows.flatMap(x=>x.support)))
 return {flag:cover.exact.length>0,exact:cover.exact.map(i=>rows[i].name),greedy:cover.greedy.map(i=>rows[i].name),signals}
}
function evaluate20(db){
 const icu=db.icu.map(({p,med})=>({pred:p.map((points,k)=>points.length?[evidence20(points.slice(0,1),k),evidence20(points,k)]:null),hits:rx15({drugList:med.join(',')}).hits}))
 const india=db.india.map(([sc,al])=>[evidence20([[0,sc]],0),evidence20([[0,sc]],0,al)])
 const scores=[0,1,2].map(k=>{
 const rows=k===2?india.map((pred,i)=>({pred,ref:db.india[i][2]})):icu.flatMap(({pred},i)=>pred[k]?[{pred:pred[k],ref:db.icu[i].y[k]}]:[])
 return [0,1].map(j=>{
 const count=(a,b)=>rows.filter(x=>x.ref===a&&x.pred[j].flag===b).length
 return {tp:count(true,true),fp:count(false,true),fn:count(true,false),tn:count(false,false),n:rows.length,diff:rows.filter(x=>x.pred[j].greedy.length!==x.pred[j].exact.length).length}
 })
 })
 return {scores,icu,india}
}
