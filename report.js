async function reportPDF(r,{profile:p,settings:s},handoff=false){
 const doc=await PDFLib.PDFDocument.create()
 doc.setTitle('Clinical Kingdom | Case report');doc.setAuthor(p.name||'Clinical Kingdom')
 doc.registerFontkit(fontkit)
 const f=await doc.embedFont(await binaryAsset('font.ttf'),{subset:true})
 const photo=s.photo&&p.photo?await doc.embedJpg(p.photo):null
 const [w,h]=s.paper==='A4'?[595,842]:[612,792]
 const ink=PDFLib.rgb(.07,.18,.23),teal=PDFLib.rgb(0,.4,.37)
 let pg,y
 const line=(txt,x,py,size,color=ink)=>pg.drawText(txt,{x,y:py,size,font:f,color})
 function next(){
  pg=doc.addPage([w,h]);pg.drawRectangle({x:0,y:h-73,width:w,height:73,color:ink})
  line('CLINICAL KINGDOM     /     CASE REPORT',40,h-33,14,PDFLib.rgb(1,1,1))
  line('Local documentation   •   '+new Date().toISOString().slice(0,10),40,h-54,10,PDFLib.rgb(.6,.91,.84))
  if(photo)pg.drawImage(photo,{x:w-88,y:h-61,width:48,height:48})
  line('For review only. No diagnosis or test recommendation. Handle as confidential.',40,32,9)
  line(String(doc.getPageCount()),w-45,32,10)
  y=h-100
 }
 const repertoire=new Set(f.getCharacterSet())
 function write(text,size=11,col=ink){
  for(let para of String(text).replaceAll('\r','').replaceAll('\t','    ').split('\n')){
   let chunk='',wid=0
   const emit=()=>{if(y<62)next();line(chunk,40,y,size,col);y-=size+6;chunk='';wid=0}
   for(const c of para){
    if(!repertoire.has(c.codePointAt(0)))throw Error('The PDF font cannot display “'+c+'”. Edit the text before exporting.')
    const cw=f.widthOfTextAtSize(c,size)
    if(wid+cw>w-86)emit()
    chunk+=c;wid+=cw
   }
   emit()
  }
 }
 function heading(t){if(y<96)next();y-=7;write(t,13,teal)}
 next();write('Case '+r.code,16,teal);write('Encounter date   '+r.date)
 if(handoff){
  heading('Handoff review · evaluation only')
  write('No automated disposition. This document contains entered information and documentation gaps. Do not use for patient care.')
  for(const [name,value] of summary27(r)){heading(name);write(value)}
  if(r.assessed14&&r.assessed17){
   const a=assess14(r)
   heading('Review prompts · incomplete rules')
   for(const t of warning27(a))write(t)
   write('No warning list can rule out an emergency. Review the original information.')
  }
  const answer=await native({op:'save',name:'Handoff-review.pdf',value:encode64(await doc.save())})
  toast(answer==='ok'?'Handoff PDF downloaded.':'PDF cancelled. Case saved.')
  return
 }
 heading('Clinician  /  self-entered')
 if(r.concern27){heading('Reason for contact');write(r.concern27)}
 write((p.name||'Not provided')+'   •   Clinical ID   '+(p.cid||'Not provided'))
 if(p.role||p.org)write([p.role,p.org].filter(Boolean).join('   /   '))
 for(const [k,title] of Object.entries(intake14))if(!['code','date','history','impression','outcome'].includes(k)&&r[k])write(title+' · '+r[k])
 if(r.conditions17?.length||r.courses17?.length){
  heading('Documented history')
  for(const x of r.conditions17||[])write('Condition · '+x.name+' · '+(x.start||'unknown start')+' – '+endLabel25(x,r.date))
  for(const x of r.courses17||[])write('Medication · '+text17(x))
  write('Hemodynamically active treatment started · '+(r.hemo17||'Unknown'))
  if(r.target17)write('Entered A1C goal · '+r.target17+'%')
 }
 if(r.assessed14&&r.assessed17){
  const a=assess14(r)
  heading('Automated assessment · 2.7')
  write(limits14)
  for(const item of a.problems)write(item)
  for(const g of [...report24(a.z.cardio),...(a.z.nn26?report26(a.z.nn26):[]),...report25(a.z.profile25),...report23(a.z.fusion),...report17(a),...summary15(a.z).blocks,...a.groups]){heading(g.title);for(const line of g.lines)write(line);if(g.source)write(g.source)}
 }
 heading('Observations')
 if(!r.obs.length)write('No observations recorded.')
 for(const [name,state] of r.obs)write(state+'   |   '+name)
 if(r.labs?.length){heading('Lab results as entered');for(const l of r.labs)write([l.date,l.name,l.value,l.unit,l.series||"",...(l.low||l.high?['Interval',l.low||'?',l.high||'?',l.rangeUnit||'?']:[])].join('   |   '))}
 for(const [k,title] of Object.entries(clinicFields))if(r[k]){heading(title);write(r[k])}
 heading('Reference overlap  /  educational only · v1.7')
 write(clinicalLimit)
 const review=clinicalCompare(r.obs)
 if(review.extra.length)write('Outside comparison · '+review.extra.join(', '))
 if(review.conflicts.length)write('Conflicts treated as unknown · '+review.conflicts.join(', '))
 if(!review.rows.some(a=>a.Present.length))write('No shared findings in this limited set.')
 for(const a of review.rows.sort((x,y)=>Math.min(2,y.Present.length)-Math.min(2,x.Present.length)))if(a.Present.length){
   heading(a.name)
   for(const k of ['Present','Absent','Unknown','Unrecorded'])if(a[k].length)write(k+' · '+a[k].join(', '))
   write(a.url)
 }
 heading('Notes and considerations');write(r.notes||'None recorded.')
 heading('Supporting files  /  names only');if(!r.files.length)write('None attached.')
 for(const a of r.files)write(a.name+'   ·   '+a.size+' bytes')
 const answer=await native({op:'save',name:'Case-report.pdf',value:encode64(await doc.save())})
 toast(answer==='ok'?'PDF saved.':'PDF cancelled. The case was saved locally.')
}
const policy=`<section><h2>Privacy and local storage</h2>
<p>Evaluation workspace. Do not enter patient information. The site downloads scripts and assets from its host. The host may log requests. Never enter personal information.</p>
<p>Explicit saves store cases, profile and attachments in IndexedDB on this browser profile. Data does not sync between devices. Other scripts on this origin may access browser data. Use non-patient test data and an isolated trusted origin. Clearing site data may erase the workspace. Files you download remain on your device.</p>
<p>Optional password protection encrypts the saved workspace with AES-256-GCM. Password and recovery key separately wrap a random data key using PBKDF2-HMAC-SHA-256 with 600,000 iterations. A new password rotates both keys. Store the recovery key separately. Neither credential can be recovered by an administrator through the app. Previous backups may still open with old credentials.</p>
<p>Unprotected storage is readable by anyone with browser storage access. Open records are visible while unlocked. Lock explicitly before leaving the device. Inactivity locking only applies to password-protected workspaces. The worksheet remains separate from saved cases. Copy selected observations to a case and save. Locking clears unsaved case edits and worksheet entries.</p>
<p>Removing a record or enabling encryption does not securely erase old disk blocks, external originals, screenshots, caches, exported files or backups. PDF reports and saved attachment copies are unencrypted. Choose local storage outside synced folders for private files. The app does not scan attachments for malware.</p>
<h2>Hosting</h2><p>Cases are saved in IndexedDB without cookies. Hosting providers and other pages may have their own policies.</p>
<h2>Use and limitations</h2><p>For research, education and de-identified documentation. No medical certification, regulatory clearance, hospital approval, legal compliance or independent security assessment is claimed. Do not use to diagnose, prescribe, triage, guide procedures, or make patient-care decisions. Reference relationships have not been clinically verified. The 3D model is a general reference. Matched names may denote different structures. Imported documents are stored, not interpreted.</p>
<p>Use only data you are authorized to process. Organizations must determine retention, consent, access controls, reporting and regulatory requirements before any use with identifiable records. This is a single-user application with no clinician credential verification, audit log, multiuser access management or electronic signatures.</p>
<h2>Case data and reuse</h2><p>Separate databases are supplied as readable JavaScript arrays in the app resources. The records are historical research extracts. Patient identifiers and demographics were omitted. Data were projected, joined or relabeled. Do not attempt re-identification.</p>
<p>Johnson et al., PhysioNet MIMIC-IV Clinical Database Demo v2.2 and MIMIC-IV-ED Demo v2.2, 2023. https://doi.org/10.13026/dp1f-ex47 and https://doi.org/10.13026/jzz5-vs76. The adapted database hospitalData.js is available under ODbL v1.0, https://opendatacommons.org/licenses/odbl/1-0/ and ODbL.txt. Preserve attribution and share-alike rights.</p>
<p>University of California Irvine Machine Learning Repository. Adapted data under CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ from Dickson et al. (1989), Cirrhosis Patient Survival Prediction, doi 10.24432/C5R02G. Kamal et al. (2017), Hepatitis C Virus for Egyptian patients, doi 10.24432/C5989V. Clore et al. (2014), Diabetes 130-US Hospitals, doi 10.24432/C5230J.</p>
<p>ACTG 175, Hammer et al. (1996), separate trialData.js data adapted in 2026 from speff2trial 1.0.5 by Michal Juraska and contributors, https://cran.r-project.org/package=speff2trial, GPL version 2. See GPL.txt, ACTG175.txt, ACTG-notes.txt and trial-source.txt for source, conversion and license. No warranty.</p><h2>Copyright and attribution</h2><p>© 2026 Drew Simpson for original project materials. All third-party rights remain with their owners. No rights to third-party material are implied beyond its own license. No warranty of accuracy or fitness is given to the extent permitted by applicable law.</p>
<p>Human Reference Atlas · Kristen Browne and Heidi Schlehlein (2023), 3D Reference Organ Set for Female v1.7, https://doi.org/10.48539/HBM352.BTSQ.586 · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ · Meshes converted, simplified for interaction, grouped and recolored. Partial bones and muscles. No endorsement implied.</p><p>BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International. https://creativecommons.org/licenses/by/4.0/ · https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html · Meshes converted, simplified, regrouped and colored. No endorsement implied.</p>
<details><summary>Software and font licenses</summary><pre id=notices></pre></details></section>`