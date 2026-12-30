const hostedAssets={"fmove.bin": ["fmove.bin.0.dat", "fmove.bin.1.dat"], "motion.bin": ["motion.bin.0.dat"], "font.ttf": ["font.ttf.0.dat"], "female.bin": ["female.bin.0.dat", "female.bin.1.dat", "female.bin.2.dat"], "parts.bin": ["parts.bin.0.dat", "parts.bin.1.dat", "parts.bin.2.dat", "parts.bin.3.dat", "parts.bin.4.dat", "parts.bin.5.dat", "parts.bin.6.dat", "parts.bin.7.dat"]};
let sessionCase=''
function downloadFile(url,name){
 const a=document.createElement('a')
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove()
}
async function native(m){
 if(m.op==='read')return sessionCase
 if(m.op==='write'){sessionCase=m.value;return 'ok'}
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
