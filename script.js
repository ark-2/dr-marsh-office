const form=document.getElementById('archive-form');
const input=document.getElementById('archive-code');
const message=document.getElementById('form-message');
const receiver=document.getElementById('receiver-screen');
const recovered=document.getElementById('recovered-screen');
const returnButton=document.getElementById('return-terminal');
const clock=document.getElementById('utc-clock');
function updateClock(){clock.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date())+' UTC';}
updateClock();setInterval(updateClock,1000);
form.addEventListener('submit',e=>{e.preventDefault();if(input.value.trim().toUpperCase()==='LEO-1887'){message.textContent='';receiver.hidden=true;recovered.hidden=false;returnButton.focus();}else{message.textContent='REFERENCE NOT RECOGNIZED — CHECK THE FIELD REGISTER.';input.value='';input.focus();}});
returnButton.addEventListener('click',()=>{recovered.hidden=true;receiver.hidden=false;input.value='';input.focus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!recovered.hidden)returnButton.click();});
