// Manually abstracted episodes, with distinct reference labels excluded from assess14.
// CT-positive embolus language maps to the pulmonary arterial defect field for both versions.
const reports24=[
 [13727214,'HF + PE',['Shortness of breath','Orthopnea','Hypoxemia'],['L','E','C'],'Echocardiography showed EF 25%. After congestion improved, worsening hypoxemia led to CT angiography showing pulmonary arterial defects. Imaging improved over two months. Sequential events within one stay.'],
 [9196964,'HF + PE',['Hypoxemia'],['L','T'],'Second admission only. Echo EF 18% and segmental PE on contrast CT. The patient left hospital after three days.'],
 [7434274,'HF',['Cough','Shortness of breath','Chest discomfort'],['L','N'],'Marked LV dysfunction on bedside echo. Recent CT angiography was negative for PE. On medical therapy at three months.'],
 [8523341,'HF',['Nausea','Vomiting','Diarrhea','Fever'],['L'],'POEMS syndrome and shock. Global LV hypokinesis on echo. Cardiac catheterization reported EF 30%. Shock improved.'],
 [9912511,'PE',['Fainting','Palpitations'],['C'],'Recurrent syncope and subsequent shock. CT angiography reported multiple emboli. Diagnosis followed the initial presentation.'],
 [7008764,'PE',['Fainting','Shortness of breath','Chest discomfort','Palpitations','Dizziness','Hypoxemia'],['C'],'Recurrent syncope with later hypoxemia. Bilateral emboli on CT angiography. Symptoms improved before discharge.'],
 [13529167,'PE',['Flank pain','Chest pain','Pain on breathing','Shortness of breath','Palpitations','One-sided calf pain'],['C'],'Flank and pleuritic pain. CT angiography showed an arterial filling defect. Discharged with follow-up.'],
 [4189355,'Sarcoma',['Sudden breathlessness','Shortness of breath'],['C'],'The pulmonary artery filling defect resembled embolism. Pathology identified high-grade sarcoma. A PE prompt is not diagnostic.']
]
function record24(obs,scans=[],h=[]){
 const date='2000-01-01',types={L:['Echocardiogram',echo24],E:['Chest radiograph',edema24],C:['CT angiography',defect24],T:['Contrast chest CT',defect24],N:['CT angiography',defect24]}
 return {date,obs:obs.map(s=>[s,'Present']),labs:[],drugList:'',conditions17:h.map(name=>({name,start:'1999-12-31',end:''})),images23:scans.map(k=>({mode:types[k][0],finding:types[k][1],date,state:k==='N'?'Absent':'Present'}))}
}
function replay24(){
 const papers=reports24.map(([id,ref,s,scan,note])=>{
 const pre=assess14(record24(s)).z.cardio,post=assess14(record24(s,scan)).z.cardio
 return {id,ref,s,note,pre,post}
 })
 const hos=hospital23.filter(x=>x.obs.length).map(c=>{
 const r=input23(c,1)
 r.conditions17.forEach(d=>d.start='1999-12-31')
 return [assess14(r).z.cardio,[0,2].map(i=>c.codes.some(k=>codes23[i].test(k))),1]
 })
 const ct=ct24.map(([obs,prior,hf,pe,n])=>[assess14(record24(obs,[],prior?[clot24]:[])).z.cardio,[hf,pe],n])
 const noHx=ct24.map(([obs,prior,hf,pe,n])=>[assess14(record24(obs)).z.cardio,[hf,pe],n])
 const summarize=list=>[0,1].map(i=>{
 const counts=key=>{
 const x={tp:0,fn:0,fp:0,tn:0}
 for(const [c,ref,n] of list)x[ref[i]?c[key][i]?'tp':'fn':c[key][i]?'fp':'tn']+=n
 return x}
 return [counts('base'),counts('flags')]
 })
 return {papers,hos:summarize(hos),ct:summarize(ct),noHx:summarize(noHx)[1][1],ctN:ct.reduce((a,b)=>a+b[2],0),hosN:hos.length}
}
function dual24(r){
 Object.assign(r,{ageYears:'64',duration:'2 days',history:'Fictional training example',obs:['Shortness of breath','Orthopnea','Chest pain','Hypoxemia'].map(x=>[x,'Present']),drugList:'furosemide',conditions17:[{name:'Hypertension',start:'2020-01-01',end:''}],images23:record24([],['L','C']).images23.map(x=>({...x,date:r.date}))})
 return r
}
