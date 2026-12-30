const hostedAssets={"fmove.bin": ["fmove.bin.0.dat", "fmove.bin.1.dat"], "motion.bin": ["motion.bin.0.dat"], "font.ttf": ["font.ttf.0.dat"], "female.bin": ["female.bin.0.dat", "female.bin.1.dat", "female.bin.2.dat"], "parts.bin": ["parts.bin.0.dat", "parts.bin.1.dat", "parts.bin.2.dat", "parts.bin.3.dat", "parts.bin.4.dat", "parts.bin.5.dat", "parts.bin.6.dat", "parts.bin.7.dat"]};
// One origin-local IndexedDB per site directory. Keep revision checks in the same write transaction.
const ckStoreName='ClinicalKingdom.workspace.v1:'+new URL('.',location.href).pathname
let ckRevision=null
function ckOpen(){
 return new Promise((ok,fail)=>{
  const req=indexedDB.open(ckStoreName,1)
  req.onupgradeneeded=()=>req.result.createObjectStore('local')
  req.onerror=()=>fail(Error('Browser storage unavailable. Check site permissions.'))
  req.onblocked=()=>fail(Error('Close other tabs for this site and reopen.'))
  req.onsuccess=()=>ok(req.result)
 })
}
async function ckAccess(next){
 const write=next!==undefined
 if(write&&(typeof next!=='string'||ckRevision===null))throw Error('Workspace unavailable. Save failed.')
 const conn=await ckOpen()
 try{return await new Promise((ok,fail)=>{
  const tx=conn.transaction('local',write?'readwrite':'readonly')
  const table=tx.objectStore('local'),q=table.get('workspace')
  let rev,value,reason
  tx.onabort=()=>fail(Error(reason||'Storage failed. Check device space and site permissions. Changes were not saved.'))
  tx.oncomplete=()=>{ckRevision=rev;ok(write?'ok':value)}
  q.onsuccess=()=>{
   rev=q.result===undefined?0:q.result?.rev
   value=q.result===undefined?'':q.result?.value
   if(!Number.isSafeInteger(rev)||typeof value!=='string'){reason='Damaged browser workspace. Changes blocked.';tx.abort();return}
   if(!write)return
   if(rev!==ckRevision){reason='Another tab changed the workspace. Copy your unsaved edits before reloading. Nothing saved.';tx.abort();return}
   try{table.put({rev:++rev,value:next},'workspace')}catch(e){tx.abort()}
  }
 })}finally{conn.close()}
}

function downloadFile(url,name){
 const a=document.createElement('a')
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove()
}
async function native(m){
 if(m.op==='read')return ckAccess()
 if(m.op==='write')return ckAccess(m.value)
 if(m.op==='save'){
  const bytes=Uint8Array.from(atob(m.value),c=>c.charCodeAt(0))
  const url=URL.createObjectURL(new Blob([bytes],{type:m.name.endsWith('.pdf')?'application/pdf':'application/octet-stream'}))
  downloadFile(url,m.name);setTimeout(()=>URL.revokeObjectURL(url),60000);return 'ok'
 }
 throw Error('Unsupported operation')
}
window.binaryAsset=async key=>{
 if(!Object.hasOwn(hostedAssets,key))throw Error('Unknown asset')
 const parts=[]
 for(const name of hostedAssets[key]){
  const r=await fetch(new URL(name,location.href),{credentials:'omit'})
  if(!r.ok)throw Error('Missing '+name)
  parts.push(await r.arrayBuffer())
 }
 return new Blob(parts).arrayBuffer()
}
async function reference(i){
 const name=['ClinicalMap.pdf','ClinicalConditions.pdf','ParasiteVirusAtlas.pdf'][i]
 if(name)downloadFile(name,name)
}
const encode64=u=>{let s='';for(let i=0;i<u.length;i+=24576)s+=btoa(String.fromCharCode(...u.subarray(i,i+24576)));return s}
const decode64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
