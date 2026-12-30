const labels20=['8f55d5de-5a4f-4a39-8c84-c53976dd6af9','7be1f4c1-bb2f-4ded-ae9a-515d2a22f93e','0fed2822-3a03-4b64-9857-c682fcd462bc']
labels20.forEach((s,i)=>refs15[200+i]='https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid='+s)
refs15[203]='https://www.kidney.org/kidney-failure-risk-factor-urine-albumin-creatinine-ratio-uacr'
const aliases20={zocor:'simvastatin',eliquis:'apixaban',aldactone:'spironolactone'}
function generic20(s){const k=s.trim().toLowerCase();return Object.hasOwn(aliases20,k)?aliases20[k]:k}
const original20=pairs15.length
for(const [a,others,desc,id] of [
 ['simvastatin','itraconazole ketoconazole posaconazole voriconazole gemfibrozil cyclosporine ciclosporin danazol','Priority review · systemic combination contraindicated in US labeling. Verify product, route and use with a pharmacist. Muscle injury risk.',200],
 ['apixaban','rifampin carbamazepine phenytoin','Priority review · US labeling advises avoiding this combination due to reduced apixaban exposure. Confirm current therapy with a pharmacist.',201],
 ['spironolactone','trimethoprim heparin enoxaparin lisinopril enalapril ramipril captopril losartan valsartan candesartan irbesartan naproxen','Potassium elevation risk. Verify route, timing, renal function and recent potassium with a pharmacist.',202]
])for(const b of others.split(' '))if(!pairs15.some(p=>[p.a,p.b].includes(a)&&[p.a,p.b].includes(b)))pair15(a,b,desc,id)
drugNames15.splice(0,drugNames15.length,...[...new Set(pairs15.flatMap(x=>[x.a,x.b]))].sort())
function context20(r,rx,labs,context){
 if(rx.hits.some(p=>p.src===202)&&!labs.flags.some(f=>f.startsWith('Potassium')))context.push(['No interpretable encounter potassium for this combination. Check the original laboratory report. Missing information cannot establish safety.',202])
 const grades=r.labs.filter(l=>l.date===r.date&&l.name.trim().toLowerCase()==='urine albumin grade')
 if(grades.length){
 const g=grades[0]
 if(grades.length!==1||g.unit.trim().toLowerCase()!=='grade'||!(/^[0-5]$/.test(g.value.trim())))context.push(['Albumin screen withheld. Check for conflicting values and enter one urine albumin grade (0–5, unit grade).',203])
 else if(+g.value>0)context.push(['Positive urine albumin grade. Review quantitative urine albumin-to-creatinine ratio and persistence. This finding alone cannot establish chronic kidney disease.',203])
 }
}
