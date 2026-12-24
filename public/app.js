(function(){
"use strict";

/* ============================ CONFIG ============================ */
const RATING=["Needs improvement","Developing","Meets expectations","Exceeds expectations","Outstanding"];
const AGREE=["Strongly disagree","Disagree","Agree","Strongly agree"];
const BANDS=[{min:81,key:"ex",label:"Exceeded expectations"},{min:61,key:"dl",label:"Delivered without follow-ups"},{min:41,key:"fu",label:"Delivered with follow-ups"},{min:0,key:"fd",label:"Failed to deliver"}];
const OVERALL={5:"Outstanding",4:"Exceeds",3:"Meets",2:"Developing",1:"Needs improvement"};
const RECS={promo:"Promotion / larger role",expand:"Role expansion",continue:"Continue in role",star:"Identified as Star",pip:"Improvement plan",notfit:"Not fit for work"};
const GROWTH={now:"Ready for senior role now","1yr":"Ready within 1 year",grow:"Grow within current role",support:"Needs focused support"};
const ROLE_LABEL={DL:"Design Lead",DC:"Design Coordinator",DP:"Design Producer"};
const VALUES=["Client Satisfaction","Continuous Improvement","People Growth and Development","Job Ownership","Collaborative Creativity","Result Orientation and Work Ethics","Reliability"];
const TIMES=["3 months","6 months","12 months"];

const STAFF_COMP=["Design capability","Technical knowledge (codes, materials)","Detailing and drawing quality","Software proficiency (CAD / BIM / Adobe)","Accuracy and attention to detail","Speed and productivity","Planning and prioritisation of work","Coordination (teams, consultants)","Judgement and decision making","Site and construction knowledge","Use of AI tools in design, drafting and documentation","Use of the CPKA folder storage system (naming, structure, archiving)"];
const STAFF_BEHAV=["Communication (verbal, written and drawn)","Teamwork and collaboration","Leadership and mentoring","Initiative","Accountability and ownership","Professionalism","Time management and reliability","Adaptability","Problem solving","Response to feedback"];
const STAFF_CONDUCT=["Takes prior permission before availing leave","Informs in advance about late arrival / early departure","Avoids unplanned extension of sanctioned leaves","Plans leaves around deliverables and hands over work properly","Remains reachable and responsive during critical project stages"];
const STAFF_ATTRS=["Design ability and creativity","Technical knowledge and detailing","Software proficiency (CAD / BIM / Adobe)","Quality and accuracy of output","Speed of delivery","Planning and organisation","Coordination (teams and consultants)","Client handling and communication","Team management / mentoring","Problem solving","Initiative and ownership","Site and construction knowledge"];
const STAFF_INTERESTS=["Design Development","Technical Detailing","BIM / Computational Design","Project Management","Client Relations","Site Execution","Sustainability / Green Building","Research and Innovation","Training and Mentoring"];
const STAFF_TRAIN=["Software","Technical","Design","Management","Site"];
const STAFF_FB=[
 {g:"The job and growth",q:["My work is challenging and uses my skills well","My workload is manageable","I have adequate opportunities to learn and advance"]},
 {g:"Office infrastructure",q:["I have the equipment, software and licenses I need","Workstation, internet and IT support are adequate","Office space and facilities support good work"]},
 {g:"Working culture",q:["The office environment is positive and collaborative","Internal communication and coordination work well","Good work is recognised and appreciated","The workplace is free from bullying, harassment and discrimination","My suggestions are listened to and valued"]},
 {g:"HR policies and remuneration",q:["Salary is paid on time","Leave and HR policies are clear and applied consistently","Work-life balance is respected","Grievances are addressed promptly and fairly"]},
 {g:"Reporting authority and management",q:["I receive clear direction and constructive feedback","My reporting authority is open to suggestions and new ideas","Decisions affecting my work are communicated clearly","I am supported in my professional development"]}];

const DLBIZ=[
 {g:"A. Annual target, billing and collection",rows:[{k:"ba1",l:"Annual target (INR)"},{k:"ba2",l:"Total billing (INR)",of:"ba1",ofl:"of annual target"},{k:"ba3",l:"Total collection (INR)",of:"ba2",ofl:"of total billing"}]},
 {g:"B. Clients",rows:[{k:"bb1",l:"Repeat clients (no.)"},{k:"bb2",l:"Clients lost (no.)"}]},
 {g:"C. Team",rows:[{k:"bc1",l:"Team size (no.)"},{k:"bc2",l:"Potential leaders (no.)",of:"bc1",ofl:"of team"},{k:"bc3",l:"Satisfactory (no.)",of:"bc1",ofl:"of team"},{k:"bc4",l:"Below average (no.)",of:"bc1",ofl:"of team"}]},
 {g:"D. Projects delivered by quality",rows:[{k:"bd1",l:"High quality (no.)",of:"bdt",ofl:"of delivered"},{k:"bd2",l:"Medium quality (no.)",of:"bdt",ofl:"of delivered"},{k:"bd3",l:"Low quality (no.)",of:"bdt",ofl:"of delivered"},{k:"bdt",l:"Total projects delivered",total:["bd1","bd2","bd3"]}]}];

const CFG={
 DL:{label:"Design Lead",fbTitle:"DL FEEDBACK",p2:"PART 2 — PERSONAL DEVELOPMENT (LEADERSHIP)",
  kras:[
   {name:"Client Relationship Management",wt:25,items:["End-to-end ownership of client relationships and processes","Client retention, delight and repeat business generated","Client queries and perceptions handled promptly and well","No client escalations reaching Management"]},
   {name:"Execution, Delivery, Billing and Collections",wt:25,items:["Delivery flow charts and milestones prepared per contract","Weekly reviews with Design Coordination and Production teams","Hurdles anticipated, flagged and resolved proactively","Deliveries completed as per agreed timelines","Bills raised on time and client approvals obtained","Payments followed up till collection"]},
   {name:"Development of Design",wt:20,items:["Depth of understanding of client requirements and brief","Design quality: minimum 3 unique design features per project","Stage-wise internal approvals and client sign-offs taken","Rework avoided or minimised","Quality checklists applied before every issue"]},
   {name:"Team Performance",wt:10,items:["Team KRAs and objectives set with clarity of roles","Team retention, motivation, reward and recognition","Team cohesion and conflict resolution","Skill and knowledge development sessions organised"]},
   {name:"Contribution to Brand Building",wt:10,items:["Self and team participation in social media campaigns","Represents CPKA at events, exhibitions and awards"]},
   {name:"Special Charge",wt:10,items:["Material library of standard details created and updated","CAD/BIM standards (layers, blocks, CTP, border) established"]}],
  comp:{t:"Leadership and professional competencies",items:["Design vision and excellence","Technical depth and sound judgement","Strategic thinking and planning","Decision making under pressure","Commercial and contract awareness (fees, scope, risk)","Project and programme control across multiple projects","Risk anticipation and problem resolution","Innovation and continuous improvement","Codes, byelaws and authority process knowledge","Representing CPKA to clients, authorities and industry"]},
  behav:{t:"Leadership behaviours",items:["Leading by example and integrity","Communication and presence (clients, team, principals)","Mentoring and coaching of team members","Delegation and empowering the team","Accountability and ownership of outcomes","Collaboration across studios and departments","Conflict resolution and fairness","Adaptability and resilience under pressure","Initiative beyond the brief","Receptiveness to feedback from Principals"]},
  c:{t:"Core leadership responsibilities",note:"Client management, team management, quality checks and delivery",items:["Client management: relationship and expectation setting","Client escalation handling and issue resolution","Team management: allocation and workload balance","Team performance reviews, recognition and retention","Talent development: training and succession","Quality checks: QC before every issue","Adherence to CPKA drawing and CAD/BIM standards","Delivery and milestone management","Billing, collections and fee management","Consultant and vendor coordination","Business development and brand building"]},
  biz:DLBIZ,values:VALUES,
  attrs:["Design vision and quality ownership","Client relationship building","Business and commercial acumen","Team building and mentoring","Quality and standards ownership","Decision making and judgement","Delegation and empowering others","Strategic planning and foresight","Communication and presentation","Conflict resolution and fairness","Innovation and continuous improvement","Cross-studio coordination"],
  interests:["Studio / Design Direction Leadership","Business Development and Client Acquisition","Practice Management (fees, contracts, P&L)","Mentoring and Talent Development","Large-scale / Complex Projects","Sustainability and Research","Computational Design / Technical Innovation","Thought Leadership (talks, awards, publications)","Partnership / Principal Track"],
  train:["Leadership","Business","Client management","Design","Technical"],
  fb:[
   {g:"Role, authority and targets",q:["My role, authority and decision rights are clearly defined","I have enough autonomy to run my projects and teams","My targets (billing, collections, retention) are clear and realistic"]},
   {g:"Team and resources",q:["My teams are adequately staffed and skilled for my projects","I can hire, retain and reward my team effectively","Support from Accounts, HR and IT is timely"]},
   {g:"Office infrastructure",q:["I have the equipment, software and licenses I need","Workstation, internet and IT support are adequate","Office space and facilities support good work"]},
   {g:"Management and culture",q:["Management gives clear direction and timely decisions","Cross-studio collaboration and coordination work well","Good work is recognised and appreciated","The workplace is free from bullying, harassment and discrimination","My suggestions are listened to and acted upon"]},
   {g:"HR policies and growth",q:["Salary is paid on time","HR policies are clear and applied consistently","Work-life balance is respected","Grievances are addressed promptly and fairly","I have a clear path for my own growth and leadership development"]}],
  words:[["improve","One thing CPKA should improve"],["keep","One thing CPKA should continue doing"],["support","Support needed from Management"]]},
 DC:{label:"Design Coordinator",fbTitle:"DC FEEDBACK",p2:"PART 2 — PERSONAL DEVELOPMENT",
  kras:[
   {name:"Delivery",wt:45,items:["Works to delivery timelines set by the Design Lead","Coordination with client teams and in-house teams","Roadblocks flagged early and resolved","Client mails answered promptly (DL-approved)","Project correspondence and data kept per CPKA storage standards","QC checklists filled as given by Head"]},
   {name:"Design",wt:20,items:["Design tasks from the Design Lead executed well","Internal sign-offs and stage-wise client sign-offs taken","Rework avoided or minimised","Weekly and quarterly planning targets met"]},
   {name:"Quality Check",wt:20,items:["Team output quality-checked and internally signed before issue","Accuracy of deliverables","CPKA drawing standards and data storage followed"]},
   {name:"Team Development",wt:10,items:["Team performance monitored with periodic reviews","Training needs identified and training sessions attended","Unresolved issues escalated through proper channels"]},
   {name:"Contribution to Brand Building",wt:5,items:["Self and team participation in campaigns and office activities"]}],
  comp:{t:"Technical and professional competencies",items:STAFF_COMP},behav:{t:"Behavioural competencies",items:STAFF_BEHAV},
  c:{t:"Leave and attendance conduct",note:"Rated from the supervisor's experience",items:STAFF_CONDUCT},
  values:VALUES,attrs:STAFF_ATTRS,interests:STAFF_INTERESTS,train:STAFF_TRAIN,fb:STAFF_FB,
  words:[["improve","One thing CPKA should improve"],["keep","One thing CPKA should continue doing"]]},
 DP:{label:"Design Producer",fbTitle:"DP FEEDBACK",p2:"PART 2 — PERSONAL DEVELOPMENT",
  kras:[
   {name:"Delivery",wt:65,items:["Deliverables completed per given timelines","Coordination with in-house teams","Roadblocks flagged early and resolved","QC checklists filled as given by DL / DC","Weekly and quarterly planning targets met"]},
   {name:"Quality Check",wt:20,items:["Accuracy of deliverables","CPKA drawing standards and data storage followed"]},
   {name:"Training",wt:10,items:["Participates actively in training sessions","Suggests required trainings"]},
   {name:"Contribution to Brand Building",wt:5,items:["Participation in campaigns and office activities"]}],
  comp:{t:"Technical and professional competencies",items:STAFF_COMP},behav:{t:"Behavioural competencies",items:STAFF_BEHAV},
  c:{t:"Leave and attendance conduct",note:"Rated from the supervisor's experience",items:STAFF_CONDUCT},
  values:VALUES,attrs:STAFF_ATTRS,interests:STAFF_INTERESTS,train:STAFF_TRAIN,fb:STAFF_FB,
  words:[["improve","One thing CPKA should improve"],["keep","One thing CPKA should continue doing"]]}};
Object.keys(CFG).forEach(r=>{const c=CFG[r];c.fbq=[];c.fb.forEach((g,gi)=>g.q.forEach(q=>c.fbq.push({id:"f"+c.fbq.length,g:gi,q})));});
const ROLE_ORDER={DL:0,DC:1,DP:2};

/* ============================ HELPERS ============================ */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>{if(v===""||v==null)return null;const n=Number(String(v).replace(/,/g,""));return isNaN(n)?null:n;};
const r1=n=>Math.round(n*10)/10;
const fmt=n=>n==null?"–":(Math.round(n*10)/10).toLocaleString("en-IN");
const money=n=>n==null?"–":Number(n).toLocaleString("en-IN",{maximumFractionDigits:0});
const pct=(a,d)=>{a=num(a);d=num(d);return(a==null||d==null||d===0)?null:r1(a/d*100);};
const bandOf=t=>t==null?null:BANDS.find(b=>t>=b.min);
const tagHtml=b=>b?`<span class="tag ${b.key}">${esc(b.label)}</span>`:`<span class="tag na">Not scored</span>`;
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"x";
const avgOf=a=>{a=a.filter(x=>x!=null);return a.length?r1(a.reduce((x,y)=>x+y,0)/a.length):null;};
const ls={get(k){try{return localStorage.getItem(k);}catch(e){return null;}},set(k,v){try{localStorage.setItem(k,v);}catch(e){}},del(k){try{localStorage.removeItem(k);}catch(e){}}};
function periodOptions(){const y=new Date().getFullYear(),o=[];for(let yy=y;yy>=y-1;yy--){o.push([yy+"-H2","H2 "+yy+" (Jul–Dec)"]);o.push([yy+"-H1","H1 "+yy+" (Jan–Jun)"]);}return o;}
function defaultPeriod(){const d=new Date();return d.getFullYear()+(d.getMonth()>=6?"-H2":"-H1");}
function periodLabel(p){const m=/^(\d{4})-H([12])$/.exec(p||"");return m?("H"+m[2]+" "+m[1]):(p||"");}
const keyOf=(sid,per)=>sid+"__"+per;
const roleTag=r=>`<span class="rl rl-${r}">${r}</span>`;

/* ============================ STATE ============================ */
let db=null,userApi=null,dl=null,uid=null,isAdmin=false;
const store={people:[],evals:[],fbs:[],ident:[],ready:{}};
let staff=[],byId=new Map(),me=null,links={},delPending=null;
let tab="home",ev=null,fb=null,period=ls.get("cpka:period")||defaultPeriod();
const dash={period:"",team:"",dept:"",role:"",sort:"name",dir:"asc",open:null,openRec:null};

function rebuildStaff(){
  staff=[];
  store.people.forEach(p=>{
    staff.push({id:p.id,name:p.name,role:"DL",team:p.team||"",dept:p.dept||p.team||"",lead:null,leadName:"",dc:null,active:p.active!==false,exp:p.exp});
    (p.members||[]).forEach(m=>{const id=m.i||(p.id+"."+slug(m.n));
      staff.push({id,name:m.n,role:m.r,team:p.team||"",dept:p.dept||p.team||"",lead:p.id,leadName:p.name,dc:m.dc||null,active:p.active!==false&&m.a!==false,exp:m.e});});
  });
  byId=new Map(staff.map(s=>[s.id,s]));
  const row=store.ident.find(x=>x._uid===uid);
  me=row&&byId.get(row.personId)||null;
}
const teams=()=>Array.from(new Set(store.people.map(p=>p.team).filter(Boolean))).sort();
function reviewees(m){
  if(!m)return[];
  if(m.role==="DL")return staff.filter(s=>s.lead===m.id&&s.active);
  if(m.role==="DC")return staff.filter(s=>s.role==="DP"&&s.lead===m.lead&&s.active&&(!s.dc||s.dc===m.id));
  return[];
}
const canFill=sid=>{if(isAdmin)return true;if(!me)return false;return sid===me.id||reviewees(me).some(s=>s.id===sid);};

/* ============================ SCORING ============================ */
function calcEval(e,role){
  const cfg=CFG[role];
  const ks=cfg.kras.map((k,i)=>{
    const vals=k.items.map((_,j)=>num(e.r["k"+(i+1)+"e"+(j+1)])).filter(v=>v>0);
    const score=vals.length?r1(vals.reduce((a,b)=>a+b,0)/vals.length/5*100):null;
    return {score,wtd:score==null?null:Math.round(k.wt*score)/100,n:vals.length,of:k.items.length,wt:k.wt};});
  const any=ks.some(k=>k.score!=null);
  const total=any?Math.round(ks.reduce((a,k)=>a+(k.wtd||0),0)*100)/100:null;
  const av=(pre,n)=>{const v=[];for(let i=1;i<=n;i++){const x=num(e.r[pre+i]);if(x>0)v.push(x);}return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length*100)/100:null;};
  return {ks,total,band:bandOf(total)&&bandOf(total).key,rated:ks.reduce((a,k)=>a+k.n,0),of:ks.reduce((a,k)=>a+k.of,0),
    avgA:av("a",cfg.comp.items.length),avgB:av("b",cfg.behav.items.length),avgC:av("c",cfg.c.items.length)};
}
function bizVals(b){const o={};DLBIZ.forEach(g=>g.rows.forEach(r=>{
  if(r.total){let s=0,any=false;r.total.forEach(k=>{const v=num(b[k]);if(v!=null){s+=v;any=true;}});o[r.k]=any?s:null;}else o[r.k]=num(b[r.k]);}));return o;}
function bizPcts(b){const v=bizVals(b),o={};DLBIZ.forEach(g=>g.rows.forEach(r=>{if(r.of)o[r.k]=pct(v[r.k],v[r.of]);}));return o;}

/* ============================ SHELL ============================ */
function renderTabs(){
  const t=[["home","My forms"]];if(isAdmin)t.push(["dashboard","Dashboard"],["roster","Roster"]);
  const cur=(tab==="evaluate"||tab==="feedback")?"home":tab;
  $("#tabs").innerHTML=t.map(([k,l])=>`<button role="tab" data-tab="${k}" aria-selected="${k===cur}">${l}</button>`).join("");
}
function shell(){$("#main").innerHTML=["home","evaluate","feedback","dashboard","roster"].map(k=>`<section id="t-${k}" hidden></section>`).join("");}
function show(t){
  if((t==="dashboard"||t==="roster")&&!isAdmin)t="home";
  tab=t;renderTabs();
  ["home","evaluate","feedback","dashboard","roster"].forEach(k=>{const el=$("#t-"+k);if(el)el.hidden=(k!==t);});
  if(t==="home")renderHome();if(t==="dashboard")renderDash();if(t==="roster")renderRoster();
  try{if(["home","dashboard","roster"].includes(t))history.replaceState(null,"","#"+t);}catch(e){}
  window.scrollTo(0,0);
}

/* ============================ HOME ============================ */
function myRec(coll,sid,per){return store[coll].find(x=>x._uid===uid&&x.key===keyOf(sid,per))||null;}
function statusHtml(r){return r?`<span class="tag ex">Submitted ${esc((r.submittedAt||"").slice(0,10))}</span>`:`<span class="tag na">Not yet</span>`;}
function perSel(){return `<label class="f" style="min-width:200px">Review period<select id="h-period">${periodOptions().map(([v,l])=>`<option value="${v}"${v===period?" selected":""}>${l}</option>`).join("")}</select></label>`;}
function staffOptions(sel){
  const by={};staff.filter(s=>s.active).forEach(s=>{(by[s.team||"No team"]=by[s.team||"No team"]||[]).push(s);});
  return Object.keys(by).sort().map(t=>`<optgroup label="${esc(t)}">${by[t].sort((a,b)=>(ROLE_ORDER[a.role]-ROLE_ORDER[b.role])||a.name.localeCompare(b.name)).map(s=>`<option value="${esc(s.id)}"${s.id===sel?" selected":""}>${esc(s.name)} · ${s.role}</option>`).join("")}</optgroup>`).join("");
}
function renderHome(){
  const el=$("#t-home");
  if(!store.ready.people){el.innerHTML=`<div class="card empty">Loading…</div>`;return;}
  let h=`<div class="stack">`;
  if(!me){
    if(!isAdmin)h+=`<div class="card"><h2>Link not recognised</h2><p class="muted">This personal link is not linked to anyone on the roster. Ask HR for your link.</p></div>`;
    }else{
    h+=`<div class="card" style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div><div class="muted small">Signed in as</div><h2 style="margin:0">${esc(me.name)} ${roleTag(me.role)}</h2><div class="muted small">${esc(ROLE_LABEL[me.role])} · ${esc(me.team)}${me.leadName?" · reports to "+esc(me.leadName):""}</div></div>
     <div style="margin-left:auto;display:flex;gap:12px;align-items:end;flex-wrap:wrap">${perSel()}</div></div>`;
    const se=myRec("evals",me.id,period),sf=myRec("fbs",me.id,period);
    h+=`<div class="grid2"><div class="card"><h3>Your self-evaluation</h3><p class="muted small" style="margin:4px 0 10px">Parts 1 and 2 for ${esc(periodLabel(period))}.</p><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${statusHtml(se)}<button class="btn sm" data-fill="ev:${esc(me.id)}">${se?"Open and edit":"Start"}</button></div></div>
     <div class="card"><h3>Your ${me.role} feedback</h3><p class="muted small" style="margin:4px 0 10px">Part 3 for ${esc(periodLabel(period))}.</p><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${statusHtml(sf)}<button class="btn sm" data-fill="fb:${esc(me.id)}">${sf?"Open and edit":"Start"}</button></div></div></div>`;
    const rv=reviewees(me).sort((x,y)=>(ROLE_ORDER[x.role]-ROLE_ORDER[y.role])||x.name.localeCompare(y.name));
    const done=rv.filter(s=>myRec("evals",s.id,period)).length;
    h+=`<div class="card"><h3>Who you can fill forms for</h3><p class="muted small" style="margin:4px 0 0">${rv.length?`Only yourself${me.role==="DL"?", your Design Coordinators and your Design Producers":", and the Design Producers of your team"} appear here. ${done} of ${rv.length} team evaluations submitted for ${esc(periodLabel(period))}.`:"You fill your own forms only."}</p>
     <div class="picker" style="margin-top:12px"><label class="f">Person<select id="fp-pick">${[me].concat(rv).map(s=>`<option value="${esc(s.id)}">${esc(s.name)} · ${s.role}${s.id===me.id?" (you)":""}</option>`).join("")}</select></label>
     <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn sm" id="fp-ev">Open evaluation</button></div></div></div>`;
    if(rv.length)h+=`<div class="scroll"><table class="tbl"><thead><tr><th>Name</th><th>Role</th><th>Your evaluation</th><th></th></tr></thead><tbody>${rv.map(s=>{const r=myRec("evals",s.id,period);return `<tr><td>${esc(s.name)}</td><td>${roleTag(s.role)}</td><td>${statusHtml(r)}</td><td><button class="btn ghost sm" data-fill="ev:${esc(s.id)}">${r?"Open and edit":"Start"}</button></td></tr>`;}).join("")}</tbody></table></div>`;
  }
  if(isAdmin){
    h+=`<details class="card"${me?"":" open"}><summary style="cursor:pointer"><b>Management: fill on behalf of anyone</b></summary><p class="muted small" style="margin:8px 0 10px">The record is marked as filled by you.</p>
     <div class="picker"><label class="f">Person<select id="ad-pick"><option value="">Select…</option>${staffOptions("")}</select></label>${me?"":perSel()}
     <div style="display:flex;gap:8px"><button class="btn sm" id="ad-ev">Evaluation</button><button class="btn ghost sm" id="ad-fb">Feedback</button></div></div></details>`;
  }
  el.innerHTML=h+`</div>`;
}
/* ============================ EVALUATE ============================ */
function newEval(sid,per){return {personId:sid,period:per,r:{},c:{},b:{},bc:{},values:[],attrs:{},interests:[],interestOther:"",growth:"",dev:[{t:"",train:[],time:""},{t:"",train:[],time:""},{t:"",train:[],time:""}],overall:"",recommend:""};}
function openEval(sid){
  if(!canFill(sid)){return;}
  const per=period,key=keyOf(sid,per),dk="cpka:ev:"+(me?me.id:"admin")+":"+key;
  let rec=null,note="";
  const draft=ls.get(dk);
  if(draft){try{rec=JSON.parse(draft);note="Draft restored from this device.";}catch(e){}}
  if(!rec){const s=myRec("evals",sid,per);if(s){rec=JSON.parse(JSON.stringify(s));note="You submitted this earlier. Submitting again replaces it.";}}
  ev=rec||newEval(sid,per);ev.personId=sid;ev.period=per;ev.dev=ev.dev||newEval().dev;ev._dk=dk;
  show("evaluate");renderEvalForm(note);
}
function scaleHtml(name,cur,n){let h=`<div class="scale" role="radiogroup" aria-label="Rating">`;for(let i=1;i<=n;i++)h+=`<label class="pill" title="${esc(RATING[i-1])}"><input type="radio" name="${name}" value="${i}" data-r="${name}"${String(cur)===String(i)?" checked":""}><span>${i}</span></label>`;return h+`</div>`;}
function ratedRows(prefix,items){return items.map((l,i)=>{const k=prefix+(i+1);return `<div class="row"><div class="lbl">${esc(l)}</div>${scaleHtml(k,ev.r[k],5)}<textarea rows="1" data-c="${k}" placeholder="Evidence / comment" aria-label="Comment on ${esc(l)}">${esc(ev.c[k]||"")}</textarea></div>`;}).join("");}
const LEGEND=`<p class="legend">${RATING.map((r,i)=>`<span><b>${i+1}</b> ${r}</span>`).join("")}</p>`;
function renderEvalForm(note){
  const s=byId.get(ev.personId);if(!s){$("#t-evaluate").innerHTML=`<div class="card empty">This person is no longer on the roster.</div>`;return;}
  const cfg=CFG[s.role],self=me&&me.id===s.id;
  let h=`<div class="role-${s.role}" data-role="${s.role}"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px"><button class="btn ghost sm" data-back="1">← My forms</button></div>
   <div class="card"><div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap"><h2 style="margin:0">${esc(s.name)}</h2>${roleTag(s.role)}<span class="muted">${esc(cfg.label)} · ${esc(s.team)}${s.leadName?" · reports to "+esc(s.leadName):""} · ${esc(periodLabel(ev.period))}</span></div>
   <p class="muted small" style="margin:8px 0 0">${self?"Self-evaluation: you are rating your own work.":"You are filling this evaluation as the reviewer."} Click a number for each line. Scores, weighted totals and percentages calculate as you go. Only HR and Principals can see submitted forms.</p>
   ${isAdmin||!me?`<label class="f" style="margin-top:10px;max-width:360px">Filled by (your name)<input type="text" id="ev-evaluator" value="${esc(ls.get("cpka:evaluator")||"")}" placeholder="Name of the person filling this"></label>`:""}</div>`;
  if(note)h+=`<div class="msg info">${esc(note)}</div>`;
  h+=`<div class="partband">PART 1 — KRA ASSESSMENT</div>${LEGEND}`;
  cfg.kras.forEach((k,ki)=>{h+=`<div class="kra"><div class="kh"><h3>${ki+1}. ${esc(k.name)}</h3><span class="w">Weight ${k.wt}</span><span class="sc" id="ks-${ki}"></span></div>${ratedRows("k"+(ki+1)+"e",k.items)}</div>`;});
  h+=`<div class="partband p2">${esc(cfg.p2)}</div>`;
  const secs=["comp","behav","c"];if(cfg.biz)secs.push("biz");secs.push("values","plan","overall");
  const L="ABCDEFGH";let n=0;
  const sec=(title,body,note)=>{const code="2"+L[n++];return `<div class="sec"><header><span class="code">${code}</span><h3>${esc(title)}</h3>${note?`<span class="muted small">${esc(note)}</span>`:""}</header>${body}</div>`;};
  secs.forEach(k=>{
    if(k==="comp")h+=sec(cfg.comp.t,LEGEND+`<div class="kra">${ratedRows("a",cfg.comp.items)}</div>`);
    else if(k==="behav")h+=sec(cfg.behav.t,LEGEND+`<div class="kra">${ratedRows("b",cfg.behav.items)}</div>`);
    else if(k==="c")h+=sec(cfg.c.t,LEGEND+`<div class="kra">${ratedRows("c",cfg.c.items)}</div>`,cfg.c.note);
    else if(k==="biz"){
      let bz=`<p class="muted small" style="margin:0 0 8px">Enter figures only. Percentages and totals calculate automatically. Money in INR; commas are fine. Quality guide: High = client-satisfied, minimal rework. Medium = acceptable, some rework. Low = major rework, delay or dispute.</p><div class="scroll"><table class="tbl biz"><thead><tr><th>Metric</th><th class="n" style="width:130px">Figure</th><th class="n" style="width:110px">Percent</th><th style="min-width:200px">Comments / names</th></tr></thead><tbody>`;
      DLBIZ.forEach(g=>{bz+=`<tr class="g"><td colspan="4">${esc(g.g)}</td></tr>`;g.rows.forEach(r=>{
        const figure=r.total?`<span class="calc" id="bz-${r.k}"></span>`:`<input type="text" inputmode="decimal" data-b="${r.k}" value="${esc(ev.b[r.k]||"")}" aria-label="${esc(r.l)}">`;
        const pc=r.of?`<span class="calc" id="bp-${r.k}" title="${esc(r.ofl)}"></span><span class="muted small" style="display:block;text-align:right">${esc(r.ofl)}</span>`:"";
        bz+=`<tr><td>${esc(r.l)}</td><td class="n">${figure}</td><td class="n">${pc}</td><td class="cm"><textarea rows="1" data-bc="${r.k}" aria-label="Comment on ${esc(r.l)}">${esc(ev.bc[r.k]||"")}</textarea></td></tr>`;});});
      h+=sec("Business performance and targets",bz+`</tbody></table></div>`);
    }
    else if(k==="values")h+=sec("CPKA core values demonstrated",`<div class="chips">${cfg.values.map((v,i)=>`<label class="chip"><input type="checkbox" data-v="${i}"${ev.values.includes(i)?" checked":""}><span>${esc(v)}</span></label>`).join("")}</div>`,"Tick all that apply");
    else if(k==="plan"){
      let at=`<div class="card"><div class="attr"><b class="small muted">ATTRIBUTE</b><b class="small muted">STRENGTH</b><b class="small muted">IMPROVE</b>`;
      cfg.attrs.forEach((a,i)=>{const cur=ev.attrs[i];at+=`<span>${esc(a)}</span><label class="chip"><input type="checkbox" data-at="${i}" data-kind="s"${cur==="s"?" checked":""}><span>Strength</span></label><label class="chip"><input type="checkbox" data-at="${i}" data-kind="i"${cur==="i"?" checked":""}><span>Improve</span></label>`;});
      at+=`</div></div>`;
      const it=`<div class="chips" style="margin-top:10px">${cfg.interests.map((v,i)=>`<label class="chip"><input type="checkbox" data-int="${i}"${ev.interests.includes(i)?" checked":""}><span>${esc(v)}</span></label>`).join("")}</div><label class="f" style="margin-top:8px">Other interest<input type="text" data-intother value="${esc(ev.interestOther||"")}"></label>`;
      const gr=`<div class="chips" style="margin-top:10px">${Object.entries(GROWTH).map(([g,l])=>`<label class="chip"><input type="radio" name="growth" data-growth="${g}"${ev.growth===g?" checked":""}><span>${esc(l)}</span></label>`).join("")}</div>`;
      let dv=`<div class="stack" style="margin-top:10px">`;
      ev.dev.forEach((d,i)=>{dv+=`<div class="card"><label class="f">Development priority ${i+1}<input type="text" data-devt="${i}" value="${esc(d.t||"")}"></label>
        <div class="chips" style="margin-top:8px">${cfg.train.map((t,j)=>`<label class="chip"><input type="checkbox" data-devtr="${i}:${j}"${(d.train||[]).includes(j)?" checked":""}><span>${esc(t)}</span></label>`).join("")}</div>
        <div class="chips" style="margin-top:8px">${TIMES.map((t,j)=>`<label class="chip"><input type="radio" name="devtime${i}" data-devtl="${i}:${j}"${d.time===String(j)?" checked":""}><span>${esc(t)}</span></label>`).join("")}</div></div>`;});
      dv+=`</div>`;
      h+=sec("Strengths, interests and development plan",at+`<h3 style="margin-top:16px">Interests and aspirations</h3>`+it+`<h3 style="margin-top:16px">Growth and potential</h3>`+gr+`<h3 style="margin-top:16px">Development plan</h3>`+dv);
    }
    else if(k==="overall")h+=sec("Overall rating and recommendation",`<div class="card"><h3>Overall rating</h3><div class="chips" style="margin:8px 0 14px">${[5,4,3,2,1].map(x=>`<label class="chip"><input type="radio" name="overall" data-overall="${x}"${String(ev.overall)===String(x)?" checked":""}><span>${x} · ${OVERALL[x]}</span></label>`).join("")}</div><h3>Recommendation</h3><div class="chips" style="margin-top:8px">${Object.entries(RECS).map(([rk,l])=>`<label class="chip"><input type="radio" name="recommend" data-rec="${rk}"${ev.recommend===rk?" checked":""}><span>${esc(l)}</span></label>`).join("")}</div></div>`);
  });
  h+=`<div class="sticky" id="ev-bar"><div><div class="lab">KRA total</div><div class="big" id="b-total">–</div></div><div><div class="lab">Band</div><div id="b-band">–</div></div><div><div class="lab">Rated</div><div id="b-rated" class="small">–</div></div>
   <div style="margin-left:auto;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn" id="ev-submit">Submit evaluation</button></div></div><div id="ev-status"></div></div>`;
  $("#t-evaluate").innerHTML=h;updateEvalLive();
}
function updateEvalLive(){
  if(!ev)return;const s=byId.get(ev.personId);if(!s)return;const c=calcEval(ev,s.role);
  c.ks.forEach((k,i)=>{const e=$("#ks-"+i);if(e)e.innerHTML=k.score==null?"Not rated yet":`Score <b>${k.score}</b> · weighted <b>${k.wtd}</b> of ${k.wt}`;});
  $("#b-total").textContent=c.total==null?"–":c.total+" / 100";$("#b-band").innerHTML=tagHtml(bandOf(c.total));$("#b-rated").textContent=c.rated+" of "+c.of+" KRA lines";
  if(CFG[s.role].biz){const v=bizVals(ev.b),p=bizPcts(ev.b);
    Object.keys(v).forEach(k=>{const e=$("#bz-"+k);if(e)e.textContent=v[k]==null?"":money(v[k]);});
    Object.keys(p).forEach(k=>{const e=$("#bp-"+k);if(e)e.textContent=p[k]==null?"":p[k]+"%";});}
}
let draftTimer=null;
function saveDraft(kind){clearTimeout(draftTimer);draftTimer=setTimeout(()=>{if(kind==="ev"&&ev)ls.set(ev._dk,JSON.stringify(ev));if(kind==="fb"&&fb)ls.set(fb._dk,JSON.stringify(fb));},500);}
function onEvalField(e){
  const t=e.target;if(!ev||!t.closest("#t-evaluate"))return;const d=t.dataset;
  if(d.r!==undefined&&e.type==="change")ev.r[d.r]=t.value;
  else if(d.c!==undefined)ev.c[d.c]=t.value;
  else if(d.b!==undefined)ev.b[d.b]=t.value;
  else if(d.bc!==undefined)ev.bc[d.bc]=t.value;
  else if(d.v!==undefined&&e.type==="change"){const i=+d.v;ev.values=ev.values.filter(x=>x!==i);if(t.checked)ev.values.push(i);}
  else if(d.at!==undefined&&e.type==="change"){const i=d.at;if(t.checked){ev.attrs[i]=d.kind;$$(`[data-at="${i}"]`).forEach(x=>{if(x!==t)x.checked=false;});}else if(ev.attrs[i]===d.kind)delete ev.attrs[i];}
  else if(d.int!==undefined&&e.type==="change"){const i=+d.int;ev.interests=ev.interests.filter(x=>x!==i);if(t.checked)ev.interests.push(i);}
  else if(d.intother!==undefined)ev.interestOther=t.value;
  else if(d.growth!==undefined&&e.type==="change")ev.growth=d.growth;
  else if(d.devt!==undefined)ev.dev[+d.devt].t=t.value;
  else if(d.devtr!==undefined&&e.type==="change"){const[i,j]=d.devtr.split(":").map(Number);const a=ev.dev[i].train||[];ev.dev[i].train=a.filter(x=>x!==j);if(t.checked)ev.dev[i].train.push(j);}
  else if(d.devtl!==undefined&&e.type==="change"){const[i,j]=d.devtl.split(":").map(Number);ev.dev[i].time=String(j);}
  else if(d.overall!==undefined&&e.type==="change")ev.overall=d.overall;
  else if(d.rec!==undefined&&e.type==="change")ev.recommend=d.rec;
  else return;
  updateEvalLive();saveDraft("ev");
}
function filler(){const inp=$("#ev-evaluator")||$("#fb-filler");const typed=inp?(inp.value||"").trim():"";return {name:me&&!isAdmin?me.name:(typed||(me?me.name:"")),id:me?me.id:"admin"};}
async function saveItem(coll,rec){
  if(!db||!uid)throw {message:"Not connected to the shared database."};
  const ref=db.doc(coll+"/"+uid);const snap=await ref.get();
  const cur=snap.exists?(snap.data()||{}):{};
  const items=Object.assign({},cur.items||{});items[rec.key]=rec;
  await ref.set({uid,items});
}
async function submitEval(){
  const status=$("#ev-status"),btn=$("#ev-submit");const s=byId.get(ev.personId);
  const f=filler(),c=calcEval(ev,s.role),problems=[];
  if(!f.name)problems.push("Enter your name in 'Filled by'.");
  if(c.rated<c.of)problems.push("Rate every KRA line ("+(c.of-c.rated)+" still blank).");
  if(!canFill(s.id))problems.push("You are not set up to fill this form.");
  if(problems.length){status.innerHTML=`<div class="msg err">${problems.map(esc).join("<br>")}</div>`;return;}
  btn.disabled=true;status.innerHTML=`<div class="msg info">Saving…</div>`;
  if($("#ev-evaluator"))ls.set("cpka:evaluator",f.name);
  const rec=Object.assign({},JSON.parse(JSON.stringify(ev)),{
    personName:s.name,role:s.role,team:s.team,leadId:s.lead||s.id,leadName:s.leadName||s.name,
    kind:(me&&me.id===s.id)?"self":"review",filledBy:f.id,filledByName:f.name,evaluator:f.name,
    calc:{total:c.total,band:c.band,kra:c.ks.map(k=>({score:k.score,wtd:k.wtd,wt:k.wt})),avgComp:c.avgA,avgBehav:c.avgB,avgResp:c.avgC},
    submittedAt:new Date().toISOString()});
  delete rec._dk;rec.key=keyOf(s.id,ev.period);
  if(CFG[s.role].biz){rec.bizVals=bizVals(ev.b);rec.bizPct=bizPcts(ev.b);}
  try{await saveItem("evaluations",rec);ls.del(ev._dk);status.innerHTML=`<div class="msg ok">Submitted for ${esc(s.name)}, ${esc(periodLabel(rec.period))}. KRA total ${rec.calc.total} · ${esc((bandOf(rec.calc.total)||{}).label||"")}. You can open it again to edit and resubmit.</div>`;}
  catch(err){status.innerHTML=`<div class="msg err">Could not save: ${esc(err&&err.message||err)}. Your entries are kept as a draft on this device.</div>`;}
  btn.disabled=false;
}

/* ============================ FEEDBACK ============================ */
function openFb(sid){
  const s=byId.get(sid);if(!s)return;if(!isAdmin&&!(me&&me.id===sid))return;
  const per=period,key=keyOf(sid,per),dk="cpka:fb:"+(me?me.id:"admin")+":"+key;
  let rec=null,note="";const draft=ls.get(dk);
  if(draft){try{rec=JSON.parse(draft);note="Draft restored from this device.";}catch(e){}}
  if(!rec){const x=myRec("fbs",sid,per);if(x){rec=JSON.parse(JSON.stringify(x));note="You submitted this earlier. Submitting again replaces it.";}}
  fb=rec||{personId:sid,period:per,a:{},improve:"",keep:"",support:""};fb.personId=sid;fb.period=per;fb._dk=dk;
  show("feedback");renderFbForm(note);
}
function fbScale(name,cur){let h=`<div class="scale" role="radiogroup">`;for(let i=1;i<=4;i++)h+=`<label class="pill s4" title="${AGREE[i-1]}"><input type="radio" name="${name}" value="${i}" data-fb="${name}"${String(cur)===String(i)?" checked":""}><span>${i}</span></label>`;return h+`</div>`;}
function renderFbForm(note){
  const s=byId.get(fb.personId),cfg=CFG[s.role];
  let h=`<div class="role-${s.role}" data-role="${s.role}"><div style="margin-bottom:12px"><button class="btn ghost sm" data-back="1">← My forms</button></div>
   <div class="card"><div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap"><h2 style="margin:0">${esc(s.name)}</h2>${roleTag(s.role)}<span class="muted">${esc(s.team)} · ${esc(periodLabel(fb.period))}</span></div>
   <p class="muted small" style="margin:8px 0 0">Your answers go to HR and Principals only, and are named so that follow-up is possible.</p>
   ${isAdmin&&!(me&&me.id===s.id)?`<label class="f" style="margin-top:10px;max-width:360px">Filled by (your name)<input type="text" id="fb-filler" value="${esc(ls.get("cpka:evaluator")||"")}"></label>`:""}</div>
   ${note?`<div class="msg info">${esc(note)}</div>`:""}
   <div class="partband p3">PART 3 — ${esc(cfg.fbTitle)}</div><p class="legend">${AGREE.map((r,i)=>`<span><b>${i+1}</b> ${r}</span>`).join("")}</p>`;
  cfg.fb.forEach((g,gi)=>{h+=`<div class="kra"><div class="kh"><h3>${esc(g.g)}</h3></div>`;cfg.fbq.filter(q=>q.g===gi).forEach(q=>{h+=`<div class="row" style="grid-template-columns:minmax(0,1fr) auto"><div class="lbl">${esc(q.q)}</div>${fbScale(q.id,fb.a[q.id])}</div>`;});h+=`</div>`;});
  h+=`<div class="card" style="margin-top:14px"><div class="stack">${cfg.words.map(([k,l])=>`<label class="f">${esc(l)}<textarea rows="2" data-fbt="${k}">${esc(fb[k]||"")}</textarea></label>`).join("")}</div></div>
   <div class="sticky"><div><div class="lab">Answered</div><div class="big" id="fb-count">0 / ${cfg.fbq.length}</div></div><div style="margin-left:auto"><button class="btn" id="fb-submit">Submit feedback</button></div></div><div id="fb-status"></div></div>`;
  $("#t-feedback").innerHTML=h;updateFbLive();
}
function updateFbLive(){const s=byId.get(fb.personId),q=CFG[s.role].fbq;const e=$("#fb-count");if(e)e.textContent=q.filter(x=>fb.a[x.id]).length+" / "+q.length;}
function onFbField(e){
  const t=e.target;if(!fb||!t.closest("#t-feedback"))return;
  if(t.dataset.fb!==undefined&&e.type==="change")fb.a[t.dataset.fb]=t.value;
  else if(t.dataset.fbt!==undefined)fb[t.dataset.fbt]=t.value;else return;
  updateFbLive();saveDraft("fb");
}
async function submitFb(){
  const st=$("#fb-status"),btn=$("#fb-submit");const s=byId.get(fb.personId),q=CFG[s.role].fbq;
  const missing=q.filter(x=>!fb.a[x.id]).length;
  if(missing){st.innerHTML=`<div class="msg err">Answer every statement (${missing} still blank).</div>`;return;}
  const f=filler();
  const rec=Object.assign({},JSON.parse(JSON.stringify(fb)),{personName:s.name,role:s.role,team:s.team,leadId:s.lead||s.id,filledBy:f.id,filledByName:f.name,key:keyOf(fb.personId,fb.period),submittedAt:new Date().toISOString()});
  delete rec._dk;
  btn.disabled=true;st.innerHTML=`<div class="msg info">Saving…</div>`;
  try{await saveItem("feedback",rec);ls.del(fb._dk);st.innerHTML=`<div class="msg ok">Feedback submitted for ${esc(periodLabel(rec.period))}. Thank you.</div>`;}
  catch(err){st.innerHTML=`<div class="msg err">Could not save: ${esc(err&&err.message||err)}. Your answers are kept as a draft on this device.</div>`;}
  btn.disabled=false;
}

/* ============================ ROSTER (admin) ============================ */
const memAct=p=>(p.members||[]).filter(m=>m.a!==false);
function renderRoster(){
  const rows=store.people.slice().sort((a,b)=>(a.dept||a.team||"").localeCompare(b.dept||b.team||"")||(a.name||"").localeCompare(b.name||""));
  const dlist=teams().map(t=>`<option value="${esc(t)}">`).join("");
  const claimed=new Set(store.ident.map(x=>x.personId));
  const totalStaff=rows.filter(p=>p.active!==false).reduce((a,p)=>a+memAct(p).length,0);
  const keep=$$("#t-roster details[open]").map(x=>x.dataset.dl);
  let cards="",last=null;
  rows.forEach(p=>{
    const dpt=p.dept||p.team||"";if(dpt!==last){last=dpt;cards+=`<h3 style="margin:18px 0 8px">${esc(dpt||"No department")}</h3>`;}
    const ms=(p.members||[]).map((m,i)=>Object.assign({idx:i},m,{i:m.i||(p.id+"."+slug(m.n))}));
    const dcs=ms.filter(m=>m.r==="DC"&&m.a!==false);
    const dc=dcs.length,dp=ms.filter(m=>m.r==="DP"&&m.a!==false).length;
    const list=ms.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Name</th><th>Role</th><th class="n">Yrs</th><th>Reviewed by (DP)</th><th>Opened link</th><th></th></tr></thead><tbody>${ms.map(m=>`<tr${m.a===false?' style="opacity:.5"':""}><td>${esc(m.n)}</td><td>${roleTag(m.r)}</td><td class="n">${m.e==null?"–":esc(m.e)}</td>
      <td>${m.r==="DP"?`<select data-dcsel="${esc(p.id)}:${m.idx}" aria-label="Coordinator for ${esc(m.n)}"><option value="">Any DC in team</option>${dcs.map(d=>`<option value="${esc(d.i)}"${m.dc===d.i?" selected":""}>${esc(d.n)}</option>`).join("")}</select>`:"–"}</td>
      <td>${claimed.has(m.i)?"✓":""}</td><td style="white-space:nowrap"><button class="btn ghost sm" data-copylink="${esc(m.i)}">Copy link</button> <button class="btn ghost sm" data-togm="${esc(p.id)}:${m.idx}">${m.a===false?"Reactivate":"Make inactive"}</button> <button class="btn ghost sm" data-delm="${esc(p.id)}:${m.idx}">Remove</button></td></tr>`).join("")}</tbody></table></div>`:`<p class="muted small" style="margin:8px 0">No team members yet.</p>`;
    cards+=`<details class="card" data-dl="${esc(p.id)}" style="margin-bottom:10px"${keep.includes(p.id)?" open":""}><summary style="cursor:pointer;display:flex;gap:10px;align-items:baseline;flex-wrap:wrap"><b>${esc(p.name)}</b>${roleTag("DL")}<span class="muted small">${esc(p.team||"")}</span>${claimed.has(p.id)?'<span class="muted small">✓ opened link</span>':""}${p.active===false?'<span class="tag na">Inactive</span>':""}<span class="muted small">${dc} coordinator${dc===1?"":"s"} · ${dp} producer${dp===1?"":"s"}</span><span style="margin-left:auto"><button class="btn ghost sm" data-copylink="${esc(p.id)}">Copy link</button> <button class="btn ghost sm" data-toggle="${esc(p.id)}">${p.active===false?"Reactivate":"Make inactive"}</button></span></summary>
     <div style="margin-top:10px">${list}<div class="picker" style="margin-top:10px"><label class="f">Add team member<input type="text" id="am-n-${esc(p.id)}" placeholder="Name"></label>
      <label class="f">Role<select id="am-r-${esc(p.id)}"><option value="DC">Design Coordinator</option><option value="DP">Design Producer</option></select></label><div><button class="btn sm" data-addm="${esc(p.id)}">Add</button></div></div></div></details>`;
  });
  $("#t-roster").innerHTML=`<div class="stack"><div><h2>Roster</h2><p class="muted" style="margin:0">${rows.length} Design Leads leading ${totalStaff} coordinators and producers. Each Design Lead fills their own form and those of their coordinators and producers. Coordinators fill their producers' forms. A producer can be tied to one coordinator under "Reviewed by"; otherwise any coordinator in the team can fill it. A tick means that person has opened their personal link at least once.</p></div>
   <div class="card"><h3>Personal links</h3><p class="muted small" style="margin:4px 0 10px">Each person fills their forms through their own private link. Download the list and send each person only their own link. Anyone who has a link can fill forms as that person, so treat it like a password.</p><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="lk-dl">Download all links (CSV)</button></div></div>
   <div class="card"><div class="picker"><label class="f">New Design Lead<input type="text" id="rs-name"></label><label class="f">Team name (for example Amit Arya Architecture)<input type="text" id="rs-team" list="rs-teams"><datalist id="rs-teams">${dlist}</datalist></label><div><button class="btn" id="rs-add">Add Design Lead</button></div></div><div id="rs-msg"></div></div>
   ${rows.length?cards:`<div class="card empty">No one on the roster yet.</div>`}</div>`;
}
async function memberUpdate(id,fn){
  const p=store.people.find(x=>x.id===id);if(!p)return;
  const ms=(p.members||[]).map(m=>Object.assign({},m,{i:m.i||(p.id+"."+slug(m.n))}));fn(ms);
  try{await db.doc("people/"+id).update({members:ms});}catch(e){const m=$("#rs-msg");if(m)m.innerHTML=`<div class="msg err">Could not save: ${esc(e&&e.message||e)}</div>`;}
}
function addMember(id){const n=($("#am-n-"+id).value||"").trim(),r=$("#am-r-"+id).value;if(!n)return;memberUpdate(id,ms=>ms.push({i:id+"."+slug(n)+"-"+Date.now().toString(36),n,r,e:null,a:true}));}
async function addPerson(){
  const name=($("#rs-name").value||"").trim(),team=($("#rs-team").value||"").trim(),m=$("#rs-msg");
  if(!name||!team){m.innerHTML=`<div class="msg err">Enter a name and a team.</div>`;return;}
  const id=slug(name)+"-"+Date.now().toString(36);
  try{await db.doc("people/"+id).set({name,team,dept:team.replace(name,"").trim()||team,role:"DL",active:true,members:[]});m.innerHTML=`<div class="msg ok">Added ${esc(name)}.</div>`;$("#rs-name").value="";}
  catch(e){m.innerHTML=`<div class="msg err">Could not add: ${esc(e&&e.message||e)}</div>`;}
}
async function togglePerson(id){const p=store.people.find(x=>x.id===id);if(!p)return;try{await db.doc("people/"+id).update({active:p.active===false});}catch(e){const m=$("#rs-msg");if(m)m.innerHTML=`<div class="msg err">${esc(e&&e.message||e)}</div>`;}}

/* ============================ DASHBOARD (admin) ============================ */
function allPeriods(){return Array.from(new Set(store.evals.map(x=>x.period).concat(store.fbs.map(x=>x.period)))).sort().reverse();}
function dData(){
  const per=dash.period||allPeriods()[0]||defaultPeriod();
  const people=staff.filter(s=>s.active&&(!dash.dept||s.dept===dash.dept)&&(!dash.team||s.team===dash.team)&&(!dash.role||s.role===dash.role));
  const ids=new Set(people.map(s=>s.id));
  const evs=store.evals.filter(r=>r.period===per&&ids.has(r.personId)),fbs=store.fbs.filter(r=>r.period===per&&ids.has(r.personId));
  const by={};
  const latest=(a)=>a.slice().sort((x,y)=>String(y.submittedAt).localeCompare(String(x.submittedAt)))[0]||null;
  people.forEach(s=>{
    const mine=evs.filter(r=>r.personId===s.id);
    const self=latest(mine.filter(r=>r.kind==="self")),rev=mine.filter(r=>r.kind!=="self");
    const st=self&&self.calc?self.calc.total:null,rt=avgOf(rev.map(r=>r.calc&&r.calc.total));
    const last=latest(rev)||self;
    by[s.id]={s,self,rev,st,rt,prim:rt!=null?rt:st,last,has:!!(self||rev.length),fb:!!fbs.some(r=>r.personId===s.id)};
  });
  return {per,people,evs,fbs,by};
}
function stack(parts){const t=parts.reduce((a,p)=>a+(p.v||0),0);return t?`<div class="bar" title="${parts.map(p=>p.l+": "+p.v).join(" · ")}">${parts.map(p=>p.v?`<i class="${p.c}" style="width:${p.v/t*100}%"></i>`:"").join("")}</div>`:`<span class="muted">–</span>`;}
function sumBiz(recs){
  const s={ba1:0,ba2:0,ba3:0,bb1:0,bb2:0,bc1:0,bc2:0,bc3:0,bc4:0,bd1:0,bd2:0,bd3:0,bdt:0},seen={};
  recs.forEach(r=>{const v=r.bizVals;if(!v)return;Object.keys(s).forEach(k=>{if(v[k]!=null){s[k]+=v[k];seen[k]=true;}});});
  Object.keys(s).forEach(k=>{if(!seen[k])s[k]=null;});return s;
}
function renderDash(){
  const el=$("#t-dashboard");
  if(!dash.period)dash.period=allPeriods()[0]||defaultPeriod();
  const d=dData(),P=d.people,B=d.by;
  const periods=allPeriods(),pOpts=(periods.length?periods:[defaultPeriod()]).map(p=>`<option value="${p}"${p===d.per?" selected":""}>${esc(periodLabel(p))}</option>`).join("");
  const depts=Array.from(new Set(store.people.map(p=>p.dept||p.team).filter(Boolean))).sort();
  const dOpts=`<option value="">All departments</option>`+depts.map(t=>`<option${t===dash.dept?" selected":""}>${esc(t)}</option>`).join("");
  const tOpts=`<option value="">All teams</option>`+teams().filter(t=>!dash.dept||(store.people.find(p=>p.team===t)||{}).dept===dash.dept).map(t=>`<option${t===dash.team?" selected":""}>${esc(t)}</option>`).join("");
  const rOpts=[["","All roles"],["DL","Design Leads"],["DC","Design Coordinators"],["DP","Design Producers"]].map(([v,l])=>`<option value="${v}"${v===dash.role?" selected":""}>${l}</option>`).join("");
  const N=P.length,selfDone=P.filter(s=>B[s.id].self).length;
  const needRev=P.filter(s=>s.role!=="DL"),revDone=needRev.filter(s=>B[s.id].rev.length).length;
  const fbDone=P.filter(s=>B[s.id].fb).length;
  const primRecs=P.map(s=>B[s.id].last).filter(Boolean);
  const cnt=k=>primRecs.filter(r=>r.recommend===k).length;
  const sAvg=avgOf(P.map(s=>B[s.id].st)),rAvg=avgOf(P.map(s=>B[s.id].rt));
  let h=`<div class="stack"><div><h2>Dashboard</h2><p class="muted" style="margin:0">Live from submitted forms. Visible to management only. "Reviewed" means filled by a Design Lead, Design Coordinator or management.</p></div>
   <div class="filters"><label class="f">Period<select id="d-period">${pOpts}</select></label><label class="f">Department<select id="d-dept">${dOpts}</select></label><label class="f">Team<select id="d-team">${tOpts}</select></label><label class="f">Role<select id="d-role">${rOpts}</select></label>
   <button class="btn ghost" data-export="ev">Export evaluations (CSV)</button><button class="btn ghost" data-export="fb">Export feedback (CSV)</button></div>
   <div class="kpis"><div class="kpi"><div class="v">${N}</div><div class="l">Staff in this view</div></div>
    <div class="kpi"><div class="v">${selfDone} / ${N}</div><div class="l">Self-evaluations in</div></div>
    <div class="kpi"><div class="v">${revDone} / ${needRev.length}</div><div class="l">Reviewed by superior</div></div>
    <div class="kpi"><div class="v">${fbDone} / ${N}</div><div class="l">Feedback received</div></div>
    <div class="kpi"><div class="v">${sAvg==null?"–":sAvg}</div><div class="l">Avg KRA, self-rated</div></div>
    <div class="kpi"><div class="v">${rAvg==null?"–":rAvg}</div><div class="l">Avg KRA, reviewer-rated</div></div>
    <div class="kpi"><div class="v">${cnt("star")}</div><div class="l">Identified as Star</div></div>
    <div class="kpi"><div class="v">${cnt("pip")}</div><div class="l">On improvement plan</div></div>
    <div class="kpi"><div class="v">${cnt("notfit")}</div><div class="l">Not fit for work</div></div></div>`;
  if(!store.ready.evals)h+=`<div class="msg info">Loading submissions…</div>`;
  // by team
  const tl=dash.team?[dash.team]:Array.from(new Set(P.map(s=>s.team))).sort();
  let tr="";
  tl.concat(dash.team?[]:["__all"]).forEach(t=>{
    const ps=t==="__all"?P:P.filter(s=>s.team===t),bs=ps.map(s=>B[s.id]);
    const bc=BANDS.map(b=>({c:b.key,l:b.label,v:bs.filter(x=>x.prim!=null&&bandOf(x.prim).key===b.key).length}));
    const ra=avgOf(bs.map(x=>x.rt)),sa=avgOf(bs.map(x=>x.st));
    const dls=bs.filter(x=>x.s.role==="DL"&&x.self).map(x=>x.self),sb=sumBiz(dls);
    const nr=ps.filter(s=>s.role!=="DL");
    tr+=`<tr${t==="__all"?' style="font-weight:600"':""}><td>${t==="__all"?"All teams":esc(t)}</td><td class="n">${ps.length}</td><td class="n">${bs.filter(x=>x.self).length}</td><td class="n">${nr.filter(s=>B[s.id].rev.length).length}/${nr.length}</td><td class="n">${bs.filter(x=>x.fb).length}</td>
     <td class="n">${sa==null?"–":sa}</td><td><div class="cell"><div class="meter" title="${ra==null?"":ra+" of 100"}"><i style="width:${ra||0}%"></i></div><b>${ra==null?"–":ra}</b></div></td><td>${stack(bc)}</td>
     <td class="n">${sb.ba1?pct(sb.ba2,sb.ba1)+"%":"–"}</td><td class="n">${sb.ba2?pct(sb.ba3,sb.ba2)+"%":"–"}</td><td class="n">${sb.bb1==null&&sb.bb2==null?"–":(sb.bb1||0)+" / "+(sb.bb2||0)}</td>
     <td>${sb.bc1?stack([{c:"ld",l:"Potential leaders",v:sb.bc2},{c:"sat",l:"Satisfactory",v:sb.bc3},{c:"blw",l:"Below average",v:sb.bc4}]):"<span class='muted'>–</span>"}</td>
     <td>${sb.bdt?stack([{c:"hi",l:"High",v:sb.bd1},{c:"md",l:"Medium",v:sb.bd2},{c:"lo",l:"Low",v:sb.bd3}]):"<span class='muted'>–</span>"}</td></tr>`;
  });
  h+=`<div><h3 style="margin-bottom:8px">By team</h3><div class="scroll"><table class="tbl"><thead><tr><th>Team</th><th class="n">Staff</th><th class="n">Self-eval</th><th class="n">Reviewed</th><th class="n">Feedback</th><th class="n">Avg self</th><th>Avg reviewer KRA</th><th>Band mix</th><th class="n">Billing vs target</th><th class="n">Collected vs billed</th><th class="n">Repeat / lost</th><th>Team mix</th><th>Project quality</th></tr></thead><tbody>${tr||`<tr><td colspan="13" class="empty">No staff in this view.</td></tr>`}</tbody></table></div>
   <p class="muted small" style="margin:8px 0 0">Band mix uses the reviewer score, or the self score where no review is in. Business columns come from Design Lead forms. Band: <span class="tag ex">Exceeded</span> <span class="tag dl">Delivered</span> <span class="tag fu">With follow-ups</span> <span class="tag fd">Failed</span> · Team mix: leaders (blue), satisfactory (grey), below average (amber) · Quality: high (green), medium (amber), low (red).</p></div>`;
  // people table
  const cols=[["name","Name"],["role","Role"],["team","Team"],["st","Self KRA"],["rt","Reviewer KRA"],["gap","Gap"],["band","Band"],["overall","Overall"],["rec","Recommendation"]];
  const val=(x,k)=>k==="name"?x.s.name:k==="role"?ROLE_ORDER[x.s.role]:k==="team"?x.s.team:k==="st"?x.st:k==="rt"?x.rt:k==="gap"?(x.st!=null&&x.rt!=null?r1(x.st-x.rt):null):k==="band"?x.prim:k==="overall"?(x.last&&+x.last.overall)||0:(x.last&&x.last.recommend)||"";
  const rows=P.map(s=>B[s.id]).filter(x=>x.has).sort((a,b)=>{const p=val(a,dash.sort),q=val(b,dash.sort);const c=(typeof p==="number"||typeof q==="number")?((p==null?-1:p)-(q==null?-1:q)):String(p||"").localeCompare(String(q||""));return dash.dir==="asc"?c:-c;});
  h+=`<div><h3 style="margin-bottom:8px">People</h3>${rows.length?`<div class="scroll"><table class="tbl"><thead><tr>${cols.map(([k,l])=>`<th class="sortable${["st","rt","gap","overall"].includes(k)?" n":""}" data-sort="${k}">${l}${dash.sort===k?(dash.dir==="asc"?" ▲":" ▼"):""}</th>`).join("")}</tr></thead><tbody>${rows.map(x=>`<tr class="click" data-open="${esc(x.s.id)}"><td>${esc(x.s.name)}</td><td>${roleTag(x.s.role)}</td><td>${esc(x.s.team)}</td><td class="n">${fmt(x.st)}</td><td class="n">${fmt(x.rt)}</td><td class="n">${x.st!=null&&x.rt!=null?(x.st-x.rt>0?"+":"")+r1(x.st-x.rt):"–"}</td><td>${tagHtml(bandOf(x.prim))}</td><td class="n">${x.last&&x.last.overall?x.last.overall+" · "+esc(OVERALL[x.last.overall]):"–"}</td><td>${esc(RECS[x.last&&x.last.recommend]||"–")}</td></tr>`).join("")}</tbody></table></div><p class="muted small" style="margin:6px 0 0">Gap = self KRA minus reviewer KRA. A large positive gap means the person rates themselves well above their reviewer. Click a row for the detail.</p>`:`<div class="card empty">No evaluations for this selection yet.</div>`}
   <div id="d-detail">${dash.open&&B[dash.open]?detailHtml(B[dash.open]):""}</div></div>`;
  // pending
  const pend=(fn,title)=>{const g={};P.filter(fn).forEach(s=>{(g[s.team]=g[s.team]||[]).push(s);});const tot=Object.values(g).reduce((a,b)=>a+b.length,0);
    return `<details class="card"><summary style="cursor:pointer"><b>${title}</b> <span class="muted small">${tot} pending</span></summary>${tot?Object.keys(g).sort().map(t=>`<div style="margin-top:10px"><div class="small muted" style="font-weight:600">${esc(t)} · ${g[t].length}</div><div class="chips" style="margin-top:4px">${g[t].map(s=>`<span class="chip"><span>${esc(s.name)} · ${s.role}</span></span>`).join("")}</div></div>`).join(""):`<p class="muted small" style="margin:8px 0 0">Everyone is done.</p>`}</details>`;};
  h+=`<div class="stack" style="gap:10px">${pend(s=>!B[s.id].self,"Self-evaluation still pending")}${pend(s=>s.role!=="DL"&&!B[s.id].rev.length,"Review by superior still pending")}${pend(s=>!B[s.id].fb,"Feedback still pending")}</div>`;
  // feedback
  ["DL","DC","DP"].forEach(role=>{const fs=d.fbs.filter(r=>r.role===role);if(fs.length)h+=feedbackHtml(fs,role,tl);});
  if(!d.fbs.length)h+=`<div class="card empty">No feedback for this selection yet.</div>`;
  el.innerHTML=h+`</div>`;
}
function heat(v,max){if(v==null)return `<span class="muted">–</span>`;const f=(v-1)/(max-1);const c=f>=.75?"good":f>=.5?"ok":f>=.34?"warn":"bad";return `<span class="heat" style="background:var(--${c}-soft);color:var(--${c})">${r1(v)}</span>`;}
function feedbackHtml(fbs,role,tlist){
  const cfg=CFG[role];
  const av=(rows,ids)=>{const v=[];rows.forEach(r=>ids.forEach(id=>{const x=num(r.a&&r.a[id]);if(x>0)v.push(x);}));return v.length?v.reduce((a,b)=>a+b,0)/v.length:null;};
  const groups=cfg.fb.map((g,gi)=>({g:g.g,ids:cfg.fbq.filter(q=>q.g===gi).map(q=>q.id)}));
  const tt=tlist.filter(t=>fbs.some(r=>r.team===t));
  let h=`<div><h3 style="margin:8px 0">${esc(cfg.label)} feedback · ${fbs.length} response${fbs.length===1?"":"s"} <span class="muted small">(average, 1 to 4)</span></h3><div class="scroll"><table class="tbl"><thead><tr><th>Theme</th>${tt.map(t=>`<th class="n">${esc(t)}</th>`).join("")}<th class="n">All</th></tr></thead><tbody>`;
  groups.forEach(g=>{h+=`<tr><td>${esc(g.g)}</td>${tt.map(t=>`<td class="n">${heat(av(fbs.filter(r=>r.team===t),g.ids),4)}</td>`).join("")}<td class="n">${heat(av(fbs,g.ids),4)}</td></tr>`;});
  h+=`</tbody></table></div></div>`;
  const qs=cfg.fbq.map(q=>({q:q.q,a:av(fbs,[q.id])})).filter(x=>x.a!=null).sort((a,b)=>a.a-b.a);
  h+=`<div class="grid2"><div class="card"><h3>Lowest-scoring statements</h3><div class="stack" style="gap:8px;margin-top:10px">${qs.slice(0,5).map(x=>`<div style="display:flex;gap:10px;align-items:center"><span>${heat(x.a,4)}</span><span>${esc(x.q)}</span></div>`).join("")}</div></div>
   <div class="card"><h3>Highest-scoring statements</h3><div class="stack" style="gap:8px;margin-top:10px">${qs.slice(-5).reverse().map(x=>`<div style="display:flex;gap:10px;align-items:center"><span>${heat(x.a,4)}</span><span>${esc(x.q)}</span></div>`).join("")}</div></div></div>`;
  h+=`<details class="card"><summary style="cursor:pointer"><b>In their words</b> <span class="muted small">${esc(cfg.label)}</span></summary>${cfg.words.map(([k,l])=>{const items=fbs.filter(r=>(r[k]||"").trim());return `<div style="margin-top:12px"><div class="small muted" style="font-weight:600">${esc(l)}</div>${items.length?items.map(r=>`<div class="quote"><b>${esc(r.personName)}</b> (${esc(r.team)}): ${esc(r[k])}</div>`).join(""):`<div class="muted small">No comments.</div>`}</div>`;}).join("")}</details>`;
  return h;
}
function recDetail(r){
  const cfg=CFG[r.role]||CFG.DP,c=r.calc||{},bv=r.bizVals||{},bp=r.bizPct||{};
  const list=(a,arr)=>a&&a.length?a.map(i=>esc(arr[i])).join(" · "):"–";
  const st=Object.entries(r.attrs||{}).filter(([,v])=>v==="s").map(([i])=>cfg.attrs[i]),im=Object.entries(r.attrs||{}).filter(([,v])=>v==="i").map(([i])=>cfg.attrs[i]);
  const dev=(r.dev||[]).filter(x=>(x.t||"").trim()).map(x=>esc(x.t)+(x.train&&x.train.length?" ("+x.train.map(j=>cfg.train[j]).join(", ")+(x.time!==""&&x.time!=null?"; "+TIMES[+x.time]:"")+")":"")).join("<br>")||"–";
  const comments=[];
  Object.keys(r.c||{}).forEach(k=>{const t=(r.c[k]||"").trim();if(!t)return;let lab=k;
    const m=/^k(\d+)e(\d+)$/.exec(k);if(m&&cfg.kras[m[1]-1])lab=cfg.kras[m[1]-1].items[m[2]-1];
    const m2=/^([abc])(\d+)$/.exec(k);if(m2){const a=({a:cfg.comp,b:cfg.behav,c:cfg.c})[m2[1]].items[m2[2]-1];if(a)lab=a;}
    comments.push(`<div class="quote"><span class="muted small">${esc(lab)}</span><br>${esc(t)}</div>`);});
  return `<dl style="margin-top:12px">
   <dt>KRA scores</dt><dd>${cfg.kras.map((k,i)=>`${esc(k.name)}: <b>${fmt(c.kra&&c.kra[i]&&c.kra[i].score)}</b> (weighted ${fmt(c.kra&&c.kra[i]&&c.kra[i].wtd)} of ${k.wt})`).join("<br>")}</dd>
   <dt>KRA total</dt><dd><b>${fmt(c.total)}</b> / 100 ${tagHtml(bandOf(c.total))}</dd>
   <dt>Averages (of 5)</dt><dd>${esc(cfg.comp.t)} ${fmt(c.avgComp)} · ${esc(cfg.behav.t)} ${fmt(c.avgBehav)} · ${esc(cfg.c.t)} ${fmt(c.avgResp)}</dd>
   ${cfg.biz?`<dt>Business</dt><dd>Target ${money(bv.ba1)} · Billing ${money(bv.ba2)} (${bp.ba2==null?"–":bp.ba2+"%"}) · Collection ${money(bv.ba3)} (${bp.ba3==null?"–":bp.ba3+"%"})<br>Repeat clients ${fmt(bv.bb1)} · Clients lost ${fmt(bv.bb2)}<br>Team ${fmt(bv.bc1)}: leaders ${fmt(bv.bc2)}, satisfactory ${fmt(bv.bc3)}, below average ${fmt(bv.bc4)}<br>Projects delivered ${fmt(bv.bdt)}: high ${fmt(bv.bd1)}, medium ${fmt(bv.bd2)}, low ${fmt(bv.bd3)}</dd>`:""}
   <dt>Core values</dt><dd>${list(r.values,cfg.values)}</dd><dt>Strengths</dt><dd>${st.length?esc(st.join(" · ")):"–"}</dd><dt>To improve</dt><dd>${im.length?esc(im.join(" · ")):"–"}</dd>
   <dt>Interests</dt><dd>${list(r.interests,cfg.interests)}${r.interestOther?" · "+esc(r.interestOther):""}</dd><dt>Growth</dt><dd>${esc(GROWTH[r.growth]||"–")}</dd><dt>Development plan</dt><dd>${dev}</dd>
   <dt>Overall and recommendation</dt><dd>${r.overall?r.overall+" · "+esc(OVERALL[r.overall]):"–"} · ${esc(RECS[r.recommend]||"–")}</dd></dl>
   ${comments.length?`<h3 style="margin-top:14px">Comments</h3>${comments.join("")}`:""}`;
}
function detailHtml(x){
  const recs=(x.self?[x.self]:[]).concat(x.rev);if(!recs.length)return "";
  const sel=recs.find(r=>r._uid+"|"+r.key===dash.openRec)||recs[recs.length-1];
  const lab=r=>r.kind==="self"?"Self":"Review by "+(r.filledByName||r.evaluator||"?");
  return `<div class="card detail"><div style="display:flex;gap:12px;align-items:baseline;flex-wrap:wrap"><h3>${esc(x.s.name)} · ${esc(ROLE_LABEL[x.s.role])} · ${esc(x.s.team)} · ${esc(periodLabel(sel.period))}</h3><span class="muted small">${esc(lab(sel))} on ${esc((sel.submittedAt||"").slice(0,10))}</span></div>
   <div class="chips" style="margin-top:8px">${recs.map(r=>`<button class="btn ${r===sel?"":"ghost"} sm" data-rec="${esc(r._uid+"|"+r.key)}">${esc(lab(r))} · ${fmt(r.calc&&r.calc.total)}</button>`).join("")}</div>${recDetail(sel)}<div style="margin-top:14px"><button class="btn ghost sm" data-delrec="evaluations|${esc(sel._uid)}|${esc(sel.key)}">Delete this submission</button></div></div>`;
}

/* ============================ LINKS / DELETE ============================ */
const linkOf=id=>links[id]?location.origin+"/?k="+links[id]:"";
async function copyLink(id){
  try{links=await window.CPKA.links();}catch(e){}
  const u=linkOf(id),p=staff.find(s=>s.id===id),m=$("#rs-msg");if(!u)return;
  try{await navigator.clipboard.writeText(u);if(m)m.innerHTML=`<div class="msg ok">Link for ${esc(p?p.name:"")} copied.</div>`;}
  catch(e){if(m)m.innerHTML=`<div class="msg info">Copy this link for ${esc(p?p.name:"")}:<br><input type="text" readonly value="${esc(u)}"></div>`;}
}
async function downloadLinks(){
  try{links=await window.CPKA.links();}catch(e){}
  const rows=[["Name","Role","Team","Link"]];
  staff.filter(s=>s.active).sort((a,b)=>(a.team||"").localeCompare(b.team||"")||(ROLE_ORDER[a.role]-ROLE_ORDER[b.role])||a.name.localeCompare(b.name)).forEach(s=>rows.push([s.name,s.role,s.team,linkOf(s.id)]));
  await dl.save({filename:"CPKA-personal-links.csv",data:"\ufeff"+rows.map(r=>r.map(csvCell).join(",")).join("\n")});
}
async function delRecord(spec,btn){
  if(delPending!==spec){delPending=spec;btn.textContent="Click again to delete for good";btn.classList.remove("ghost");return;}
  delPending=null;const[coll,u,key]=spec.split("|");
  try{await window.CPKA.deleteSubmission(coll,u,key);dash.openRec=null;}catch(e){}
}

/* ============================ EXPORT ============================ */
function csvCell(v){const s=v==null?"":String(v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}
async function exportCsv(kind){
  const d=dData();let head,rows;
  if(kind==="ev"){
    head=["Period","Team","Design Lead","Name","Role","Type","Filled by","KRA 1","KRA 2","KRA 3","KRA 4","KRA 5","KRA 6","KRA total","Band","Part 2A avg","Part 2B avg","Part 2C avg","Overall","Recommendation","Growth","Target","Billing","Billing % of target","Collection","Collection % of billing","Repeat clients","Clients lost","Team size","Potential leaders","Satisfactory","Below average","High quality","Medium quality","Low quality","Total delivered","Submitted"];
    rows=d.evs.slice().sort((a,b)=>(a.team||"").localeCompare(b.team||"")||(a.personName||"").localeCompare(b.personName||"")).map(r=>{const c=r.calc||{},v=r.bizVals||{},p=r.bizPct||{};const k=i=>c.kra&&c.kra[i]?c.kra[i].score:"";
      return [periodLabel(r.period),r.team,r.leadName,r.personName,r.role,r.kind==="self"?"Self":"Review",r.filledByName||r.evaluator,k(0),k(1),k(2),k(3),k(4),k(5),c.total,(bandOf(c.total)||{}).label||"",c.avgComp,c.avgBehav,c.avgResp,r.overall?OVERALL[r.overall]:"",RECS[r.recommend]||"",GROWTH[r.growth]||"",v.ba1,v.ba2,p.ba2,v.ba3,p.ba3,v.bb1,v.bb2,v.bc1,v.bc2,v.bc3,v.bc4,v.bd1,v.bd2,v.bd3,v.bdt,r.submittedAt];});
  }else{
    const qs=[];["DL","DC"].forEach(ro=>CFG[ro].fbq.forEach(q=>qs.push({ro,id:q.id,q:(ro==="DL"?"DL: ":"DC/DP: ")+q.q})));
    head=["Period","Team","Name","Role"].concat(qs.map(x=>x.q)).concat(["Improve","Continue","Support needed","Submitted"]);
    rows=d.fbs.map(r=>{const grp=r.role==="DL"?"DL":"DC";return [periodLabel(r.period),r.team,r.personName,r.role].concat(qs.map(x=>x.ro===grp?(r.a&&r.a[x.id]):"")).concat([r.improve,r.keep,r.support,r.submittedAt]);});
  }
  const csv=[head].concat(rows).map(a=>a.map(csvCell).join(",")).join("\n");
  const name=`CPKA-${kind==="ev"?"evaluations":"feedback"}-${d.per}${dash.team?"-"+dash.team.replace(/\W+/g,"-"):""}${dash.role?"-"+dash.role:""}.csv`;
  try{if(!dl)throw new Error("downloads unavailable");await dl.save({filename:name,data:"﻿"+csv});}
  catch(e){const t=$("#d-detail");if(t)t.insertAdjacentHTML("beforebegin",`<div class="msg err">Could not save the file: ${esc(e&&e.message||e)}</div>`);}
}

/* ============================ DATA ============================ */
function flattenCol(snap){const out=[];snap.docs.forEach(doc=>{const d=doc.data()||{};Object.entries(d.items||{}).forEach(([k,rec])=>out.push(Object.assign({},rec,{key:k,_uid:doc.id})));});return out;}
function flattenDoc(snap){const out=[];if(snap&&snap.exists){const d=snap.data()||{};Object.entries(d.items||{}).forEach(([k,rec])=>out.push(Object.assign({},rec,{key:k,_uid:uid})));}return out;}
function softRender(){
  rebuildStaff();if(!isAdmin&&me)setWho(me.name);
  if(tab==="home")renderHome();else if(tab==="dashboard")renderDash();else if(tab==="roster")renderRoster();
}
function subscribe(){
  const timer=setTimeout(()=>{if(!store.ready.people)setWho("Still connecting… data may be out of date.");},10000);
  const ok=k=>{store.ready[k]=true;if(store.ready.people)clearTimeout(timer);};
  const fail=k=>e=>{setWho("Database problem: "+((e&&e.message)||"unknown"));};
  db.collection("people").onSnapshot(s=>{store.people=s.docs.map(d=>Object.assign({id:d.id},d.data()));ok("people");softRender();},fail("people"));
  const feed=(coll,key,assign)=>{
    if(isAdmin)db.collection(coll).onSnapshot(s=>{assign(flattenCol(s));ok(key);softRender();},fail(key));
    else db.doc(coll+"/"+uid).onSnapshot(s=>{assign(flattenDoc(s));ok(key);softRender();},fail(key));};
  feed("evaluations","evals",a=>store.evals=a);
  feed("feedback","fbs",a=>store.fbs=a);
  if(isAdmin)db.collection("identity").onSnapshot(s=>{store.ident=s.docs.map(d=>Object.assign({_uid:d.id},d.data()));ok("ident");softRender();},fail("ident"));
  else db.doc("identity/"+uid).onSnapshot(s=>{store.ident=s&&s.exists?[Object.assign({_uid:uid},s.data())]:[];ok("ident");softRender();},fail("ident"));
}
function setWho(t){$("#who").textContent=t;}

/* ============================ EVENTS ============================ */
document.addEventListener("click",e=>{
  const t=e.target.closest("button,th,tr");if(!t)return;const d=t.dataset;
  if(d.tab){show(d.tab);return;}
  if(d.back){show("home");return;}
  if(d.fill){const[k,id]=d.fill.split(":");if(k==="ev")openEval(id);else openFb(id);return;}
  if(t.id==="ad-ev"||t.id==="ad-fb"){const v=$("#ad-pick").value;if(!v)return;if(t.id==="ad-ev")openEval(v);else openFb(v);return;}
  if(t.id==="fp-ev"){openEval($("#fp-pick").value);return;}
  if(t.id==="ev-submit"){submitEval();return;}
  if(t.id==="fb-submit"){submitFb();return;}
  if(t.id==="rs-add"){addPerson();return;}
  if(t.id==="lk-dl"){downloadLinks();return;}
  if(t.id==="logout"){window.CPKA.logout();return;}
  if(d.copylink){copyLink(d.copylink);return;}
  if(d.delrec){delRecord(d.delrec,t);return;}
  if(d.toggle){e.preventDefault();togglePerson(d.toggle);return;}
  if(d.addm){addMember(d.addm);return;}
  if(d.togm){e.preventDefault();const[a,b]=d.togm.split(":");memberUpdate(a,ms=>{ms[+b].a=ms[+b].a===false;});return;}
  if(d.delm){e.preventDefault();const[a,b]=d.delm.split(":");memberUpdate(a,ms=>{ms.splice(+b,1);});return;}
  if(d.export){exportCsv(d.export);return;}
  if(d.sort){dash.dir=(dash.sort===d.sort&&dash.dir==="asc")?"desc":"asc";dash.sort=d.sort;renderDash();return;}
  if(d.rec&&d.rec.indexOf("|")>0){dash.openRec=d.rec;renderDash();return;}
  if(d.open){dash.open=dash.open===d.open?null:d.open;dash.openRec=null;renderDash();return;}
});
document.addEventListener("change",e=>{
  const id=e.target.id,d=e.target.dataset;
  if(id==="h-period"){period=e.target.value;ls.set("cpka:period",period);renderHome();}
  else if(id==="d-period"){dash.period=e.target.value;dash.open=null;renderDash();}
  else if(id==="d-dept"){dash.dept=e.target.value;dash.team="";dash.open=null;renderDash();}
  else if(id==="d-team"){dash.team=e.target.value;dash.open=null;renderDash();}
  else if(id==="d-role"){dash.role=e.target.value;dash.open=null;renderDash();}
  else if(d.dcsel){const[a,b]=d.dcsel.split(":"),v=e.target.value;memberUpdate(a,ms=>{if(v)ms[+b].dc=v;else delete ms[+b].dc;});}
  onEvalField(e);onFbField(e);
});
document.addEventListener("input",e=>{onEvalField(e);onFbField(e);});
window.addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(["home","dashboard","roster"].includes(h)&&h!==tab)show(h);});

/* ============================ START ============================ */
async function start(){
  renderTabs();shell();show("home");
  try{db=await window.claude.use("db");userApi=await window.claude.use("user");dl=await window.claude.use("downloads");}catch(e){db=null;}
  if(!db){setWho("Not connected");return;}
  uid=await userApi.id();isAdmin=!!(await userApi.canEdit());
  if(!uid){setWho("Not signed in");return;}
  setWho(isAdmin?"Management":"Connected");
  if(isAdmin){try{links=await window.CPKA.links();}catch(e){}
    $("#who").insertAdjacentHTML("afterend",`<button class="btn ghost sm" id="logout">Sign out</button>`);}
  subscribe();renderTabs();
  const h=location.hash.slice(1);show(["home","dashboard","roster"].includes(h)?h:"home");
}
start();
})();
