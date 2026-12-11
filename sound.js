(()=>{
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement;
/* ---------- AUDIO (disintesis, tanpa file mp3) ---------- */
const AC=window.AudioContext||window.webkitAudioContext;
let ctx=null,master,sfx,ui,bgm,nz,muted=false,phase='run',timer=0,nextT=0,stepN=0,paused=false;
try{muted=localStorage.getItem('bm_sound_v1')==='off'}catch(e){}
function audio(){
  if(!AC)return null;
  if(!ctx){try{
    ctx=new AC();
    master=ctx.createGain();master.gain.value=muted?0:1;master.connect(ctx.destination);
    sfx=ctx.createGain();sfx.gain.value=.9;sfx.connect(master);ui=ctx.createGain();ui.gain.value=.9;ui.connect(master);
    bgm=ctx.createGain();bgm.gain.value=0;bgm.connect(master);
    const n=ctx.sampleRate*1.5;nz=ctx.createBuffer(1,n,ctx.sampleRate);
    const d=nz.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  }catch(e){ctx=null}}
  return ctx;
}
const live=()=>!!ctx&&ctx.state==='running'&&!muted;
const mtof=m=>440*Math.pow(2,(m-69)/12);
function tone(f,t,d,type,v,bus,f2){
  const o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);
  if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.05);
}
function noise(t,d,type,f1,f2,v,bus,q){
  const s=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),g=ctx.createGain();
  s.buffer=nz;s.loop=true;fl.type=type;fl.Q.value=q||1;
  fl.frequency.setValueAtTime(f1,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.3);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  s.connect(fl);fl.connect(g);g.connect(bus);s.start(t);s.stop(t+d+.05);
}
const LET=[72,76,79,81,84,81,79,76,79,84,88,91];
const S={
  water(){const t=ctx.currentTime;noise(t,1.6,'bandpass',250,1800,.55,sfx,1.2);noise(t+.2,1.3,'lowpass',500,2200,.25,sfx,.7);
    for(let i=0;i<12;i++){const f=380+Math.random()*500;tone(f,t+.15+Math.random()*1.4,.11,'sine',.18,sfx,f*1.8)}},
  pop(){const t=ctx.currentTime;tone(220,t,.14,'sine',.6,sfx,1100);noise(t,.06,'highpass',2500,0,.3,sfx);
    const b=t+.06,o=ctx.createOscillator(),g=ctx.createGain(),f=o.frequency;o.type='triangle';
    f.setValueAtTime(200,b);f.exponentialRampToValueAtTime(520,b+.09);f.exponentialRampToValueAtTime(240,b+.25);f.exponentialRampToValueAtTime(420,b+.38);f.exponentialRampToValueAtTime(260,b+.56);f.exponentialRampToValueAtTime(330,b+.7);
    g.gain.setValueAtTime(.0001,b);g.gain.exponentialRampToValueAtTime(.45,b+.02);g.gain.exponentialRampToValueAtTime(.0001,b+.8);
    o.connect(g);g.connect(sfx);o.start(b);o.stop(b+.85)},
  whoosh(){noise(ctx.currentTime,.6,'bandpass',350,2400,.5,sfx,2)},
  letters(){const t=ctx.currentTime;LET.forEach((m,i)=>tone(mtof(m),t+(350+i*45+380)/1000,.22,'triangle',.22,sfx))},
  inc(){const t=ctx.currentTime;tone(523,t,.09,'triangle',.32,ui);tone(784,t+.07,.14,'triangle',.32,ui)},
  dec(){const t=ctx.currentTime;tone(659,t,.09,'triangle',.3,ui);tone(440,t+.07,.14,'triangle',.3,ui)},
  del(){const t=ctx.currentTime;noise(t,.28,'lowpass',2200,250,.4,ui,.8);tone(320,t,.22,'sine',.35,ui,110)},
  addcart(){const t=ctx.currentTime;noise(t,.05,'highpass',3000,0,.25,ui);tone(150,t,.12,'sine',.4,ui,70);tone(1318,t+.03,.4,'sine',.28,ui);tone(1976,t+.1,.5,'sine',.22,ui);tone(2637,t+.1,.3,'sine',.07,ui)},
  tick(i){tone(mtof([72,74,76,79,81][i%5]+12),ctx.currentTime,.1,'sine',.07,ui)},
  next(){const t=ctx.currentTime;tone(587,t,.08,'square',.1,ui);tone(880,t+.08,.16,'square',.1,ui)},
  swipe(){noise(ctx.currentTime,.35,'bandpass',500,2200,.35,ui,2)},
  swipe2(){noise(ctx.currentTime,.3,'bandpass',2200,500,.3,ui,2)},
  pay(){const t=ctx.currentTime;tone(988,t,.08,'square',.14,ui);tone(1319,t+.08,.45,'square',.14,ui);
    [60,64,67,72,76].forEach((m,i)=>tone(mtof(m),t+.45+i*.09,.35,'triangle',.25,ui));
    const c=t+.95;[72,76,79,84].forEach(m=>tone(mtof(m),c,.9,'sine',.16,ui));noise(c,.7,'highpass',5000,0,.12,ui)},
  chime(){const t=ctx.currentTime;[84,88,91,96].forEach((m,i)=>{tone(mtof(m),t+i*.07,.5,'sine',.2,sfx);tone(mtof(m)*2,t+i*.07,.3,'sine',.06,sfx)})}
};
const play=(n,a)=>{try{if(live())S[n](a)}catch(e){}};window.BMSound={play};
/* BGM: loop 8 birama, nada kotak musik + bass + hi-hat lembut */
const ST=60/108/2;
const CH=[[48,[60,64,67]],[45,[57,60,64]],[41,[53,57,60]],[43,[55,59,62]]];
const ML=[[76,0,72,76,79,0,76,72],[81,0,76,72,76,0,72,69],[72,0,77,76,72,0,69,72],[74,0,79,74,71,0,67,71],[79,76,72,76,79,84,79,76],[81,76,72,76,81,0,76,72],[77,72,69,72,77,81,77,72],[74,79,74,71,67,71,74,0]];
function bgmStep(n,t){
  const bar=(n>>3)&7,s=n&7,c=CH[bar&3],m=ML[bar][s];
  if(m){tone(mtof(m),t,.55,'sine',.16,bgm);tone(mtof(m)*2,t,.25,'sine',.04,bgm)}
  if(s===0||s===4){tone(mtof(c[0]),t,.4,'triangle',.3,bgm);tone(120,t,.14,'sine',.35,bgm,45)}
  if(s===6)tone(mtof(c[0]+7),t,.25,'triangle',.18,bgm);
  if(s===2||s===6)c[1].forEach(x=>tone(mtof(x),t,.22,'triangle',.07,bgm));
  if(s&1)noise(t,.04,'highpass',7000,0,.05,bgm);
}
function bgmOn(){
  if(timer||muted||!audio()||ctx.state!=='running')return;
  const n=ctx.currentTime;nextT=n+.1;stepN=0;
  bgm.gain.cancelScheduledValues(n);bgm.gain.setValueAtTime(bgm.gain.value,n);bgm.gain.linearRampToValueAtTime(.55,n+2);
  timer=setInterval(()=>{if(ctx.state!=='running')return;while(nextT<ctx.currentTime+.4){bgmStep(stepN,nextT);nextT+=ST;stepN=(stepN+1)%64}},100);
}
const bgmOff=()=>{clearInterval(timer);timer=0};
function unlock(cb){if(!audio()){if(cb)cb();return}const go=()=>{if(phase!=='run'&&!muted)bgmOn();if(cb)cb()};if(ctx.state==='running'){go();return}ctx.resume().then(go).catch(()=>{if(cb)cb()})}
document.addEventListener('visibilitychange',()=>{
  if(!ctx)return;
  if(document.hidden&&ctx.state==='running'){paused=true;ctx.suspend()}
  else if(!document.hidden&&paused){paused=false;ctx.resume()}
});
/* ---------- TOMBOL SUARA ---------- */
const snd=$('spSnd');
function paint(){snd.textContent=muted?'🔇':'🔊';snd.setAttribute('aria-pressed',String(!muted));snd.setAttribute('aria-label',muted?'Nyalakan musik':'Matikan musik')}
snd.addEventListener('click',()=>{
  if(!muted&&(!audio()||ctx.state!=='running')){unlock();return}
  muted=!muted;try{localStorage.setItem('bm_sound_v1',muted?'off':'on')}catch(e){}
  paint();audio();if(!ctx)return;
  master.gain.setTargetAtTime(muted?0:1,ctx.currentTime,.08);
  if(muted)setTimeout(()=>{if(muted)bgmOff()},400);else{ctx.resume();bgmOn()}
});
paint();
/* ---------- SPLASH ---------- */
const el=$('splash');
function end(){if(phase==='done')return;phase='done';el&&el.remove();root.classList.remove('sp-lock');snd.hidden=false;if(!muted){unlock();bgmOn()}}
function out(fast){
  if(phase!=='run')return;phase='out';timers.forEach(clearTimeout);
  if(fast&&sfx)sfx.gain.setTargetAtTime(0,ctx.currentTime,.03);
  bgmOn();
  const d=fast?380:700;
  el.querySelector('.sp-stage').animate([{transform:'scale(1)'},{transform:'scale(1.1)'}],{duration:d,easing:'ease-in',fill:'forwards'});
  const a=el.animate([{opacity:1},{opacity:0}],{duration:d,easing:'ease-in',fill:'forwards'});
  a.onfinish=end;setTimeout(end,d+400);
}
let timers=[];
const at=(ms,fn)=>timers.push(setTimeout(()=>{if(phase==='run')fn()},ms));
let splashDismissing=false;const UNLOCK_EV=['pointerdown','pointerup','touchstart','touchend','click','keydown','mousedown','wheel','pointermove','mousemove','touchmove','scroll'],SKIP_EV=['pointerdown','pointerup','touchstart','touchend','click','keydown','mousedown'];
function onGesture(e){const wasRunning=!!(ctx&&ctx.state==='running');if(phase==='done'&&wasRunning){UNLOCK_EV.forEach(v=>window.removeEventListener(v,onGesture,true));return}if(phase!=='run'){unlock();return}if(!wasRunning){unlock(()=>{if(ctx&&ctx.state==='running'&&phase==='run')play('water')});return}if(!SKIP_EV.includes(e.type))return;if(e.type==='keydown'&&![' ','Enter','Escape'].includes(e.key))return;if(e.type==='keydown')e.preventDefault();if(splashDismissing)return;splashDismissing=true;out(true)}
UNLOCK_EV.forEach(v=>window.addEventListener(v,onGesture,{capture:true,passive:true}));document.addEventListener('visibilitychange',()=>{if(!document.hidden)unlock()});
(function bootAudio(){let n=0;const t=setInterval(()=>{n++;if(!audio()||n>60){clearInterval(t);return}if(ctx.state==='running'){clearInterval(t);if(phase==='run')play('water');else bgmOn();return}ctx.resume().catch(()=>{});if(n===2){const h=document.querySelector('.sp-hint');if(h&&ctx.state!=='running')h.textContent='🔊 Ketuk atau gerakkan layar sekali untuk menyalakan suara'}},100)})();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!el||reduce){end()}
else try{
  root.classList.add('sp-lock');
  const row=$('spRow'),mw=$('spMw'),mitt=$('spMitt'),title=$('spTitle'),bub=$('spBub');
  title.innerHTML=[...'Breadmittens'].map((c,i)=>`<span class="${i<5?'a':'b'}">${c}</span>`).join('');
  const L=[...title.children];
  let b='';for(let i=0;i<16;i++){const s=6+Math.random()*18;b+=`<i style="left:${Math.random()*96}%;width:${s}px;height:${s}px;animation-delay:${(.3+Math.random()*1.7).toFixed(2)}s;animation-duration:${(1.8+Math.random()*1.4).toFixed(2)}s"></i>`}
  bub.innerHTML=b;
  try{document.fonts&&document.fonts.load('400 64px "Bagel Fat One"','Breadmittens')}catch(e){}
  const t0=performance.now();
  if(audio())ctx.resume().then(()=>{if(phase==='run'&&performance.now()-t0<600)play('water')}).catch(()=>{});
  let shift=0;
  const K=(t,o,e)=>({transform:t,offset:o,easing:e||'ease-in-out'});
  at(1750,()=>{ // logo pop
    row.style.setProperty('--fit',1);
    row.style.setProperty('--fit',Math.min(1,(innerWidth-24)/row.offsetWidth));
    shift=(row.offsetWidth-mw.offsetWidth)/2;mw.style.transform=`translateX(${shift}px)`;
    play('pop');
    mitt.animate([K('scale(0) translateY(60px)',0,'ease-out'),K('scale(.9,1.3) translateY(-34px) rotate(-6deg)',.35,'ease-in'),K('scale(1.2,.8) translateY(6px) rotate(4deg)',.55,'ease-out'),K('scale(.94,1.1) translateY(-10px) rotate(-2deg)',.72,'ease-in'),K('scale(1.03,.97)',.88),K('scale(1)',1)],{duration:1000,fill:'forwards'});
  });
  at(2750,()=>{ // geser kiri + judul
    play('whoosh');play('letters');
    mw.animate([K(`translateX(${shift}px)`,0,'ease-out'),K('translateX(-22px)',.55,'ease-in-out'),K('translateX(8px)',.78),K('translateX(-3px)',.9),K('translateX(0)',1)],{duration:1100,fill:'forwards'});
    mitt.animate([K('scale(1)',0,'ease-out'),K('scale(.9,1.12) translateY(-18px)',.3,'ease-in'),K('scale(1.08,.92)',.6,'ease-out'),K('scale(1)',1)],{duration:1000,fill:'forwards'});
    L.forEach((s,i)=>s.animate([
      {transform:'translateY(-130%) scale(.5,1.5)',opacity:0,offset:0,easing:'cubic-bezier(.5,0,1,.6)'},
      {transform:'translateY(0) scale(1.3,.7)',opacity:1,offset:.45,easing:'ease-out'},
      {transform:'translateY(-22%) scale(.9,1.12)',opacity:1,offset:.68,easing:'ease-in'},
      {transform:'translateY(0) scale(1.06,.94)',opacity:1,offset:.85,easing:'ease-out'},
      {transform:'translateY(0) scale(1)',opacity:1,offset:1}],{duration:760,delay:350+i*45,fill:'both'}));
  });
  at(4250,()=>play('chime'));
  at(4800,()=>out(false));
  at(9000,()=>out(true)); // pengaman
}catch(err){console.error('Splash error:',err);phase='out';end()}
})();

(()=>{
'use strict';
const P=(n,a)=>{try{window.BMSound&&BMSound.play(n,a)}catch(e){}};
const root=document.documentElement;
/* Bunyi: +/- jumlah, hapus, lanjut checkout */
let lastQty=0;
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b)return;
  const a=b.dataset.a,m=b.dataset.m;
  if(a==='inc'||m==='inc'){lastQty=Date.now();P('inc')}
  else if(a==='dec'||m==='dec'){lastQty=Date.now();P('dec')}
  else if(a==='del'||a==='delh'){lastQty=Date.now();P('del')}
  else if(b.id==='toCo')P('next');
},true);
/* Bunyi: masuk keranjang (jumlah di badge bertambah bukan dari tombol +/-) */
const cn=document.getElementById('cartN');
if(cn){let prev=+cn.textContent||0;
  new MutationObserver(()=>{const v=+cn.textContent||0;if(v>prev&&Date.now()-lastQty>250)P('addcart');prev=v}).observe(cn,{childList:true,characterData:true,subtree:true})}
/* Bunyi: pembayaran berhasil (bukti pesanan muncul) */
const rm=document.getElementById('receiptModal');
if(rm){let shown=!rm.hidden;
  new MutationObserver(()=>{const s=!rm.hidden;if(s&&!shown)P('pay');shown=s}).observe(rm,{attributes:true})}
/* Bunyi: scroll (nada pentatonik lembut tiap ~160px) */
let lastY=scrollY,acc=0,lastT=0,k=0;
addEventListener('scroll',()=>{
  const y=scrollY,now=performance.now();acc+=Math.abs(y-lastY);lastY=y;
  if(root.classList.contains('sp-lock'))return;
  if(acc>=160&&now-lastT>90){acc=0;lastT=now;P('tick',k++)}
},{passive:true});
/* Menu mobile: kotak dari samping */
const nav=document.getElementById('nav'),bg=document.getElementById('burger'),hd=document.getElementById('siteHeader');
if(nav&&bg&&hd){
  const mq=matchMedia('(min-width:768px)');
  const scrim=document.createElement('div');scrim.className='nav-scrim';hd.appendChild(scrim);
  const place=()=>nav.style.setProperty('--navtop',Math.round(hd.getBoundingClientRect().bottom+8)+'px');
  let was=false;
  const sync=()=>{
    const o=nav.classList.contains('open');
    root.classList.toggle('nav-open',o&&!mq.matches);
    bg.textContent=o?'✕':'☰';
    if(o)place();
    if(o!==was){was=o;if(!mq.matches)P(o?'swipe':'swipe2')}
  };
  new MutationObserver(sync).observe(nav,{attributes:true,attributeFilter:['class']});
  scrim.addEventListener('click',()=>{if(nav.classList.contains('open'))bg.click()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))bg.click()});
  addEventListener('resize',()=>{if(nav.classList.contains('open'))place()});
}
})();
