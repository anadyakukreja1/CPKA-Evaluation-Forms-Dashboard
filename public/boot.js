(async function(){
  const gate=document.getElementById("gate"),app=document.getElementById("app");
  const {session,hadToken}=await window.CPKA.init();
  if(session&&session.role){
    app.hidden=false;
    const s=document.createElement("script");s.src="/app.js";document.body.appendChild(s);return;
  }
  gate.hidden=false;
  if(hadToken)document.getElementById("gate-msg").textContent="This link is not valid any more. Ask HR to send you your personal link again.";
  document.getElementById("login").addEventListener("submit",async e=>{
    e.preventDefault();const m=document.getElementById("login-msg");m.innerHTML="";
    try{await window.CPKA.login(document.getElementById("pw").value);location.reload();}
    catch(err){m.innerHTML='<div class="msg err" style="margin-top:10px"></div>';m.firstChild.textContent=err.message||"Could not sign in.";}
  });
})();
