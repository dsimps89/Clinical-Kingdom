// Research screen. These are not a Wells score or an exclusion algorithm.
const extra24=['Fainting','Hypoxemia','Edema','Chest discomfort']
const echo24='Reduced left ventricular systolic function',defect24='Pulmonary arterial filling defect',edema24='Interstitial pulmonary edema'
const scan24=[echo24,defect24,edema24]
const allowed24=[['Echocardiogram','MRI'],['CT angiography','Contrast chest CT'],['Chest radiograph','CT','CT angiography','Contrast chest CT']]
const clot24='Previous venous thromboembolism'
function cardio24(r,z,plan){
 const symptoms=unique(z.present22),issues=[],strong=[],neg=[],uncertain=[]
 const yes=x=>symptoms.includes(x)
 const any=a=>a.some(yes)
 for(const [i,label] of scan24.entries()){
  const entries=(r.images23||[]).filter(x=>x.finding===label&&day17(r.date)&&x.date===r.date)
  if(!entries.length)continue
  const valid=entries.filter(x=>allowed24[i].includes(x.mode))
  if(valid.length!==entries.length)issues.push(label+' · incompatible modality. Verify the original report.')
  if(!valid.length)continue
  if(new Set(valid.map(x=>x.state)).size!==1||!['Present','Absent'].includes(valid[0].state)){
   issues.push(label+' · indeterminate or conflicting reports. Manual reconciliation needed.');uncertain.push(label);continue
  }
  ;(valid[0].state==='Present'?strong:neg).push(label)
 }
 const history=plan.diagnoses.filter(x=>x.active&&x.start<r.date).map(x=>x.name)
 const breath=any(['Shortness of breath','Sudden breathlessness','Orthopnea'])
 const distress=breath||any(['Hypoxemia','Chest pain','Chest discomfort','Pain on breathing','Fainting','Coughing blood'])
 const hfEcho=strong.includes(echo24),edema=strong.includes(edema24),ct=strong.includes(defect24)
 const hfHx=history.includes('Heart failure')&&breath
 const clotHx=history.includes(clot24)&&distress
 const prior=[0,2,1].map(i=>z.fusion.rows.find(x=>x.name===patterns23[i].name))
 const base=prior.map(Boolean)
 const standard=[0,2,1].map(i=>z.rows.some(x=>x.name===patterns23[i].name))
 const hf=standard[0]||((hfEcho||edema)&&(breath||any(['Hypoxemia','Leg swelling','Edema'])))||hfHx||(breath&&any(['Leg swelling','Edema','Fatigue']))||(yes('Orthopnea')&&yes('Shortness of breath'))
 const pe=standard[1]||ct||clotHx||(breath&&any(['Fainting','One-sided leg swelling','One-sided calf pain','Coughing blood']))|| (yes('Pain on breathing')&&any(['Chest pain','Hypoxemia']))
 const hfImg=strong.filter(x=>x!==defect24)
 if(hfImg.length&&!hf)issues.push('Cardiac imaging finding without corroborating features. Review separately.')
 if(ct)issues.push('Pulmonary arterial defect reported. Urgent clinician review. Confirm the cause on the original report. A defect can have nonembolic causes.')
 if(neg.includes(defect24)&&pe)issues.push('PE review triggered despite a reported absent filling defect. Reconcile timing and scan quality.')
 if((hf||pe)&&uncertain.length)issues.push('Do not use uncertain imaging to resolve the differential.')
 const make=(j,active,terms,images,hx)=>{
 const p=patterns23[[0,2,1][j]],old=prior[j]
 const signs=unique([...terms.filter(yes),...(old?.s||[])])
 const labs=p.l.filter(x=>z.labs.flags.includes(x)||old?.l.includes(x))
 const core=unique([...signs,...labs,...images,...hx])
 return {name:['Heart failure','Pulmonary embolism','Pneumonia'][j],active,core,signs,labs,images,hx,source:p.src}
 }
 const all=[
 make(0,hf,['Shortness of breath','Sudden breathlessness','Orthopnea','Leg swelling','Edema','Hypoxemia','Fatigue'],hfImg,hfHx?['Prior heart failure']:[]),
 make(1,pe,['Shortness of breath','Sudden breathlessness','Chest pain','Chest discomfort','Fainting','Hypoxemia','Pain on breathing','Coughing blood','One-sided leg swelling','One-sided calf pain'],ct?[defect24]:[],clotHx?['Prior VTE']:[]),
 make(2,base[2],[],prior[2]?.image||[],[])]
 const active=all.filter(x=>x.active)
 const shared=unique(active.flatMap(x=>x.core)).filter(t=>active.filter(x=>x.core.includes(t)).length>1)
 const rows=active.map(x=>({...x,support:x.core.filter(t=>!shared.includes(t))}))
 // Every open review keeps a separate slot. A shared symptom cannot cover another condition.
 const terms=unique(rows.flatMap(x=>x.support))
 const cover=cover15(rows,terms)
 const witnesses=terms.map(name=>({name,support:rows.filter(r=>r.support.includes(name)).map(r=>r.name)}))
 const distinct=cover15(witnesses,rows.map(r=>r.name))
 return {base,flags:all.map(x=>x.active),rows,issues,shared,cover,distinct,witnesses,neg,strong}
}
function report24(c){
 if(!c||!c.rows.length&&!c.issues.length&&!c.neg.length)return []
 return [{title:'Parallel cardiopulmonary reviews',lines:[...c.issues,'Shared findings · '+(c.shared.join(', ')||'none'),'Reported absent · '+(c.neg.join(', ')||'none'),'Review prompts only. No probability, exclusion or proof of multiple diseases.']},...c.rows.map(x=>({title:x.name+' review',lines:['Other evidence · '+(x.support.join(', ')||'shared only')],source:x.source}))]
}
