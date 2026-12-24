/* Small client that gives app.js its data layer, backed by this site's own server. */
(function(){
"use strict";
const TK="cpka:token";
const getTok=()=>{try{return localStorage.getItem(TK)||"";}catch(e){return "";}};
async function api(p,opt){
  opt=opt||{};const h={};if(opt.body)h["content-type"]="application/json";
  const t=getTok();if(t)h["x-token"]=t;
  const r=await fetch("/api"+p,{method:opt.method||"GET",headers:h,body:opt.body?JSON.stringify(opt.body):undefined,credentials:"same-origin",cache:"no-store"});
  let j=null;try{j=await r.json();}catch(e){}
  if(!r.ok){const e=new Error((j&&j.error)||("Request failed ("+r.status+")"));e.status=r.status;throw e;}
  return j;
}
const subs=new Set();
const refresh=()=>subs.forEach(s=>s());
function watch(path,make,cb,err){
  let last=null,busy=false;
  const run=async()=>{if(busy)return;busy=true;try{const d=await api(path);const t=JSON.stringify(d);if(t!==last){last=t;cb(make(d));}}catch(e){if(err&&last===null)err(e);}busy=false;};
  subs.add(run);run();return()=>subs.delete(run);
}
setInterval(()=>{if(!document.hidden)refresh();},15000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh();});
const colSnap=d=>({docs:d.docs.map(x=>({id:x.id,exists:true,data:()=>x.data})),size:d.docs.length});
const docSnap=d=>({exists:!!d.exists,data:()=>d.data});
const db={
  collection:c=>({onSnapshot:(cb,err)=>watch("/col/"+encodeURIComponent(c),colSnap,cb,err)}),
  doc:p=>{const[c,id]=p.split("/");const u="/doc/"+encodeURIComponent(c)+"/"+encodeURIComponent(id);return{
    onSnapshot:(cb,err)=>watch(u,docSnap,cb,err),
    get:async()=>docSnap(await api(u)),
    set:async d=>{await api(u,{method:"PUT",body:d});refresh();},
    update:async d=>{await api(u,{method:"PATCH",body:d});refresh();}};}
};
let session=null;
const user={id:async()=>session&&session.uid,canEdit:async()=>!!(session&&session.role==="admin")};
const downloads={save:async({filename,data})=>{
  const b=new Blob([data],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");
  a.href=URL.createObjectURL(b);a.download=filename;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}};
window.claude={use:async n=>n==="db"?db:n==="user"?user:n==="downloads"?downloads:null};
window.CPKA={
  async init(){
    const q=new URLSearchParams(location.search),k=q.get("k");
    if(k){try{localStorage.setItem(TK,k);}catch(e){}history.replaceState(null,"",location.pathname+location.hash);}
    try{session=await api("/session");}catch(e){session={role:null};}
    return {session,hadToken:!!getTok()};
  },
  login:async pw=>{await api("/login",{method:"POST",body:{password:pw}});},
  logout:async()=>{try{await api("/logout",{method:"POST",body:{}});}catch(e){}try{localStorage.removeItem(TK);}catch(e){}location.href="/";},
  links:()=>api("/admin/links"),
  deleteSubmission:async(coll,u,key)=>{await api("/admin/submission?coll="+encodeURIComponent(coll)+"&uid="+encodeURIComponent(u)+"&key="+encodeURIComponent(key),{method:"DELETE"});refresh();}
};
})();
