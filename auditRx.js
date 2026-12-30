function auditRx20(){
 const rows=orders20.map(list=>{
 const items=list.map(([n,s,e,known])=>[generic20(n),s,e,known])
 const hits=rx15({drugList:items.map(x=>x[0]).join(',')}).hits
 const pairs=hits.filter(p=>items.some(([n,s,e])=>n===p.a&&items.some(([m,t,f])=>m===p.b&&Math.max(s,t)<Math.min(e,f))))
 return {pairs,items}
 })
 return {named:ext20.icu.filter(c=>c.total).length,total:ext20.icu.reduce((n,c)=>n+c.total,0),recognized:rows.reduce((n,x)=>n+x.items.length,0),matched:rows.filter(x=>x.items.length).length,flagged:rows.filter(x=>x.pairs.length).length,rows}
}
