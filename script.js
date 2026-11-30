const CORRECT_PIN = "258046";
const MAX_ATTEMPTS = 3;
let attempts = MAX_ATTEMPTS;
let unlocked = false;

const pin = document.getElementById("password");
const count = document.getElementById("pinCount");
const output = document.getElementById("outputContent");
const graphic = document.getElementById("outputGraphic");
const kicker = document.getElementById("outputKicker");
const title = document.getElementById("outputTitle");
const message = document.getElementById("outputMessage");
const details = document.getElementById("outputDetails");
const systemState = document.getElementById("systemState");

function updateCount(){ count.textContent = `${pin.value.length} / 6`; }
function renderAttempts(){
  document.getElementById("attemptsText").textContent = `${String(attempts).padStart(2,"0")} / 03`;
  [...document.querySelectorAll("#attemptBars i")].forEach((bar,i)=>bar.classList.toggle("active",i<attempts));
}
function show(type,k,t,m,s,a,symbol,state){
  output.className = `result ${type}`;
  graphic.textContent=symbol; kicker.textContent=k; title.textContent=t; message.textContent=m;
  details.innerHTML=`<div><small>STATUS</small><b>${s}</b></div><div><small>ACCESS</small><b>${a}</b></div>`;
  systemState.textContent=state;
}
function addDigit(d){
  if(attempts<=0 || unlocked || pin.value.length>=6) return;
  pin.value+=d; updateCount(); pin.focus();
}
function verify(){
  if(attempts<=0 || unlocked) return;
  if(pin.value.length!==6){
    show("warning","INPUT REQUIRED","Enter all 6 digits","A valid PIN must contain exactly six numeric digits. Complete the input and verify again.","INCOMPLETE","NOT CHECKED","!","WAITING FOR COMPLETE PIN");
    pin.focus(); return;
  }
  if(pin.value===CORRECT_PIN){
    unlocked=true;
    show("success","IDENTITY VERIFIED","ACCESS GRANTED","The entered PIN matches the demonstration PIN. The digital lock has been successfully unlocked.","VERIFIED","GRANTED","✓","AUTHENTICATION SUCCESSFUL");
    pin.value=""; pin.disabled=true; document.querySelectorAll("[data-digit]").forEach(b=>b.disabled=true); updateCount(); return;
  }
  attempts--; renderAttempts(); pin.value=""; updateCount();
  if(attempts>0){
    show("failure","VERIFICATION FAILED","ACCESS DENIED","The entered PIN does not match. Check your digits and try again while attempts remain.","MISMATCH","DENIED","×","INCORRECT PIN DETECTED");
  }else{
    pin.disabled=true; document.querySelectorAll("[data-digit]").forEach(b=>b.disabled=true);
    show("locked","SECURITY LIMIT REACHED","SYSTEM LOCKED","The maximum number of attempts has been used. Reset the demonstration to try again.","LOCKED","DENIED","!","DEMO LOCKED — RESET REQUIRED");
  }
}
function clearPin(){if(unlocked||attempts<=0)return;pin.value="";updateCount();pin.focus();}
function reset(){
  attempts=MAX_ATTEMPTS;unlocked=false;pin.disabled=false;pin.value="";
  document.querySelectorAll("[data-digit]").forEach(b=>b.disabled=false);
  renderAttempts();updateCount();
  show("waiting","AWAITING INPUT","Ready to verify","Your result will appear here after you enter a 6-digit PIN and select Verify.","STANDBY","NOT CHECKED","?","SYSTEM STANDING BY");
  pin.focus();
}
document.querySelectorAll("[data-digit]").forEach(b=>b.addEventListener("click",()=>addDigit(b.dataset.digit)));
document.getElementById("enterBtn").addEventListener("click",verify);
document.getElementById("clearBtn").addEventListener("click",clearPin);
document.getElementById("resetBtn").addEventListener("click",reset);
document.getElementById("fullscreenBtn").addEventListener("click",async()=>{
  try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}
  catch(e){systemState.textContent="FULLSCREEN NOT AVAILABLE";}
});
pin.addEventListener("input",()=>{pin.value=pin.value.replace(/[^0-9]/g,"").slice(0,6);updateCount();});
pin.addEventListener("keydown",e=>{if(e.key==="Enter")verify();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.fullscreenElement)document.exitFullscreen();});
renderAttempts();updateCount();
