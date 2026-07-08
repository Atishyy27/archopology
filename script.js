/* ============ unlock gate ============ */
const UNLOCK_CODE = 'x';
(function(){
  const gate=document.getElementById('gate');
  if(!gate) {
    document.body.classList.add('unlocked');
    return;
  }
  const input=document.getElementById('gateInput');
  const btn=document.getElementById('gateBtn');
  function unlock(){
    if((input.value||'').trim().toLowerCase()===UNLOCK_CODE.toLowerCase()){
      document.body.classList.add('unlocked');
      try{ if(typeof burst==='function'){ burst(innerWidth/2, innerHeight*0.4, 130); } }catch(e){}
    } else {
      gate.classList.add('shake'); input.value='';
      setTimeout(()=>gate.classList.remove('shake'),400);
    }
  }
  btn.addEventListener('click',unlock);
  input.addEventListener('keydown',e=>{ if(e.key==='Enter') unlock(); });
  setTimeout(()=>input.focus(),200);
})();

/* ============ floaties ============ */
const floaties=document.querySelector('.floaties');
const emojis=['📐','📐','✨','💛','🌸','📏','✏️','🍿','🎬'];
if(floaties){
  for(let i=0; i<25; i++){
    const s=document.createElement('span');
    s.textContent=emojis[Math.floor(Math.random()*emojis.length)];
    s.style.left=Math.random()*100+'vw';
    s.style.animationDuration=(Math.random()*15+15)+'s';
    s.style.animationDelay=(Math.random()*-30)+'s';
    s.style.fontSize=(Math.random()*.8+1)+'rem';
    floaties.appendChild(s);
  }
}

/* ============ simple confetti burst ============ */
function burst(x, y, count) {
  const canvas = document.getElementById('confetti');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  const colors = ['#ff7a9c', '#ffb4c6', '#c9b6ff', '#ffcf5c'];
  
  for (let i = 0; i < count; i++) {
    particles.push({
      x: x,
      y: y,
      r: Math.random() * 6 + 4,
      dx: Math.random() * 10 - 5,
      dy: Math.random() * -10 - 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1.0,
      decay: Math.random() * 0.02 + 0.015
    });
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach(p => {
      if (p.life > 0) {
        alive = true;
        p.dy += 0.4; // gravity
        p.x += p.dx;
        p.y += p.dy;
        p.life -= p.decay;
        
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
    });
    
    if (alive) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  animate();
}

/* ============ finale run away button ============ */
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const finaleOut = document.getElementById('finaleOut');

let runCount = 0;
const messages = [
  "nice try",
  "nope, can't click me",
  "you have to say yes",
  "architects are supposed to be precise!",
  "still no?",
  "give up yet?",
  "i will keep running"
];

function moveNoButton() {
  runCount++;
  if (runCount % 3 === 0) {
    noBtn.textContent = messages[Math.floor(Math.random() * messages.length)];
  }
  
  const maxMove = 150;
  const x = (Math.random() - 0.5) * maxMove * 2;
  const y = (Math.random() - 0.5) * maxMove * 2;
  
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault(); // prevent click
  moveNoButton();
});
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  moveNoButton();
});

yesBtn.addEventListener('click', (e) => {
  const rect = yesBtn.getBoundingClientRect();
  burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 100);
  finaleOut.innerHTML = "Yay! I'll bring the popcorn 🍿🎬<br>Can't wait!";
  yesBtn.style.transform = 'scale(1.1)';
  setTimeout(() => yesBtn.style.transform = 'scale(1)', 200);
});
