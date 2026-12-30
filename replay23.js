// Manual abstractions. Only encounter inputs enter assess14. Relative day zero is internal.
const papers23=[
 {id:10351928,obs:['Abdominal pain','Nausea'],history:['Type 2 diabetes','Heart failure','COPD'],med:['dulaglutide'],reported:['Lipase 171 U/L · authors report normal, limits unavailable'],labs:[],images:[['CT',4]],target:4,outcome:'Improved and discharged after three days.'},
 {id:5671866,obs:['Flank pain'],history:['Hypertension','Diabetes mellitus'],med:['nifedipine','valsartan','sitagliptin','voglibose'],reported:['Creatinine 1.21 mg/dL · reference limits unavailable','Urine blood reported'],labs:[],images:[['Ultrasound',3]],target:3,outcome:'Stone passed after treatment. Renal function improved.'},
 {id:12089450,obs:['Shortness of breath','Leg swelling','Orthopnea','Palpitations','Weakness'],absent:['Fever','Cough','Chest pain'],history:['Hypertension','Type 2 diabetes'],med:['diuretic (unspecified)'],reported:['BNP 32 pg/mL · reported below 100'],labs:[],images:[['CT angiography',0],['CT angiography',2,'Absent']],target:0,outcome:'Breathing and edema improved. Prior heart failure label withheld. Diuretic adherence uncertain.'},
 {id:12764224,obs:['Chest pain'],history:['Heart failure','Chronic kidney disease','Hypertension'],med:['furosemide','spironolactone','empagliflozin','allopurinol'],reported:['D-dimer elevated · no numeric interval'],labs:[],images:[['CT angiography',2]],target:2,outcome:'Initial improvement. Later neurologic deterioration and death. Only first presentation replayed.'},
 {id:10231897,obs:['Cough','Nausea','Fever'],history:['Asthma','Type 2 diabetes','Hypertension','Hypothyroidism'],med:['insulin','empagliflozin','metformin','pioglitazone','fosinopril','levothyroxine','rosuvastatin','trazodone','escitalopram','vitamin D'],labs:[{name:'White blood cells',value:'12',unit:'10³/µL',low:'4',high:'11',rangeUnit:'10³/µL'},{name:'Serum creatinine',value:'2.71',unit:'mg/dL',low:'0.50',high:'1.04',rangeUnit:'mg/dL'}],images:[['Chest radiograph',1]],target:1,outcome:'Improved and went home on antibiotics and supplemental oxygen.'}
]
const codes23=[/^(9:428|10:I50)/,/^(9:48[0-6]|10:J1[2-8])/,/^(9:4151|10:I26)/,/^(9:59[12]|10:N1[3]|10:N2[0-3])/,/^(9:5770|10:K85)/,/^(9:58[45]|10:N1[78])/,/^(9:2761|10:E871)$/]
function input23(c,stage){
 const date='2000-01-01',full=stage>0
 return {date,paperLab23:full?(c.reported||[]):[],obs:[...c.obs.map(n=>[n,'Present']),...(c.absent||[]).map(n=>[n,'Absent'])],labs:full?c.labs.map(l=>({...l,date})):[],conditions17:full?c.history.map(name=>({name,start:date,end:''})):[],drugList:full?c.med.join(', '):'',images23:stage===2?(c.images||[]).map(([mode,j,state])=>({mode,date,finding:imageNames23[j],state:state||'Present'})):[]}
}
function run23(){
 const published=papers23.map(c=>{
  const runs=[0,1,2].map(stage=>assess14(input23(c,stage)).z.fusion)
  const name=patterns23[c.target].name
  return {name,runs,hits:runs.map(f=>f.rows.some(x=>x.name===name)),c}
 })
 const hospital=hospital23.filter(c=>c.obs.length).map(c=>{
  const runs=[0,1].map(stage=>assess14(input23(c,stage)).z.fusion.rows.map(x=>x.name))
  return {runs,c}
 })
 const summary=codes23.map((pat,i)=>{
  const ref=hospital.filter(x=>x.c.codes.some(k=>pat.test(k)))
  const res=[0,1].map(stage=>{
   const match=x=>x.runs[stage].includes(patterns23[i].name)
   const hit=ref.filter(match).length
   return {hit,miss:ref.length-hit,other:hospital.filter(match).length-hit}
  })
  return {name:patterns23[i].name,ref:ref.length,res}
 })
 return {published,hospital,summary}
}
function demo23(r){
 const d=r.date
 Object.assign(r,{ageYears:'58',duration:'4 days',history:'Fictional teaching encounter',obs:[['Cough','Present'],['Fever','Present'],['Shortness of breath','Present'],['Leg swelling','Present']],conditions17:['Type 2 diabetes','Heart failure'].map(name=>({name,start:new Date(Date.parse(d)-400*86400000).toISOString().slice(0,10),end:''})),drugList:'furosemide, metformin',labs:[{name:'White blood cells',value:'13',unit:'10³/µL',rangeUnit:'10³/µL',low:'4',high:'11',date:d},{name:'BNP',value:'210',low:'0',high:'100',unit:'pg/mL',rangeUnit:'pg/mL',date:d}],images23:[{mode:'Chest radiograph',finding:imageNames23[1],state:'Present',date:d}]})
 return r
}
