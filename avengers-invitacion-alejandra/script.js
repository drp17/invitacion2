const scenes=[...document.querySelectorAll('.scene')];
const music=document.getElementById('bg-music');
const musicBtn=document.getElementById('music-toggle');
let musicWanted=true;
function updateMusicBtn(){musicBtn.textContent=music.paused?'🔇':'🔊'}
function startMusic(){if(!musicWanted||!music.paused)return;music.volume=0.35;music.play().then(updateMusicBtn).catch(()=>{})}
musicBtn.addEventListener('click',()=>{if(music.paused){musicWanted=true;music.play().then(updateMusicBtn).catch(()=>{})}else{musicWanted=false;music.pause();updateMusicBtn()}});
function showScene(id){scenes.forEach(s=>s.classList.remove('active'));const target=document.getElementById(id);if(target)target.classList.add('active');if(id==='scene2')typeMessage();}
document.querySelectorAll('[data-next]').forEach(btn=>btn.addEventListener('click',()=>{startMusic();showScene(btn.dataset.next)}));
const message="Alejandra, puede que el universo esté a punto de vivir una de sus aventuras más grandes. Pero, entre todas las misiones posibles, hay una que me gustaría compartir contigo. No necesitamos poderes, ni salvar el mundo... solo dos entradas, palomitas y disfrutar de una tarde juntos.";
let typed=false;function typeMessage(){if(typed)return;typed=true;const el=document.getElementById('typed-message');let i=0;const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduced){el.textContent=message;return;}const timer=setInterval(()=>{el.textContent+=message.charAt(i++);if(i>=message.length)clearInterval(timer)},32)}
/* Botón NO: se encoge, cambia de frase y al final desaparece */
const yesBtn=document.getElementById('accept');
const noBtn=document.getElementById('no-btn');
const NO_LABELS=['NO QUIERO','¿SEGUR@? 🤨','PIÉNSALO BIEN...','ÚLTIMA OPORTUNIDAD 👀','EL MULTIVERSO DICE SÍ 💚'];
let noClicks=0;
const toastEl=document.getElementById('toast');let toastTimer;
function showToast(t){toastEl.textContent=t;toastEl.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2600)}
function resetNo(){noClicks=0;noBtn.style.display='';noBtn.textContent=NO_LABELS[0];noBtn.style.transform='scale(1)';noBtn.style.opacity='1';yesBtn.style.transform='scale(1)'}
noBtn.addEventListener('click',()=>{
  noClicks++;
  const cap=Math.max(1,Math.min(1.24,(innerWidth-16)/yesBtn.offsetWidth));
  yesBtn.style.transform='scale('+Math.min(cap,1+noClicks*0.08)+')';
  if(noClicks<NO_LABELS.length){
    noBtn.textContent=NO_LABELS[noClicks];
    noBtn.style.transform='scale('+Math.max(0.68,1-noClicks*0.12)+')';
    noBtn.style.opacity=String(Math.max(0.55,1-noClicks*0.14));
  }else{
    noBtn.style.display='none';
    yesBtn.style.transform='scale('+Math.min(cap,1.16)+')';
    showToast('El destino ya decidió 🍿💚');
  }
});
yesBtn.addEventListener('click',acceptMission);
function acceptMission(){showScene('scene4');celebrate();}
function celebrate(){const box=document.getElementById('confetti');box.innerHTML='';for(let i=0;i<95;i++){const p=document.createElement('span');p.className='particle'+(Math.random()>.65?' heart-p':'');p.style.left=Math.random()*100+'vw';p.style.animationDelay=Math.random()*1.5+'s';p.style.animationDuration=(2.4+Math.random()*2)+'s';p.style.width=(4+Math.random()*7)+'px';p.style.height=(4+Math.random()*7)+'px';box.appendChild(p);}setTimeout(()=>box.innerHTML='',6500)}
document.getElementById('restart').addEventListener('click',()=>{resetNo();showScene('scene1')});
document.getElementById('whatsapp').addEventListener('click',()=>{const text='¡Misión aceptada! ❤️🍿 Vamos a organizar nuestra cita para ver Avengers: Doomsday. ¿Qué día y qué cine elegimos?';window.open('https://wa.me/51919641510?text='+encodeURIComponent(text),'_blank','noopener')});
