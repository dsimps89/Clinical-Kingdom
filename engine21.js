const extras21={'dextrose':'glucose','zofran':'ondansetron','ondansetron hcl':'ondansetron','ondansetron hydrochloride':'ondansetron','pantoprazole sodium':'pantoprazole','potassium chloride crys er':'potassium chloride'}
function drug21(raw){
 const text=raw.trim().toLowerCase().replace(/\s+/g,' ')
 const lookup=k=>Object.hasOwn(extras21,k)?extras21[k]:Object.hasOwn(aliases20,k)?aliases20[k]:drugNames15.includes(k)?k:Object.hasOwn(lex21,k)?lex21[k]:null
 const direct=lookup(text)
 if(direct)return direct
 // Accept a single identified ingredient with a tightly limited strength / presentation suffix.
 const s=text.replace(/(\d),(?=\d{3} ml)/g,'$1').replace(/ : (\d+ ml(?: syringe)?)$/,' $1').replace(/^\d+(?:\.\d+)? ml (?:vial|syringe|flex cont|bag)\s*:\s*/,'')
 const m=s.match(/^(.+?) (?:\d+(?:\.\d+)?|\.\d+)\s*(?:mg|mcg|gram|meq|units?|g|%)(?:\s*\/\s*(?:\d+(?:\.\d+)?\s*)?ml)?(?:\s+(?:\d+(?:\.\d+)?\s*ml|po|iv|ij|inj|im|sc|subq|oral|ivpb|tabs?|tablets?|caps?|capsules?|soln|solr|syringe|sdv|vial|bag|lvp|susp|er|tbcr|tbec|chew|injection|solution)){0,6}$/)
 if(!m)return null
 return lookup(m[1])
}
function mapped21(s){return drug21(s)||generic20(s)}
function audit21(){
 const raw=order21[0],matches=raw.map(drug21)
 let recognized=0,listed=0,people=0,total=0,overlaps=0
 for(const orders of order21[1]){
  const spans=new Map()
  let any=false
  for(const [i,s,e] of orders){
   total++
   const drug=matches[i]
   if(!drug)continue
   recognized++;any=true
   if(!drugNames15.includes(drug))continue
   listed++
   if(!spans.has(drug))spans.set(drug,[])
   spans.get(drug).push([s,e])
  }
  if(any)people++
  if(pairs15.some(p=>spans.has(p.a)&&spans.has(p.b)&&spans.get(p.a).some(([a,b])=>spans.get(p.b).some(([c,d])=>Math.max(a,c)<Math.min(b,d)))))overlaps++
 }
 return {recognized,listed,people,total,overlaps,matches}
}
function prioritize21(k,points){
 const p=evidence20(points,k)
 // Persistent abnormalities and a creatinine rise are separate rationales. Preserve all isolated results.
 const repeat=p.signals.filter(s=>s[1]!=='Creatinine rise').length>=2
 return {flag:p.flag,priority:repeat||p.signals.some(s=>s[1]==='Creatinine rise'),cover:p.exact}
}
function compare21(){
 return [0,1].map(k=>{
 const rows=ext20.icu.filter(c=>c.p[k].length).map(c=>({...prioritize21(k,c.p[k]),ref:c.y[k]}))
 return ['flag','priority'].map(key=>({tp:rows.filter(x=>x.ref&&x[key]).length,fp:rows.filter(x=>!x.ref&&x[key]).length,fn:rows.filter(x=>x.ref&&!x[key]).length}))
 })
}
function isolated21(p){return p.support.length===1&&p.tests.includes(p.support[0])}
const cases21=[
 [9626373,'Migraine','Throbbing headache|Light sensitivity|Nausea','Migraine features'],
 [6768374,'ECG-confirmed atrial fibrillation','Palpitations|Dizziness','Rhythm disturbance'],
 [5494078,'Community-acquired pneumonia','Cough|Fever','Pneumonia features'],
 [10163434,'CT-confirmed ureteric obstruction','Flank pain|Nausea','Stone or urinary obstruction'],
 [7960044,'Appendiceal diverticulitis','Right lower abdominal pain|Nausea',null],
 [8093102,'Hyperthyroidism','Heat intolerance|Weight loss|Palpitations','Overactive thyroid review'],
 [7443626,'Iron deficiency anemia','Pale skin|Fatigue|Dizziness','Iron deficiency review'],
 [9508863,'Chronic polyarticular gout','Joint pain|Joint tenderness','Gout features'],
 [3443647,'Group B streptococcal cystitis','Painful urination|Frequent urination|Urinary urgency','Urinary infection review'],
 [3841407,'Bacillary angiomatosis','Hot skin|Painful skin',null],
 [12637168,'Recurrent ovarian endometriosis','Lower abdominal pain|Irregular periods','Endometriosis features'],
 [12371292,'Psoriasis-associated conjunctivitis','Red eyes|Eye discharge','Conjunctival inflammation']
]
function replay21(){
 return cases21.map(([pmc,dx,signs,target],i)=>{
 const z=assess14({date:'2000-01-01',obs:signs.split('|').map(x=>[x,'Present']),labs:[],drugList:''}).z
 const names=z.rows.map(p=>p.name)
 return {pmc,dx,signs,target,names,system:labels15[i],result:target===null?'Mimic':names.includes(target)?'Related pattern':'Missed',exact:z.cover.exact.map(j=>names[j]),urgent:z.urgent.length}
 })
}
