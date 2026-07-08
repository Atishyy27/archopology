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
const emojis=['📐','📏','✨','💻','☕','✏️','🍿','🎬','👾','🚀','🌻','✌️'];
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
  const colors = ['#b19cd9', '#d8b4e2', '#b4e2d8', '#75b8a6', '#ffcf5c'];
  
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

/* ============ GAME 1: Movie Decoder ============ */
(function(){
  const questions = [
    { emojis: '🦇👨🃏', options: ['Batman', 'Joker', 'Superman'], answer: 'Batman' },
    { emojis: '🕷️🕸️👨', options: ['Ant-Man', 'Spider-Man', 'Venom'], answer: 'Spider-Man' },
    { emojis: '🚢🧊🥶', options: ['Poseidon', 'Frozen', 'Titanic'], answer: 'Titanic' },
    { emojis: '🦁👑🌅', options: ['Lion King', 'Madagascar', 'Tarzan'], answer: 'Lion King' },
    { emojis: '🧙‍♂️💍🌋', options: ['Harry Potter', 'Lord of the Rings', 'Percy Jackson'], answer: 'Lord of the Rings' }
  ];
  let curr = 0;
  
  const emWrap = document.getElementById('movieEmojis');
  const optWrap = document.getElementById('movieOptions');
  const out = document.getElementById('movieOut');
  
  function loadQ(){
    const q = questions[curr];
    emWrap.textContent = q.emojis;
    optWrap.innerHTML = '';
    out.textContent = 'Choose wisely...';
    q.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'movie-option';
      btn.textContent = opt;
      btn.onclick = () => guess(opt, btn);
      optWrap.appendChild(btn);
    });
  }
  
  function guess(val, btn){
    if(val === questions[curr].answer) {
      btn.classList.add('correct');
      out.textContent = 'Nailed it! 🎬';
      burst(window.innerWidth/2, window.innerHeight/2, 40);
      setTimeout(() => {
        curr = (curr + 1) % questions.length;
        loadQ();
      }, 1000);
    } else {
      btn.classList.add('wrong');
      out.textContent = 'Nope, try again! 😂';
      setTimeout(() => btn.classList.remove('wrong'), 500);
    }
  }
  
  if(emWrap) loadQ();
})();

/* ============ GAME 2: Squash the Bugs ============ */
(function(){
  const grid=document.getElementById('bugGrid');
  const scoreEl=document.getElementById('bugScore');
  const timeEl=document.getElementById('bugTime');
  const startBtn=document.getElementById('bugStart');
  const out=document.getElementById('bugOut');
  const faces=['🐛','🐞','🦠'];
  const holes=[];
  if(!grid) return;
  for(let i=0;i<9;i++){
    const h=document.createElement('div');
    h.className='whack-hole';
    const s=document.createElement('span'); s.textContent='🐛';
    h.appendChild(s);
    h.addEventListener('pointerdown',()=>hit(h));
    grid.appendChild(h); holes.push(h);
  }
  let playing=false, score=0, time=15, popT, tickT;
  function hit(h){
    if(!playing||!h.classList.contains('up')) return;
    score++; scoreEl.textContent=score;
    h.classList.remove('up'); h.classList.add('bonk');
    const r=h.getBoundingClientRect();
    burst(r.left+r.width/2, r.top+r.height/2, 16);
    setTimeout(()=>h.classList.remove('bonk'),180);
  }
  function pop(){
    holes.forEach(h=>h.classList.remove('up'));
    const h=holes[(Math.random()*holes.length)|0];
    h.querySelector('span').textContent=faces[(Math.random()*faces.length)|0];
    h.classList.add('up');
  }
  function start(){
    if(playing) return;
    playing=true; score=0; time=15; out.textContent='';
    scoreEl.textContent=0; timeEl.textContent=15;
    startBtn.textContent='coding... 💻';
    pop(); popT=setInterval(pop,700);
    tickT=setInterval(()=>{ time--; timeEl.textContent=time; if(time<=0) end(); },1000);
  }
  function end(){
    playing=false; clearInterval(popT); clearInterval(tickT);
    holes.forEach(h=>h.classList.remove('up'));
    const msg = score>=15?'Senior 10x Dev! 🏆':score>=8?'Code deployed! ✨':'Bugs won... again? 🐛';
    startBtn.textContent=`play again ▶`;
    out.textContent = `${score} squashed — ${msg}`;
    burst(window.innerWidth*0.5,window.innerHeight*0.5,90);
  }
  startBtn.addEventListener('click',start);
})();

/* ============ GAME 3: Reject Giants ============ */
(function(){
  const btn = document.getElementById('rejectBtn');
  const card = document.getElementById('offerCard');
  const logo = document.getElementById('offerLogo');
  const comp = document.getElementById('offerCompany');
  const out = document.getElementById('offerOut');
  
  const offers = [
    { c: 'Google', l: 'G', col: '#ea4335' },
    { c: 'Amazon', l: 'a', col: '#ff9900' },
    { c: 'Meta', l: 'M', col: '#0668E1' },
    { c: 'Apple', l: '', col: '#555' },
    { c: 'Netflix', l: 'N', col: '#E50914' }
  ];
  let idx = 0;
  
  if(!btn) return;
  btn.addEventListener('click', () => {
    card.classList.add('rejected');
    out.textContent = `Rejected ${offers[idx].c}! 😎`;
    burst(window.innerWidth/2, window.innerHeight/2, 50);
    
    setTimeout(() => {
      idx = (idx + 1) % offers.length;
      logo.textContent = offers[idx].l;
      logo.style.color = offers[idx].col;
      comp.textContent = offers[idx].c;
      card.classList.remove('rejected');
    }, 400);
  });
  
  // init first
  logo.textContent = offers[0].l;
  logo.style.color = offers[0].col;
})();

/* ============ FINALE: runaway button ============ */
(function(){
  const yesBtn = document.getElementById('yesBtn');
  const noBtn = document.getElementById('noBtn');
  const finaleOut = document.getElementById('finaleOut');

  let runCount = 0;
  const messages = [
    "nice try",
    "nope, can't click me",
    "you have to say yes",
    "architects are precise, but I'm faster!",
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
    
    // Grow Yes button
    const curSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    // cap size at 60px to prevent breaking layout too much
    yesBtn.style.fontSize = Math.min(curSize * 1.15, 60) + 'px';
  }

  if(noBtn) {
    noBtn.addEventListener('mouseover', moveNoButton);
    noBtn.addEventListener('click', (e) => {
      e.preventDefault();
      moveNoButton();
    });
    noBtn.addEventListener('touchstart', (e) => {
      e.preventDefault(); 
      moveNoButton();
    }, {passive:false});
  }

  if(yesBtn) {
    yesBtn.addEventListener('click', (e) => {
      const rect = yesBtn.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 100);
      finaleOut.innerHTML = "Yay! I'll bring the popcorn 🍿🎬<br>Can't wait!";
      yesBtn.style.transform = 'scale(1.1)';
      setTimeout(() => yesBtn.style.transform = 'scale(1)', 200);
      noBtn.style.display = 'none'; // hide the no button when won
    });
  }
})();
