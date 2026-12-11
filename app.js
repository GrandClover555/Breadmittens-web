(()=>{
'use strict';

/* ===================== HELPERS & SECURITY ===================== */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=v=>String(v??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const cleanLine=v=>String(v??'').replace(/[\r\n\t]+/g,' ').trim();
const rp=n=>'Rp '+Math.max(0,Number(n)||0).toLocaleString('id-ID');
const isSafeImg=u=>typeof u==='string'&&(/^(data:image\/(png|jpeg|jpg|webp|gif);base64,[a-zA-Z0-9+/=]+)$/.test(u)||/^https:\/\/[^\s"'<>]+$/i.test(u));
const todayLocal=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const tomorrowLocal=()=>{const d=new Date(Date.now()+86400000);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

function announce(msg){
  const lr=$('#liveRegion');
  if(lr){lr.textContent='';setTimeout(()=>{lr.textContent=msg},30)}
}
function toast(msg){
  const w=$('#toastWrap');
  if(!w)return;
  const el=document.createElement('div');
  el.className='toast';
  el.textContent=msg;
  w.appendChild(el);
  announce(msg);
  setTimeout(()=>{el.remove()},3200);
}

/* ===================== SVG GRAPHICS ===================== */
const F=(x,y)=>`<g><circle cx="${x-9}" cy="${y}" r="3" fill="#2b1a12" stroke="none"/><circle cx="${x+9}" cy="${y}" r="3" fill="#2b1a12" stroke="none"/><path d="M${x-5} ${y+6}Q${x} ${y+12} ${x+5} ${y+6}" fill="none" stroke-width="3"/><circle cx="${x-16}" cy="${y+6}" r="3.5" fill="#ff8f86" stroke="none"/><circle cx="${x+16}" cy="${y+6}" r="3.5" fill="#ff8f86" stroke="none"/></g>`;
const SV=b=>'<svg class="ic" viewBox="0 0 100 100" stroke="#2b1a12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+b+'</svg>';
const ICONS={
  croissant:SV('<path d="M10 64C6 40 26 26 36 28C42 18 58 18 64 28C74 26 94 40 90 64C84 56 78 58 74 62C66 48 58 52 50 62C42 52 34 48 26 62C22 58 16 56 10 64Z" fill="#f2a93b"/><path d="M36 28C34 40 30 50 26 62M64 28C66 40 70 50 74 62" fill="none"/>'+F(50,42)),
  'roti-tawar':SV('<path d="M20 86V48C6 42 8 22 28 20C36 8 64 8 72 20C92 22 94 42 80 48V86Z" fill="#e8b36b"/><path d="M30 80V52C24 44 28 34 38 34H62C72 34 76 44 70 52V80Z" fill="#fff1cf"/>'+F(50,60)),
  baguette:SV('<g transform="rotate(-35 50 50)"><rect x="4" y="34" width="92" height="32" rx="16" fill="#e0a455"/><path d="M16 36l6 28M26 36l6 28M72 36l6 28M82 36l6 28" fill="none"/>'+F(50,48)+'</g>'),
  bagel:SV('<path fill-rule="evenodd" d="M50 10a40 40 0 1 0 .01 0ZM50 26a10 10 0 1 1 -.01 0Z" fill="#e8b46a"/><g fill="#fff1cf" stroke="none"><ellipse cx="22" cy="40" rx="3.5" ry="2"/><ellipse cx="78" cy="38" rx="3.5" ry="2"/><ellipse cx="30" cy="22" rx="3.5" ry="2"/><ellipse cx="70" cy="20" rx="3.5" ry="2"/></g>'+F(50,66)),
  pretzel:SV('<path d="M50 86C22 86 6 58 22 38C34 24 50 32 50 52C50 32 66 24 78 38C94 58 78 86 50 86Z" fill="#c98a54"/><path d="M32 56C38 66 62 66 68 56" fill="none"/><g fill="#fff1cf" stroke="none"><rect x="24" y="38" width="6" height="3" rx="1.5"/><rect x="70" y="40" width="6" height="3" rx="1.5"/><rect x="46" y="44" width="6" height="3" rx="1.5"/></g>'+F(50,72)),
  donat:SV('<path fill-rule="evenodd" d="M50 10a40 40 0 1 0 .01 0ZM50 26a10 10 0 1 1 -.01 0Z" fill="#e8b46a"/><path fill-rule="evenodd" d="M50 16C74 14 88 32 84 52C82 72 66 84 50 84C34 84 18 72 16 52C12 32 26 14 50 16ZM50 26a10 10 0 1 1 -.01 0Z" fill="#f48fb1"/><path d="M26 42l6-3M72 36l6 3M24 58l5 3M74 56l6-2M32 28l4 4" fill="none" stroke="#fff1cf" stroke-width="3"/>'+F(50,66)),
  cupcake:SV('<path d="M24 56L32 90H68L76 56Z" fill="#6ec1e4"/><path d="M42 62l2 26M58 62l-2 26" fill="none"/><path d="M16 58C8 42 26 36 30 36C28 22 46 20 52 24C62 16 78 24 70 36C90 38 92 54 84 58Z" fill="#f48fb1"/><circle cx="52" cy="13" r="7" fill="#e63b2e"/>'+F(50,46)),
  cookies:SV('<circle cx="50" cy="50" r="40" fill="#d79a5a"/><g fill="#5a3320" stroke="none"><ellipse cx="26" cy="34" rx="5" ry="4"/><ellipse cx="72" cy="28" rx="5" ry="4"/><ellipse cx="80" cy="56" rx="5" ry="4"/><ellipse cx="30" cy="70" rx="5" ry="4"/><ellipse cx="62" cy="80" rx="4" ry="3"/></g>'+F(50,50))
};
const MITT='<svg class="mitt" viewBox="0 0 120 140" stroke="#2b1a12" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="Maskot Mitty"><path d="M34 128V64C34 30 48 12 66 12C86 12 98 32 98 62V128Z" fill="#e63b2e"/><path d="M36 94C16 92 8 76 16 62C22 54 32 58 36 68" fill="#e63b2e"/><path d="M48 30C60 22 76 24 86 34" fill="none" stroke="#fff1cf" stroke-dasharray="4 6"/><rect x="30" y="104" width="72" height="26" rx="6" fill="#fff1cf"/><path d="M42 104v26M54 104v26M66 104v26M78 104v26M90 104v26" fill="none"/><g class="eyes-idle"><ellipse class="eye" cx="58" cy="60" rx="5" ry="6.5" fill="#2b1a12"/><ellipse class="eye" cx="82" cy="60" rx="5" ry="6.5" fill="#2b1a12"/></g><g class="eyes-happy" style="display:none"><path d="M52 62Q58 53 64 62" fill="none" stroke="#2b1a12" stroke-width="4"/><path d="M76 62Q82 53 88 62" fill="none" stroke="#2b1a12" stroke-width="4"/></g><path class="mouth-idle" d="M58 74Q70 88 82 74" fill="none"/><path class="mouth-smile" d="M54 71Q70 94 86 71" fill="none" stroke-width="4.5" style="display:none"/><path class="mouth-d" d="M57 72H83Q83 92 70 92Q57 92 57 72Z" fill="#7a2d1c" stroke="#2b1a12" stroke-width="3.5" style="display:none"/><circle class="cheek" cx="50" cy="72" r="5" fill="#ff9a8a"/><circle class="cheek" cx="90" cy="72" r="5" fill="#ff9a8a"/></svg>';
const ABOUT_SVGS=[
  '<svg viewBox="0 0 100 100" stroke="#2b1a12" stroke-width="4" stroke-linejoin="round" aria-hidden="true"><path d="M50 8C58 30 78 40 78 62C78 80 66 92 50 92C34 92 22 80 22 62C22 50 30 44 34 34C40 42 42 46 46 46C46 30 44 20 50 8Z" fill="#ff7a1a"/><path d="M50 52C56 62 64 66 64 76C64 84 58 88 50 88C42 88 36 84 36 76C36 68 46 62 50 52Z" fill="#ffd23f"/></svg>',
  '<svg viewBox="0 0 100 100" stroke="#2b1a12" stroke-width="4" stroke-linejoin="round" aria-hidden="true"><path d="M14 44L30 28H88L72 44Z" fill="#fff0a8"/><path d="M14 44H72V80H14Z" fill="#ffd23f"/><path d="M72 44L88 28V64L72 80Z" fill="#f2b705"/></svg>',
  MITT
];

/* ===================== DEFAULT STATE & STORAGE ===================== */
const KEYS={
  CMS:'bm_cms_v2',
  CART:'bm-cart',
  FAV:'bm-fav',
  INQ:'bm_inquiries_v2',
  THEME:'bm_theme_v1',
  AUTH:'bm_admin_auth_v2',
  SESS:'bm_admin_session_v2',
  USERS:'bm_users_v1',
  USER_SESS:'bm_user_session_v1'
};

const DEFAULT_CMS={
  brandName:'Breadmittens',
  waNumber:'6281234567890',
  heroTitlePre:'Hangat seperti sarung tangan,',
  heroTitleHl:'lembut seperti roti',
  heroSub:'Roti dan kue Breadmittens dipanggang sejak subuh, dikemas hangat, lalu diantar ke mejamu.',
  heroImage:'',
  marquee:'ROTI HANGAT ✦ DIPANGGANG SUBUH ✦ DIKEMAS HANGAT ✦ BREADMITTENS ✦ ',
  menuTitle:'Etalase hari ini',
  menuSub:'Pilihan pastry, dessert, donat, dan minuman favorit Breadmittens. Ketuk produk untuk melihat detail atau langsung tambahkan ke keranjang.',
  aboutTitle:'Dipanggang pelan, dibungkus hangat',
  aboutCards:[
    {title:'Oven menyala jam empat pagi',desc:'Adonan difermentasi semalaman supaya rasanya dalam dan teksturnya empuk.'},
    {title:'Mentega asli',desc:'Tanpa margarin. Aroma croissant kami datang dari mentega, bukan perasa.'},
    {title:'Dikemas agar tetap hangat',desc:'Setiap pesanan dibungkus kertas tebal, jadi roti masih hangat saat sampai di tanganmu.'}
  ],
  contactTitle:'Mampir, ovennya masih hangat',
  address:'Jl. Merdeka No. 88, Palembang',
  hoursLabel:'Setiap hari, 06.00 sampai 20.00 WIB',
  email:'hello@breadmittens.id',
  deliveryNote:'Pesanan sebelum jam 10.00 diantar hari yang sama. Pesanan lebih dari 20 buah mohon dipesan H-1.',
  footerCopy:'© 2026 Breadmittens. Dipanggang hangat setiap hari.',
  rules:{openHour:6,closeHour:20,sameDayCutoffHour:10,h1QtyThreshold:20},
  ovenBatches:[6,10,15],
  promos:[
    {code:'SUBUH10',type:'percent',value:10,minTotal:0,label:'Diskon Pagi 10%'},
    {code:'HANGAT5K',type:'fixed',value:5000,minTotal:25000,label:'Potongan Rp 5.000 (min. Rp 25rb)'},
    {code:'MITTENS15',type:'percent',value:15,minTotal:60000,label:'Diskon 15% (min. Rp 60rb)'}
  ],
  products:[
    {id:'croissant',n:'Croissant Butter',c:'Pastry',p:22000,t:'#e0a84a',st:12,icon:'croissant',img:'',featured:true,tags:['Bebas Kacang','Vegetarian'],d:'Berlapis puluhan lapisan tipis, renyah di luar dan lembut di dalam. Dipanggang sampai keemasan setiap pagi.',b:'Tepung terigu, mentega, susu, ragi',s:'1 buah, sekitar 90 g'},
    {id:'roti-tawar',n:'Roti Tawar Susu',c:'Roti',p:28000,t:'#f0d4a8',st:8,icon:'roti-tawar',img:'',featured:false,tags:['Bebas Kacang','Tanpa Telur'],d:'Remah halus dan empuk dengan rasa susu yang manis tipis. Cocok untuk sarapan, sandwich, atau dipanggang.',b:'Tepung roti, susu, gula, mentega, ragi',s:'1 loaf, sekitar 450 g'},
    {id:'baguette',n:'Baguette Bawang',c:'Roti',p:18000,t:'#d9a066',st:0,icon:'baguette',img:'',featured:false,tags:['Bebas Kacang','Tanpa Telur'],d:'Kulit tipis yang garing dengan bagian dalam lembut berlubang, diolesi mentega bawang putih.',b:'Tepung terigu, bawang putih, mentega, peterseli',s:'1 batang, sekitar 250 g'},
    {id:'bagel',n:'Bagel Wijen',c:'Roti',p:20000,t:'#c9b28a',st:15,icon:'bagel',img:'',featured:false,tags:['Bebas Kacang','Tanpa Telur'],d:'Padat dan kenyal, direbus sebentar lalu dipanggang dengan taburan wijen.',b:'Tepung roti, madu, wijen, ragi',s:'1 buah, sekitar 110 g'},
    {id:'pretzel',n:'Pretzel Keju',c:'Pastry',p:17000,t:'#c98a54',st:6,icon:'pretzel',img:'',featured:false,d:'Pretzel asin gurih dengan lelehan keju di atasnya. Paling enak saat masih hangat.',b:'Tepung terigu, keju cheddar, garam laut, ragi',s:'1 buah, sekitar 100 g'},
    {id:'donat',n:'Donat Glaze',c:'Pastry',p:10000,t:'#e8a8b0',st:20,icon:'donat',img:'',featured:false,d:'Donat lembut dengan glaze gula tipis yang meleleh di mulut.',b:'Tepung terigu, telur, susu, gula glaze',s:'1 buah, sekitar 70 g'},
    {id:'cupcake',n:'Cupcake Stroberi',c:'Kue manis',p:15000,t:'#f0b5c2',st:4,icon:'cupcake',img:'',featured:false,d:'Sponge vanila yang basah dengan krim stroberi segar di atasnya.',b:'Tepung, telur, mentega, stroberi, vanila',s:'1 buah, sekitar 85 g'},
    {id:'cookies',n:'Choco Chip Cookies',c:'Kue manis',p:12000,t:'#c79a6a',st:30,icon:'cookies',img:'',featured:false,d:'Tebal, pinggirannya renyah dan tengahnya chewy, penuh keping cokelat.',b:'Tepung, mentega, gula merah, cokelat chip',s:'3 keping, sekitar 120 g'}
  ]
};

const clone=o=>JSON.parse(JSON.stringify(o));
function loadJSON(key,fallback){
  try{const raw=localStorage.getItem(key);return raw?JSON.parse(raw):clone(fallback)}
  catch(e){return clone(fallback)}
}
function saveJSON(key,val){
  try{localStorage.setItem(key,JSON.stringify(val));return true}
  catch(e){toast('Penyimpanan browser penuh. Gunakan gambar berukuran lebih kecil.');return false}
}

// BREADMITTENS_MENU_V19 is loaded from ./js/products.js
let cms=loadJSON(KEYS.CMS,DEFAULT_CMS);
if(!cms||!Array.isArray(cms.products))cms=clone(DEFAULT_CMS);
if(!cms.rules)cms.rules=clone(DEFAULT_CMS.rules);
if(!Array.isArray(cms.promos))cms.promos=clone(DEFAULT_CMS.promos);
if(!Array.isArray(cms.ovenBatches))cms.ovenBatches=clone(DEFAULT_CMS.ovenBatches);
// One-time menu migration: replace the starter catalog with the 19 Breadmittens menu items.
try{if(localStorage.getItem('bm_menu_assets_v24')!=='1'){cms.products=clone(BREADMITTENS_MENU_V19);saveJSON(KEYS.CMS,cms);localStorage.setItem('bm_menu_assets_v24','1');}}catch(e){cms.products=clone(BREADMITTENS_MENU_V19)}
let inquiries=loadJSON(KEYS.INQ,[]);
if(!Array.isArray(inquiries))inquiries=[];
const DEFAULT_REVIEWS={
  croissant:[{name:'Nadya',rating:5,text:'Lapisan menteganya renyah banget dan masih hangat pas sampai!',date:'2026-12-01'}],
  'roti-tawar':[{name:'Bima',rating:5,text:'Empuk dan wangi susu, anak-anak suka buat bekal.',date:'2026-12-03'}]
};
let reviews=loadJSON('bm_reviews_v1',DEFAULT_REVIEWS);
if(!reviews||typeof reviews!=='object')reviews=clone(DEFAULT_REVIEWS);
function getProdRating(id){
  const list=reviews[id]||[];
  if(!list.length)return {avg:0,count:0};
  const avg=(list.reduce((a,r)=>a+Number(r.rating||5),0)/list.length).toFixed(1);
  return {avg,count:list.length};
}
let favs=loadJSON(KEYS.FAV,[]);
if(!Array.isArray(favs))favs=[];
let cart={};

let _prodMapCache=null;
const invalidateProdMap=()=>{_prodMapCache=null};
const byId=()=>{if(!_prodMapCache)_prodMapCache=Object.fromEntries(cms.products.map(p=>[p.id,p]));return _prodMapCache};

let hampersCart=loadJSON('bm_hampers_v1',[]);
if(!Array.isArray(hampersCart))hampersCart=[];

function validateCart(){
  const raw=loadJSON(KEYS.CART,{});
  const map=byId(),clean={};
  if(raw&&typeof raw==='object'&&!Array.isArray(raw)){
    Object.keys(raw).forEach(id=>{
      const q=Number(raw[id]);
      const item=map[id];
      if(item&&item.st>0&&Number.isInteger(q)&&q>0){
        clean[id]=Math.min(q,item.st,99);
      }
    });
  }
  cart=clean;
  saveJSON(KEYS.CART,cart);
}
validateCart();
favs=favs.filter(id=>byId()[id]);

/* ===================== AUTH (SHA-256) ===================== */
async function hashPass(str){
  const data=new TextEncoder().encode('bm-salt-2026:'+str);
  if(crypto&&crypto.subtle){
    const buf=await crypto.subtle.digest('SHA-256',data);
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
  }
  let h=0;for(let i=0;i<str.length;i++){h=((h<<5)-h)+str.charCodeAt(i);h|=0}
  return 'fb_'+h;
}
async function getAuth(){
  const saved=loadJSON(KEYS.AUTH,null);
  if(saved&&saved.user&&saved.hash)return saved;
  const def={user:'admin',hash:await hashPass('breadmittens2026')};
  saveJSON(KEYS.AUTH,def);
  return def;
}
function isLoggedIn(){
  try{return sessionStorage.getItem(KEYS.SESS)==='1'}catch(e){return false}
}
function setLoggedIn(on){
  try{if(on)sessionStorage.setItem(KEYS.SESS,'1');else sessionStorage.removeItem(KEYS.SESS)}catch(e){}
}

/* ===================== THEME ===================== */
function applyTheme(t){
  if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);
  else document.documentElement.removeAttribute('data-theme');
  try{localStorage.setItem(KEYS.THEME,t||'auto')}catch(e){}
  const ic=$('#themeIcon');
  if(ic){
    const isDark=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme:dark)').matches);
    ic.innerHTML=isDark
      ?'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
      :'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';
  }
}
try{applyTheme(localStorage.getItem(KEYS.THEME)||'auto')}catch(e){}
$('#themeBtn').addEventListener('click',()=>{
  const cur=document.documentElement.getAttribute('data-theme');
  const next=cur==='dark'?'light':cur==='light'?'auto':'dark';
  applyTheme(next);
  toast('Tema diubah ke: '+(next==='auto'?'Otomatis':next==='dark'?'Gelap':'Terang'));
});

/* ===================== STOREFRONT RENDERING ===================== */
const prodSvg=p=>ICONS[p.icon]||ICONS.croissant;
const prodVisual=(p,cls='emo')=>{
  if(isSafeImg(p.img)) return `<img class="${cls}-photo" src="${esc(p.img)}" alt="${esc(p.n)}" loading="lazy">`;
  return `<span class="${cls}">${prodSvg(p)}</span>`;
};

/* Seragamkan ukuran foto menu.
   Isi tiap PNG beda-beda (makanan cuma 43%–88% dari kanvas 512px), jadi CSS saja tidak cukup.
   Saat foto selesai dimuat, ruang transparan di tepinya dipotong → semua makanan jadi "pas kotak". */
const _trimCache=new Map();
function _trimTransparent(el){
  const src=el.currentSrc||el.src;
  if(_trimCache.has(src)) return _trimCache.get(src);
  let out=src;
  try{
    const w=el.naturalWidth,h=el.naturalHeight;
    if(w>8&&h>8){
      const c=document.createElement('canvas');c.width=w;c.height=h;
      const g=c.getContext('2d',{willReadFrequently:true});
      g.drawImage(el,0,0);
      const d=g.getImageData(0,0,w,h).data;
      const col=new Uint16Array(w),row=new Uint16Array(h);
      for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>24){col[x]++;row[y]++}
      let x0=0,x1=w-1,y0=0,y1=h-1;
      while(x0<x1&&col[x0]<2)x0++;while(x1>x0&&col[x1]<2)x1--;
      while(y0<y1&&row[y0]<2)y0++;while(y1>y0&&row[y1]<2)y1--;
      const cw=x1-x0+1,ch=y1-y0+1;
      if(cw>8&&ch>8&&(cw<w||ch<h)){
        const o=document.createElement('canvas');o.width=cw;o.height=ch;
        o.getContext('2d').drawImage(c,x0,y0,cw,ch,0,0,cw,ch);
        out=o.toDataURL('image/png');
      }
    }
  }catch(e){/* gambar dari URL luar (CORS) → biarkan ukuran aslinya */}
  _trimCache.set(src,out);
  return out;
}
function _normPhoto(el){
  if(!(el instanceof HTMLImageElement)||!el.classList.contains('emo-photo')||el.dataset.trimmed) return;
  if(el.dataset.trimming){el.dataset.trimmed='1';return}          // ini load dari versi yang sudah dipotong
  const out=_trimTransparent(el);
  if(out===(el.currentSrc||el.src)){el.dataset.trimmed='1';return}
  el.dataset.trimming='1';el.src=out;
}
document.addEventListener('load',e=>_normPhoto(e.target),true);
document.addEventListener('error',e=>{const t=e.target;if(t instanceof HTMLImageElement&&t.classList.contains('emo-photo'))t.dataset.trimmed='1'},true);
window.addEventListener('load',()=>document.querySelectorAll('img.emo-photo:not([data-trimmed])').forEach(el=>{if(el.complete&&el.naturalWidth)_normPhoto(el)}));

function updateStoreStatus(){
  const now=new Date(),hr=now.getHours();
  const r=cms.rules||DEFAULT_CMS.rules;
  const open=hr>=r.openHour&&hr<r.closeHour;
  $('#storeStatusDot').className='dot'+(open?'':' closed');
  $('#storeStatusText').textContent=open
    ?`Buka sekarang (${String(r.openHour).padStart(2,'0')}.00–${String(r.closeHour).padStart(2,'0')}.00 WIB)`
    :`Tutup sekarang · Pesanan masuk antrean esok hari`;
}

function renderCMSContent(){
  $('#brandNameText').textContent=cms.brandName;
  document.title=cms.brandName+' — Roti & Kue Panggang Hangat';
  const ht=$('#heroTitle');delete ht.dataset.splitDone;ht.innerHTML=`${esc(cms.heroTitlePre)} <span class="hero-hl">${esc(cms.heroTitleHl)}</span>`;
  $('#heroSub').textContent=cms.heroSub;
  const heroArt=$('#heroArt');
  heroArt.innerHTML='<span data-mitt>'+MITT+'</span>'+(isSafeImg(cms.heroImage)?`<img src="${esc(cms.heroImage)}" alt="${esc(cms.brandName)}" onerror="this.remove()">`:'');
  $$('[data-mitt]').forEach(el=>{if(!el.innerHTML.trim())el.innerHTML=MITT});

  const mqText=esc((cms.marquee||'ROTI HANGAT ✦ ').repeat(4));
  $('#marqueeTrack').innerHTML=`<span>${mqText}</span><span>${mqText}</span>`;

  $('#menuTitle').textContent=cms.menuTitle;
  $('#menuSub').textContent=cms.menuSub;
  $('#aboutTitle').textContent=cms.aboutTitle;
  $('#aboutNotes').innerHTML=(cms.aboutCards||[]).map((c,idx)=>`
    <div class="card note" data-note-idx="${idx}" role="button" tabindex="0" aria-label="Putar suara: ${esc(c.title)}">
      <span class="emo" style="display:block">${ABOUT_SVGS[idx%ABOUT_SVGS.length]}</span>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.desc)}</p>
    </div>`).join('');
  function aboutSound(idx){
    try{
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
      const ctx=new C(),t=ctx.currentTime;
      if(idx===0){for(let i=0;i<7;i++){const o=ctx.createOscillator(),g=ctx.createGain(),n=t+i*.07;o.type='sawtooth';o.frequency.setValueAtTime(110+Math.random()*90,n);g.gain.setValueAtTime(.06,n);g.gain.exponentialRampToValueAtTime(.001,n+.08);o.connect(g).connect(ctx.destination);o.start(n);o.stop(n+.09)}}
      else if(idx===1){ // mentega: creamy squish, lembut dan bulat
        const o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=520;o.type='sine';o.frequency.setValueAtTime(240,t);o.frequency.exponentialRampToValueAtTime(96,t+.42);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.11,t+.045);g.gain.exponentialRampToValueAtTime(.001,t+.52);o.connect(f).connect(g).connect(ctx.destination);o.start(t);o.stop(t+.55);
        const o2=ctx.createOscillator(),g2=ctx.createGain();o2.type='triangle';o2.frequency.setValueAtTime(480,t);o2.frequency.exponentialRampToValueAtTime(260,t+.2);g2.gain.setValueAtTime(.025,t);g2.gain.exponentialRampToValueAtTime(.001,t+.25);o2.connect(g2).connect(ctx.destination);o2.start(t);o2.stop(t+.27);
      }else{[740,990,880].forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),n=t+i*.11;o.type='sine';o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f*1.15,n+.08);g.gain.setValueAtTime(.08,n);g.gain.exponentialRampToValueAtTime(.001,n+.18);o.connect(g).connect(ctx.destination);o.start(n);o.stop(n+.2)})}
      setTimeout(()=>ctx.close(),1200);
    }catch(e){}
  }
  $$('#aboutNotes .note').forEach(card=>{const fire=()=>{const idx=+card.dataset.noteIdx;card.classList.add('sound-on');setTimeout(()=>card.classList.remove('sound-on'),450);aboutSound(idx)};card.addEventListener('click',fire);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fire()}})});

  $('#contactTitle').textContent=cms.contactTitle;
  $('#infoAddress').textContent=cms.address;
  $('#infoHours').textContent=cms.hoursLabel;
  $('#infoEmail').textContent=cms.email;
  $('#infoDelivery').textContent=cms.deliveryNote;
  $('#footerCopy').textContent=cms.footerCopy;
  updateStoreStatus();
}

const view={cat:'Semua',q:'',sort:'default'};
function getCategories(){
  const cats=new Set(cms.products.map(p=>p.c).filter(Boolean));
  return ['Semua',...cats,'Bebas Kacang','Tanpa Telur','Favorit'];
}
function renderChips(){
  const cats=getCategories();
  if(!cats.includes(view.cat))view.cat='Semua';
  $('#chips').innerHTML=cats.map(c=>`<button class="chip"${c==='Favorit'?' id="favChip"':''} type="button" data-c="${esc(c)}" aria-pressed="${c===view.cat}">${c==='Favorit'?'♥ Favorit ('+favs.length+')':esc(c)}</button>`).join('');
}

function renderGrid(){
  const q=view.q.trim().toLowerCase();
  let list=cms.products.filter(p=>{
    const tags=Array.isArray(p.tags)?p.tags:[];
    const inCat=view.cat==='Semua'||(view.cat==='Favorit'?favs.includes(p.id):view.cat==='Bebas Kacang'||view.cat==='Tanpa Telur'?tags.includes(view.cat):p.c===view.cat);
    const inSearch=!q||(p.n+' '+p.c+' '+p.b+' '+p.d).toLowerCase().includes(q);
    return inCat&&inSearch;
  });
  if(view.sort==='asc')list=[...list].sort((a,b)=>a.p-b.p);
  else if(view.sort==='desc')list=[...list].sort((a,b)=>b.p-a.p);

  const grid=$('#grid');
  grid.innerHTML=list.map((i,idx)=>{
    const isFav=favs.includes(i.id);
    const tilt=i.featured?'':(idx%2===0?' tilt-l':' tilt-r');
    return `<article class="card prod${i.st?'':' out'}${i.featured?' is-featured':''}${tilt}" data-id="${esc(i.id)}">
      <div class="pic" style="--tint:${esc(i.t||'#e0a84a')}">
        ${prodVisual(i,'emo')}
        ${i.featured?'<span class="badge-feat">Andalan</span>':''}
        ${i.st<=5?`<span class="stok">${i.st?'Sisa '+i.st:'Habis'}</span>`:''}
        <span class="tag">${esc(i.c)}</span>
        <button class="fav" type="button" aria-pressed="${isFav}" aria-label="${isFav?'Hapus dari favorit':'Simpan ke favorit'}">${isFav?'♥':'♡'}</button>
      </div>
      <h3><button class="open" type="button">${esc(i.n)}</button></h3>
      ${(()=>{const rt=getProdRating(i.id);return rt.count?`<div class="rating-badge">★ ${rt.avg} <span class="muted">(${rt.count})</span></div>`:''})()}
      <p>${esc((i.d||'').split('.')[0])}.</p>
      <div class="row">
        <b class="price">${rp(i.p)}</b>
        <button class="add" type="button"${i.st?'':' disabled'}>${i.st?'+ Tambah':'Habis'}</button>
      </div>
    </article>`;
  }).join('');
  $('#none').hidden=list.length>0;
}

/* ===================== CART & CHECKOUT ===================== */
let activePromo=null;
const cartCount=()=>Object.values(cart).reduce((a,b)=>a+b,0)+hampersCart.reduce((s,h)=>s+h.size,0);
const cartSubtotal=()=>{
  const map=byId();
  const reg=Object.keys(cart).reduce((sum,id)=>sum+(map[id]?map[id].p*cart[id]:0),0);
  const hamp=hampersCart.reduce((sum,h)=>sum+(h.finalPrice||0),0);
  return reg+hamp;
};
const calcDiscount=(sub)=>{
  if(!activePromo)return 0;
  if(sub<(activePromo.minTotal||0))return 0;
  if(activePromo.type==='percent')return Math.round(sub*(activePromo.value/100));
  return Math.min(sub,activePromo.value||0);
};
const calcShipping=(sub)=>{
  const m=$('#metode');if(!m||m.value!=='Antar ke alamat')return 0;
  if(sub>=150000)return 0;
  const z=$('#zonaSelect');return z?Number(z.value||0):8000;
};
const cartTotal=()=>{const sub=cartSubtotal();return Math.max(0,sub-calcDiscount(sub))};

function checkBusinessRules(){
  const r=cms.rules||DEFAULT_CMS.rules;
  const hr=new Date().getHours();
  const totalQty=cartCount();
  const metode=$('#metode').value;
  const msgs=[];
  let forceNextDay=false;

  if(hr<r.openHour||hr>=r.closeHour){
    msgs.push(`Toko tutup (${String(r.openHour).padStart(2,'0')}.00–${String(r.closeHour).padStart(2,'0')}.00 WIB). Pesanan akan dijadwalkan untuk besok.`);
    forceNextDay=true;
  }else if(metode==='Antar ke alamat'&&hr>=r.sameDayCutoffHour){
    msgs.push(`Sudah lewat jam ${String(r.sameDayCutoffHour).padStart(2,'0')}.00 WIB. Pesan antar dijadwalkan untuk besok (H+1).`);
    forceNextDay=true;
  }
  if(totalQty>r.h1QtyThreshold){
    msgs.push(`Total pesanan ${totalQty} buah (> ${r.h1QtyThreshold} buah) wajib dipesan minimal H-1.`);
    forceNextDay=true;
  }
  return {msgs,forceNextDay};
}

function renderCart(){
  const map=byId();
  const ids=Object.keys(cart).filter(id=>map[id]);
  const hasItems=ids.length>0||hampersCart.length>0;
  const regHtml=ids.map(id=>{
    const i=map[id],q=cart[id];
    return `<li class="ci" data-id="${esc(id)}">
      <div class="th" style="--tint:${esc(i.t||'#e0a84a')}">${prodVisual(i,'')}</div>
      <div>
        <b>${esc(i.n)}</b>
        <div class="muted">${rp(i.p)}</div>
        <div class="qty">
          <button type="button" data-a="dec" aria-label="Kurangi jumlah">−</button>
          <span>${q}</span>
          <button type="button" data-a="inc" aria-label="Tambah jumlah">+</button>
        </div>
      </div>
      <div class="end">
        <b>${rp(i.p*q)}</b>
        <button class="rm" type="button" data-a="del">Hapus</button>
      </div>
    </li>`;
  }).join('');
  const hampHtml=hampersCart.map((h,idx)=>`
    <li class="ci" data-hid="${esc(h.id)}">
      <div class="th" style="--tint:#ffc93c"><span style="font-size:1.7rem">🎁</span></div>
      <div>
        <b>Kotak Hampers Isi ${h.size}</b>
        <div class="muted" style="font-size:.78rem">${esc(h.summary)}</div>
        ${h.note?`<div class="muted" style="font-size:.76rem"><i>"${esc(h.note)}"</i></div>`:''}
      </div>
      <div class="end">
        <b>${rp(h.finalPrice)}</b>
        <button class="rm" type="button" data-a="delh" data-hidx="${idx}">Hapus</button>
      </div>
    </li>`).join('');

  $('#cartList').innerHTML=hasItems?(regHtml+hampHtml):`<li class="empty"><p><b>Keranjangmu masih kosong.</b></p><p class="muted">Pilih roti dari etalase, lalu tekan Tambah.</p><button class="btn sm" type="button" data-a="shop">Lihat etalase</button></li>`;

  // Cross-sell 2 in-stock items not yet in cart
  const suggestions=cms.products.filter(x=>x.st>0&&!cart[x.id]).slice(0,2);
  const xBox=$('#xsellBox');
  if(hasItems&&suggestions.length&&panel&&!panel.classList.contains('mode-co')){
    xBox.hidden=false;
    $('#xsellList').innerHTML=suggestions.map(sg=>`
      <div class="xsell-item">
        <div><b>${esc(sg.n)}</b><div class="muted">${rp(sg.p)}</div></div>
        <button class="btn sm" type="button" data-xsell="${esc(sg.id)}" style="min-height:30px;padding:.2rem .55rem;font-size:.76rem">+</button>
      </div>`).join('');
  }else{
    xBox.hidden=true;
  }

  const sub=cartSubtotal();
  const disc=calcDiscount(sub);
  const ship=panel&&panel.classList.contains('mode-co')?calcShipping(sub):0;
  const tot=Math.max(0,sub-disc+ship);
  $('#total').textContent=rp(Math.max(0,sub-disc));
  $('#coTotal').textContent=rp(tot);
  const sRow=$('#coShipRow');
  if(sRow){
    const isAntar=$('#metode')?.value==='Antar ke alamat';
    sRow.hidden=!isAntar;
    $('#coShipVal').textContent=ship===0&&isAntar?'GRATIS':rp(ship);
  }
  const dRow=$('#coDiscRow');
  if(dRow){dRow.hidden=disc<=0;$('#coDiscVal').textContent='-'+rp(disc)}
  $('#toCo').disabled=!hasItems;

  const r=cms.rules||DEFAULT_CMS.rules;
  const qty=cartCount();
  const warnEl=$('#cartRuleWarn');
  if(qty>r.h1QtyThreshold){
    warnEl.hidden=false;
    warnEl.textContent=`Pesanan ${qty} buah melebihi batas ${r.h1QtyThreshold} buah. Wajib pemesanan H-1.`;
  }else{
    warnEl.hidden=true;
  }
}

function syncCart(bump){
  saveJSON(KEYS.CART,cart);
  const cnt=cartCount();
  $('#cartN').textContent=cnt;
  const btn=$('#cartBtn');
  if(bump){
    btn.classList.remove('bump');void btn.offsetWidth;btn.classList.add('bump');
    announce(`Keranjang diperbarui: ${cnt} item`);
  }
  renderCart();
  updateCheckoutRulesUI();
}

function addToCart(id,q=1){
  const item=byId()[id];
  if(!item||item.st<=0){toast('Stok produk sedang habis.');return {added:0,reason:'empty'}}
  const cur=cart[id]||0;
  const maxAllowed=Math.min(item.st,99);
  const next=Math.min(maxAllowed,cur+q);
  const added=next-cur;
  if(added<=0){
    toast(`Maksimal stok (${item.st}) untuk ${item.n} sudah ada di keranjang.`);
    return {added:0,reason:'cap'};
  }
  cart[id]=next;
  syncCart(true);
  if(added<q){
    toast(`Hanya ${added} ${item.n} ditambahkan (batas stok ${item.st} tercapai).`);
  }
  return {added,partial:added<q};
}

function setCartQty(id,q){
  const item=byId()[id];
  if(!item||q<=0)delete cart[id];
  else cart[id]=Math.min(item.st,99,q);
  syncCart(false);
  if(!Object.keys(cart).length)setCo(false);
}

/* ===================== LAYER / DIALOG FOCUS TRAP ===================== */
let activeLayer=null,lastOpener=null;
const bgNodes=['#siteHeader','#siteMain','#siteFooter'];
function getFocusables(root){
  return $$('a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex]:not([tabindex="-1"])',root).filter(el=>!el.closest('[hidden]'));
}
function showLayer(el){
  if(activeLayer&&activeLayer!==el)hideLayer(activeLayer,true);
  lastOpener=document.activeElement;
  activeLayer=el;
  el.hidden=false;
  document.documentElement.classList.add('lock');
  bgNodes.forEach(s=>{const n=$(s);if(n)n.inert=true});
  const focusables=getFocusables(el);
  if(focusables.length)focusables[0].focus();
}
function hideLayer(el,silent=false){
  if(!el||el.hidden)return;
  el.hidden=true;
  if(!silent){
    activeLayer=null;
    document.documentElement.classList.remove('lock');
    bgNodes.forEach(s=>{const n=$(s);if(n)n.inert=false});
    if(lastOpener&&typeof lastOpener.focus==='function')lastOpener.focus();
  }
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&activeLayer){e.preventDefault();hideLayer(activeLayer);return}
  if(e.key==='Tab'&&activeLayer){
    const f=getFocusables(activeLayer);
    if(!f.length)return;
    const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }
  if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==='a'){
    e.preventDefault();openAdminEntry();
  }
});

/* ===================== DRAWER & CHECKOUT EVENTS ===================== */
const drawer=$('#drawer'),panel=$('#drawer .panel'),co=$('#co');
const menuSheet=$('#mainMenuSheet'),menuFab=$('#menuFab');function openMainMenu(){menuSheet.hidden=false}function closeMainMenu(){menuSheet.hidden=true}
menuFab.addEventListener('click',openMainMenu);menuSheet.addEventListener('click',e=>{if(e.target.closest('[data-menu-close]'))closeMainMenu()});$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>{closeMainMenu();document.getElementById(b.dataset.goto)?.scrollIntoView({behavior:'smooth'})}));

function updateCheckoutRulesUI(){
  const {msgs,forceNextDay}=checkBusinessRules();
  const box=$('#coRulesBox');
  if(msgs.length){box.hidden=false;box.innerHTML=msgs.map(m=>'• '+esc(m)).join('<br>')}
  else box.hidden=true;
  const jWrap=$('#jadwalWrap'),jDate=$('#jadwalDate');
  const minD=forceNextDay?tomorrowLocal():todayLocal();
  jDate.min=minD;
  if(!jDate.value||jDate.value<minD)jDate.value=minD;
  jWrap.hidden=false;
}
function setCo(on){
  panel.classList.toggle('mode-co',on);
  co.hidden=!on;
  $('#drawerTitle').textContent=on?'Checkout':'Keranjang';
  $('#coErr').hidden=true;
  if(on){
    const u=getCurrentUser();
    if(u){
      if(!co.elements.nama.value)co.elements.nama.value=u.name;
      if(!co.elements.telepon.value)co.elements.telepon.value=u.phone;
    }
    $('#coTotal').textContent=rp(cartTotal());
    updateCheckoutRulesUI();
  }
}
$('#cartBtn').addEventListener('click',()=>{setCo(false);showLayer(drawer)});
$('#toCo').addEventListener('click',()=>{if(Object.keys(cart).length||hampersCart.length)setCo(true)});
$('#coBack').addEventListener('click',()=>setCo(false));
$('#metode').addEventListener('change',e=>{
  const isAntar=e.target.value==='Antar ke alamat';
  $('#almt').hidden=!isAntar;
  $('#zonaWrap').hidden=!isAntar;
  co.elements.alamat.required=isAntar;
  if(!isAntar)co.elements.alamat.value='';
  updateCheckoutRulesUI();renderCart();
});
$('#zonaSelect').addEventListener('change',()=>renderCart());
drawer.addEventListener('click',e=>{
  const xBtn=e.target.closest('[data-xsell]');
  if(xBtn){
    const res=addToCart(xBtn.dataset.xsell,1);
    if(res.added>0)spawnCrumbs(xBtn);
    return;
  }
  const b=e.target.closest('[data-close],[data-a]');if(!b)return;
  if(b.dataset.close!==undefined)return hideLayer(drawer);
  const a=b.dataset.a;
  if(a==='shop'){hideLayer(drawer);$('#menu').scrollIntoView({behavior:reduce?'auto':'smooth'});return}
  if(a==='delh'){
    hampersCart.splice(Number(b.dataset.hidx),1);
    saveJSON('bm_hampers_v1',hampersCart);syncCart(false);
    if(!Object.keys(cart).length&&!hampersCart.length)setCo(false);
    return;
  }
  const id=b.closest('.ci')?.dataset.id;if(!id)return;
  if(a==='inc')setCartQty(id,(cart[id]||0)+1);
  else if(a==='dec')setCartQty(id,(cart[id]||0)-1);
  else if(a==='del')setCartQty(id,0);
});

function buildWaMessage(order){
  const lines=[
    `Halo ${cms.brandName}, saya mau pesan (${order.orderId}):`,
    ...order.items.map(it=>`- ${it.qty}x ${it.name} (${rp(it.subtotal)})`),
    `Total: ${rp(order.total)}`,
    '',
    `Nama: ${order.customerName}`,
    `No. WA: ${order.phone}`,
    `Pembayaran: ${order.payment||'-'}`,
    `Jadwal: ${order.schedule}`
  ];
  if(order.method==='Antar ke alamat'&&order.address)lines.push(`Alamat: ${order.address}`);
  if(order.shippingFee>0)lines.push(`Ongkir: ${rp(order.shippingFee)}`);
  if(order.discount>0)lines.push(`Diskon (${order.promo}): -${rp(order.discount)}`);
  if(order.notes)lines.push(`Catatan: ${order.notes}`);
  return lines.join('\n');
}

$('#applyPromoBtn').addEventListener('click',()=>{
  const code=$('#promoInput').value.trim().toUpperCase();
  const st=$('#promoStatus');st.hidden=false;
  if(!code){activePromo=null;st.textContent='Masukkan kode promo.';st.style.color='#b8231a';renderCart();return}
  const found=(cms.promos||[]).find(x=>x.code.toUpperCase()===code);
  if(!found){activePromo=null;st.textContent='Kode promo tidak ditemukan.';st.style.color='#b8231a';renderCart();return}
  const sub=cartSubtotal();
  if(sub<(found.minTotal||0)){
    activePromo=null;st.textContent=`Minimal belanja ${rp(found.minTotal)} untuk kode ${found.code}.`;st.style.color='#b8231a';renderCart();return;
  }
  activePromo=found;
  st.textContent=`✓ ${found.label} diterapkan!`;st.style.color='#1f7a3e';
  renderCart();
});

function updatePaymentInfo(){const b=$('#payInfo');if(b)b.innerHTML='<b>'+esc(co.querySelector('input[name="pembayaran"]:checked')?.value||'')+'</b> Instruksi muncul sebelum Confirm.'}
function showPayPanel(cat){$$('.pay-cat').forEach(b=>b.classList.toggle('active',b.dataset.payCat===cat));$$('.pay-panel').forEach(p=>p.hidden=p.dataset.payPanel!==cat);const p=co.querySelector('.pay-panel[data-pay-panel="'+cat+'"]');if(p&&!p.querySelector('input:checked'))p.querySelector('input')?.click();updatePaymentInfo()}
$$('.pay-cat').forEach(b=>b.onclick=()=>showPayPanel(b.dataset.payCat));co.querySelectorAll('input[name="pembayaran"]').forEach(r=>r.onchange=updatePaymentInfo);updatePaymentInfo();
let mittTyping=false,mittTimer=null,mittAudio=null;const MITT_FACTS=['Fun fact: croissant yang baik punya 27 lapisan mentega tipis.','Fun fact: brownies fudgy lebih lembap karena lebih banyak cokelat lumer.','Fun fact: roti tawar lembut karena gluten dikembangkan saat diuleni.','Fun fact: aroma roti hangat berasal dari reaksi Maillard saat dipanggang.','Fun fact: mentega harus dingin saat membuat pastry agar lapisannya renyah.'];
function beep(f,d=.08,v=.05,t='sine',w=0){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!mittAudio)mittAudio=new C();const x=mittAudio,o=x.createOscillator(),g=x.createGain(),n=x.currentTime+w;o.type=t;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+.01);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(x.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
const heroArtEl=$('#heroArt'),IDLE_CLASSES=['idle-look','idle-walk','idle-hop','face-happy'];function clearIdle(){IDLE_CLASSES.forEach(c=>heroArtEl.classList.remove(c))}function isTalking(){return heroArtEl.classList.contains('mitt-talk')}
function stopMascot(){clearInterval(mittTimer);mittTyping=false;heroArtEl.classList.remove('mitt-talk','talk-done');$('#mittBubble')?.remove()}
function startMascot(){stopMascot();clearIdle();heroArtEl.classList.add('mitt-talk');beep(420,.1,.06,'triangle');const b=document.createElement('div');b.className='mitt-bubble';b.id='mittBubble';b.innerHTML='<span class="mb-label">Mitty bilang...</span><span id="mittFactText"></span><span class="caret" id="mittCaret"></span>';document.body.appendChild(b);const r=heroArtEl.getBoundingClientRect(),bw=Math.min(256,innerWidth*.9);b.style.left=Math.min(innerWidth-bw/2-8,Math.max(bw/2+8,r.left+r.width/2))+'px';b.style.transform='translateX(-50%)';b.style.top=Math.max(8,r.top+r.height*.1-b.offsetHeight-14)+'px';const text=$('#mittFactText'),fact=MITT_FACTS[Math.floor(Math.random()*MITT_FACTS.length)];let i=0;mittTyping=true;mittTimer=setInterval(()=>{if(!mittTyping)return;i++;text.textContent=fact.slice(0,i);if(i%2===0)beep(800,.025,.015,'square');if(i>=fact.length){clearInterval(mittTimer);mittTyping=false;heroArtEl.classList.add('talk-done');$('#mittCaret')?.remove()}},30)}
heroArtEl.addEventListener('click',()=>{if(isTalking())stopMascot();else startMascot()});
window.addEventListener('scroll',()=>{if(isTalking()){stopMascot();clearIdle()}},{passive:true});
const IDLE_SET={look:{cls:['idle-look'],ms:2900},walk:{cls:['idle-walk','face-happy'],ms:3300},hop:{cls:['idle-hop','face-happy'],ms:1800}};let idleBag=[],idleLast='';function nextIdle(){if(!idleBag.length){idleBag=Object.keys(IDLE_SET).sort(()=>Math.random()-.5);if(idleBag[0]===idleLast)idleBag.push(idleBag.shift())}idleLast=idleBag.shift();return idleLast}function runIdle(){if(isTalking()||document.hidden)return;const k=nextIdle(),d=IDLE_SET[k];clearIdle();void heroArtEl.offsetWidth;heroArtEl.classList.add(...d.cls);setTimeout(()=>{if(!isTalking())clearIdle()},d.ms)}setInterval(runIdle,10000);
let pendingCheckout=null;const BANK_ACC={BCA:'1234567890',Mandiri:'1370012345678',BRI:'002101234567890',BNI:'0123456789'};
function checkoutTotal(){const m=byId();let sub=0;Object.keys(cart).forEach(id=>{const p=m[id];if(p)sub+=p.p*Math.min(cart[id],p.st)});return Math.max(0,sub-calcDiscount(sub)+calcShipping(sub))}
function fakeQr(){let o='';for(let r=0;r<21;r++)for(let c=0;c<21;c++){const f=(r<7&&c<7)||(r<7&&c>13)||(r>13&&c<7);const on=f?(r===0||r===6||c===0||c===6||(r>=2&&r<=4&&c>=2&&c<=4)):((r*7+c*13+r*c)%5<2);o+='<i class="'+(on?'on':'')+'"></i>'}return'<div class="qr-fake">'+o+'</div>'}
function playOrderJingle(delay=0){try{const C=window.webkitAudioContext||window.AudioContext;if(!C)return;const x=new C(),t0=x.currentTime+delay;[523.25,659.25,783.99,1046.5,1318.51].forEach((f,i)=>{const o=x.createOscillator(),g=x.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t0+i*.13);g.gain.linearRampToValueAtTime(.15,t0+i*.13+.02);g.gain.exponentialRampToValueAtTime(.001,t0+i*.13+.42);o.connect(g).connect(x.destination);o.start(t0+i*.13);o.stop(t0+i*.13+.45)});setTimeout(()=>x.close(),(delay+1.5)*1000)}catch(e){}}
function renderPayConfirm(d){$('#paycTotal').textContent=rp(checkoutTotal());const body=$('#paycBody'),v=d.pembayaran;if(v==='QRIS')body.innerHTML='<div class="payc-box"><h4>Scan QRIS</h4><p>Scan kode dengan aplikasi bank atau e-wallet.</p>'+fakeQr()+'</div>';else if(v.startsWith('Transfer Bank')){const b=v.split(' - ')[1],n=BANK_ACC[b];body.innerHTML='<div class="payc-box"><h4>Transfer '+esc(b)+'</h4><div class="payc-code"><span>Rekening</span><b>'+n+'</b><button class="copy-btn" data-copy="'+n+'">Salin</button></div><div class="payc-code"><span>Nama</span><b>Breadmittens</b></div></div>'}else if(v.startsWith('E-Wallet'))body.innerHTML='<div class="payc-box"><h4>Bayar '+esc(v.split(' - ')[1])+'</h4><div class="payc-code"><span>Nomor</span><b>0812-3456-7890</b><button class="copy-btn" data-copy="081234567890">Salin</button></div></div>';else body.innerHTML='<div class="payc-box"><h4>COD</h4><p>Bayar tunai saat pesanan diterima.</p></div>';body.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy).then(()=>toast('Nomor disalin!'))})}
co.addEventListener('submit',e=>{e.preventDefault();const err=$('#coErr');err.hidden=true;if(!Object.keys(cart).length){err.textContent='Keranjang masih kosong.';err.hidden=false;return}const nama=cleanLine(co.elements.nama.value),tel=cleanLine(co.elements.telepon.value).replace(/[^\d+]/g,''),alamat=cleanLine(co.elements.alamat.value),catatan=cleanLine(co.elements.catatan.value),jadwal=co.elements.jadwal.value||todayLocal(),pembayaran=co.elements.pembayaran.value;if(nama.length<2||!/^(08|\+?628)\d{7,12}$/.test(tel)||alamat.length<8){err.textContent='Lengkapi nama, WhatsApp, dan alamat dengan benar.';err.hidden=false;return}pendingCheckout={nama,tel,metode:'Antar ke alamat',pembayaran,alamat,catatan,jadwal};renderPayConfirm(pendingCheckout);showLayer($('#payConfirmModal'))});
$('#payConfirmModal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))hideLayer($('#payConfirmModal'))});
$('#paycConfirmBtn').addEventListener('click',async()=>{if(!pendingCheckout)return;hideLayer($('#payConfirmModal'));const pr=$('#procOverlay');pr.hidden=false;$('#procMitt').innerHTML=MITT;playOrderJingle(2.3);await new Promise(r=>setTimeout(r,2300));finalizeOrder();pr.hidden=true});
function finalizeOrder(){const d=pendingCheckout;if(!d)return;const map=byId(),items=[];let sub=0;for(const id of Object.keys(cart)){const p=map[id],q=Math.min(cart[id],p?p.st:0);if(!p||q<=0)return;sub+=p.p*q;items.push({id:p.id,name:p.n,qty:q,price:p.p,subtotal:p.p*q})}const ship=calcShipping(sub),disc=calcDiscount(sub),total=Math.max(0,sub-disc+ship);items.forEach(it=>{if(map[it.id])map[it.id].st=Math.max(0,map[it.id].st-it.qty)});invalidateProdMap();saveJSON(KEYS.CMS,cms);const orderId='BM-'+todayLocal().replace(/-/g,'')+'-'+Math.floor(1000+Math.random()*9000);const order={id:orderId,orderId,type:'Pesanan',status:'Baru',demo:true,createdAt:new Date().toISOString(),customerName:d.nama,phone:d.tel,method:d.metode,payment:d.pembayaran,address:d.alamat,schedule:d.jadwal,notes:d.catatan,shippingFee:ship,discount:disc,items,total};inquiries.unshift(order);saveJSON(KEYS.INQ,inquiries);cart={};saveJSON(KEYS.CART,cart);co.reset();syncCart(false);renderGrid();hideLayer(drawer,true);const wa='https://wa.me/'+(cms.waNumber||'6281234567890').replace(/\D/g,'')+'?text='+encodeURIComponent(buildWaMessage(order));$('#osOrderId').textContent=orderId;$('#osTotal').textContent=rp(total);$('#osPay').textContent=order.payment;$('#osChatBtn').href=wa;$('#osTrackBtn').onclick=()=>{hideLayer($('#orderSuccessModal'));openOrderDetail(orderId)};$('#osHomeBtn').onclick=()=>{hideLayer($('#orderSuccessModal'));scrollTo({top:0,behavior:'smooth'})};pendingCheckout=null;showLayer($('#orderSuccessModal'))}
function fallbackCopy(text){
  const ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';
  document.body.appendChild(ta);ta.select();
  try{document.execCommand('copy');toast('Teks pesanan disalin!')}catch(e){toast('Gagal menyalin teks.')}
  ta.remove();
}
$('#receiptModal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))hideLayer($('#receiptModal'))});

/* ===================== PRODUCT MODAL & GRID INTERACTIONS ===================== */
let curProd=null,mq=1;
let recentIds=loadJSON('bm_recent_v1',[]);
if(!Array.isArray(recentIds))recentIds=[];
function pushRecent(id){
  recentIds=[id,...recentIds.filter(x=>x!==id)].slice(0,4);
  saveJSON('bm_recent_v1',recentIds);
  renderRecent();
}
function renderRecent(){
  const map=byId(),wrap=$('#recentWrap'),row=$('#recentRow');
  if(!wrap||!row)return;
  const list=recentIds.map(id=>map[id]).filter(Boolean);
  wrap.hidden=!list.length;
  row.innerHTML=list.map(pr=>`<button type="button" class="recent-chip" data-rec="${esc(pr.id)}">${prodSvg(pr)}<span>${esc(pr.n)}</span></button>`).join('');
}
function openItem(id){
  curProd=byId()[id];if(!curProd)return;
  pushRecent(id);
  mq=1;
  const isFav=favs.includes(curProd.id);
  $('#mBody').innerHTML=`
    <div class="mpic" style="--tint:${esc(curProd.t||'#e0a84a')}">${prodVisual(curProd,'emo')}</div>
    <div class="mtxt">
      <span class="muted">${esc(curProd.c)}</span>
      <h3 id="mTitle">${esc(curProd.n)}</h3>
      <p class="price">${rp(curProd.p)}</p>
      <p>${esc(curProd.d)}</p>
      ${Array.isArray(curProd.tags)&&curProd.tags.length?`<div class="diet-pills">${curProd.tags.map(t=>`<span class="diet-pill">✓ ${esc(t)}</span>`).join('')}</div>`:''}
      <dl>
        <dt>Bahan utama</dt><dd>${esc(curProd.b)}</dd>
        <dt>Porsi</dt><dd>${esc(curProd.s)}</dd>
        <dt>Stok</dt><dd>${curProd.st?'Tersedia '+curProd.st+' buah':'Habis'}</dd>
      </dl>
      <div class="mact">
        <div class="qty">
          <button type="button" data-m="dec" aria-label="Kurangi">−</button>
          <span id="mq">1</span>
          <button type="button" data-m="inc" aria-label="Tambah">+</button>
        </div>
        <button class="btn sm" type="button" data-m="add"${curProd.st?'':' disabled'}>${curProd.st?'Tambah ke keranjang':'Stok habis'}</button>
        <button class="ib" type="button" data-m="fav" aria-pressed="${isFav}">${isFav?'♥ Favorit':'♡ Favorit'}</button>
      </div>
      <div class="rev-box">
        <b style="font-size:.9rem">Ulasan Pembeli (${(reviews[curProd.id]||[]).length})</b>
        <div id="revList" style="display:grid;gap:.4rem;max-height:140px;overflow-y:auto">
          ${(reviews[curProd.id]||[]).length?(reviews[curProd.id]||[]).map(rv=>`<div class="rev-item"><b>${esc(rv.name)}</b> · <span style="color:#b8231a">${'★'.repeat(rv.rating)}</span><br>${esc(rv.text)}</div>`).join(''):'<span class="muted" style="font-size:.82rem">Belum ada ulasan. Jadilah yang pertama!</span>'}
        </div>
        <form id="revForm" style="display:grid;gap:.4rem">
          <div style="display:flex;gap:.4rem">
            <input class="fctl" name="rname" required maxlength="40" placeholder="Namamu" style="min-height:36px;padding:.3rem .6rem;font-size:.82rem">
            <select class="fctl" name="rrating" style="width:auto;min-height:36px;padding:.3rem .5rem;font-size:.82rem">
              <option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option>
            </select>
          </div>
          <div style="display:flex;gap:.4rem">
            <input class="fctl" name="rtext" required maxlength="160" placeholder="Tulis ulasan singkat..." style="min-height:36px;padding:.3rem .6rem;font-size:.82rem">
            <button class="btn ghost sm" type="submit" style="min-height:36px">Kirim</button>
          </div>
        </form>
      </div>
    </div>`;
  const rf=$('#revForm');
  if(rf)rf.onsubmit=ev=>{
    ev.preventDefault();
    const rn=cleanLine(rf.elements.rname.value).slice(0,40);
    const rr=Math.max(1,Math.min(5,parseInt(rf.elements.rrating.value,10)||5));
    const rt=cleanLine(rf.elements.rtext.value).slice(0,160);
    if(rn.length<2||rt.length<3){toast('Isi nama dan ulasan dengan lengkap.');return}
    if(!reviews[curProd.id])reviews[curProd.id]=[];
    reviews[curProd.id].unshift({name:rn,rating:rr,text:rt,date:todayLocal()});
    saveJSON('bm_reviews_v1',reviews);
    renderGrid();openItem(curProd.id);
    toast('Terima kasih atas ulasanmu!');
  };
  showLayer($('#modal'));
}
$('#modal').addEventListener('click',e=>{
  const b=e.target.closest('[data-close],[data-m]');if(!b)return;
  if(b.dataset.close!==undefined)return hideLayer($('#modal'));
  const m=b.dataset.m;
  if(m==='inc'||m==='dec'){
    mq=Math.max(1,Math.min(curProd.st||1,99,mq+(m==='inc'?1:-1)));
    $('#mq').textContent=mq;
  }else if(m==='fav'){
    toggleFav(curProd.id);
    const on=favs.includes(curProd.id);
    b.setAttribute('aria-pressed',String(on));
    b.textContent=on?'♥ Favorit':'♡ Favorit';
  }else if(m==='add'){
    const res=addToCart(curProd.id,mq);
    if(res.added>0){spawnCrumbs(b);hideLayer($('#modal'))}
  }
});

function toggleFav(id){
  favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];
  saveJSON(KEYS.FAV,favs);
  renderChips();
  renderGrid();
}

$('#grid').addEventListener('click',e=>{
  const card=e.target.closest('.prod');if(!card)return;
  const id=card.dataset.id;
  if(e.target.closest('.fav')){toggleFav(id);return}
  const addBtn=e.target.closest('.add');
  if(addBtn){
    const res=addToCart(id,1);
    if(res.added>0){
      spawnCrumbs(addBtn);
      addBtn.textContent='✓ Ditambahkan';
      setTimeout(()=>{if(addBtn.isConnected)addBtn.textContent=byId()[id]?.st?'+ Tambah':'Habis'},950);
    }
    return;
  }
  openItem(id);
});
$('#chips').addEventListener('click',e=>{
  const b=e.target.closest('.chip');if(!b)return;
  view.cat=b.dataset.c;
  renderChips();renderGrid();
});
let _qTimer=null;
$('#q').addEventListener('input',e=>{
  view.q=e.target.value;
  clearTimeout(_qTimer);
  _qTimer=setTimeout(renderGrid,120);
});
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!activeLayer&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')){
    e.preventDefault();$('#q').focus();
  }
});
const sortBtn=$('#sort'),sortMenu=$('#sortMenu');
function closeSortMenu(){sortMenu.hidden=true;sortBtn.setAttribute('aria-expanded','false')}
sortBtn.addEventListener('click',e=>{
  e.stopPropagation();
  const open=sortMenu.hidden;
  sortMenu.hidden=!open;
  sortBtn.setAttribute('aria-expanded',String(open));
});
sortMenu.addEventListener('click',e=>{
  const opt=e.target.closest('[data-val]');if(!opt)return;
  view.sort=opt.dataset.val;
  $('#sortLabel').textContent=opt.textContent;
  $$('.sort-opt',sortMenu).forEach(x=>x.setAttribute('aria-selected',String(x===opt)));
  closeSortMenu();
  renderGrid();
});
document.addEventListener('click',e=>{if(!e.target.closest('#sortWrap'))closeSortMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sortMenu.hidden)closeSortMenu()});

/* ===================== INQUIRY FORM ===================== */
$('#inqForm').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target,err=$('#inqErr');err.hidden=true;
  const nama=cleanLine(f.elements.nama.value).slice(0,60);
  const kontak=cleanLine(f.elements.kontak.value).slice(0,60);
  const pesan=cleanLine(f.elements.pesan.value).slice(0,400);
  if(nama.length<2||kontak.length<4||pesan.length<5){
    err.textContent='Mohon lengkapi nama, kontak, dan pesan Anda.';err.hidden=false;return;
  }
  const rec={
    id:'INQ-'+todayLocal().replace(/-/g,'')+'-'+String(Math.floor(1000+Math.random()*9000)),
    orderId:'INQ-'+String(Math.floor(1000+Math.random()*9000)),
    type:'Inquiry',
    status:'Baru',
    createdAt:new Date().toISOString(),
    customerName:nama,
    phone:kontak,
    method:'Pesan Kontak',
    schedule:todayLocal(),
    notes:pesan,
    items:[],
    total:0
  };
  inquiries.unshift(rec);
  saveJSON(KEYS.INQ,inquiries);
  f.reset();
  toast('Pertanyaan Anda terkirim! Membuka email ke admin...');
  const subj='Inquiry Breadmittens - '+nama,body='Nama: '+nama+'\nKontak: '+kontak+'\nTanggal: '+todayLocal()+'\n\nPesan:\n'+pesan;
  setTimeout(()=>{window.location.href='mailto:kirbchill@gmail.com?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(body)},700);
});

/* ===================== MOBILE NAV ===================== */
const nav=$('#nav'),burger=$('#burger');
const closeMenu=()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false')};
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',String(o))});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{closeMenu()}));
matchMedia('(min-width: 768px)').addEventListener('change',e=>{if(e.matches)closeMenu()});

/* ===================== VISITOR ACCOUNT & ADMIN LOGIN ===================== */
let adminTab='overview',editProdId=null;
function getCurrentUser(){
  try{const raw=sessionStorage.getItem(KEYS.USER_SESS);return raw?JSON.parse(raw):null}catch(e){return null}
}
function setCurrentUser(u){
  try{if(u)sessionStorage.setItem(KEYS.USER_SESS,JSON.stringify(u));else sessionStorage.removeItem(KEYS.USER_SESS)}catch(e){}
  updateAccountUI();
}
function updateAccountUI(){
  const lbl=$('#accountBtnLabel');if(!lbl)return;
  if(isLoggedIn()){lbl.textContent='Admin'}
  else{const u=getCurrentUser();lbl.textContent=u?u.name.split(' ')[0]:'Masuk'}
}
function switchAuthTab(mode){
  const isLogin=mode==='login';
  $('#authTabLogin').setAttribute('aria-selected',String(isLogin));
  $('#authTabReg').setAttribute('aria-selected',String(!isLogin));
  $('#loginForm').hidden=!isLogin;
  $('#regForm').hidden=isLogin;
  $('#loginErr').hidden=true;$('#regErr').hidden=true;
}
$('#authTabLogin').addEventListener('click',()=>switchAuthTab('login'));
$('#authTabReg').addEventListener('click',()=>switchAuthTab('reg'));

function openAccountEntry(){
  if(isLoggedIn()){openAdminDashboard();return}
  const u=getCurrentUser();
  if(u){renderAccountModal(u);showLayer($('#accountModal'));return}
  switchAuthTab('login');
  $('#loginForm').reset();$('#regForm').reset();
  showLayer($('#loginModal'));
}
function openAdminEntry(){
  if(isLoggedIn())openAdminDashboard();
  else{switchAuthTab('login');$('#loginErr').hidden=true;$('#loginForm').reset();showLayer($('#loginModal'))}
}
function renderAccountModal(u){
  const allMy=inquiries.filter(i=>i.type==='Pesanan'&&i.status!=='Dibatalkan'&&(i.phone===u.phone||i.customerName.toLowerCase()===u.name.toLowerCase()));
  const stamps=allMy.length%6||(allMy.length>0&&allMy.length%6===0?6:0);
  const myOrders=allMy.slice(0,5);
  $('#accBody').innerHTML=`
    <div class="rule-box"><b>${esc(u.name)}</b><br>Kontak: ${esc(u.phone)}<br>Akun: ${esc(u.user)}</div>
    <div>
      <b>Kartu Stempel Mittens (${stamps}/6)</b>
      <div class="stamps">${[1,2,3,4,5,6].map(n=>`<div class="stamp${n<=stamps?' on':''}">${n<=stamps?'🥐':n}</div>`).join('')}</div>
      <span class="muted" style="font-size:.78rem">${stamps>=6?'🎉 6 stempel terkumpul! Gunakan kode SUBUH10 atau klaim bonus di toko.':'Kumpulkan 6 pesanan untuk hadiah roti spesial.'}</span>
    </div>
    <div>
      <b>Riwayat Pesanan Terakhir</b>
      ${myOrders.length?`<ul style="margin:.4rem 0 0;padding-left:1.1rem;display:grid;gap:.35rem">${myOrders.map(o=>`<li><b>${esc(o.orderId)}</b> · ${rp(o.total)} <span class="pill-st ${esc(o.status)}">${esc(o.status)}</span></li>`).join('')}</ul>`:'<p class="muted" style="margin:.3rem 0 0">Belum ada riwayat pesanan di perangkat ini.</p>'}
    </div>`;
  $('#accOpenCmsBtn').hidden=!isLoggedIn();
}
$('#accountBtn').addEventListener('click',openAccountEntry);
$('#accountModal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))hideLayer($('#accountModal'))});
$('#accOpenCmsBtn').addEventListener('click',()=>{hideLayer($('#accountModal'),true);openAdminDashboard()});
$('#accLogoutBtn').addEventListener('click',()=>{
  setCurrentUser(null);setLoggedIn(false);hideLayer($('#accountModal'));
  toast('Anda telah keluar dari akun.');
});

$('#loginModal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))hideLayer($('#loginModal'))});
$('#loginForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const f=e.target,err=$('#loginErr');err.hidden=true;
  const u=f.elements.user.value.trim();
  const h=await hashPass(f.elements.pass.value);
  const auth=await getAuth();
  if(u===auth.user&&h===auth.hash){
    setLoggedIn(true);updateAccountUI();
    hideLayer($('#loginModal'),true);
    openAdminDashboard();
    toast('Selamat datang di Breadmittens CMS!');
    return;
  }
  const users=loadJSON(KEYS.USERS,[]);
  const found=users.find(x=>x.user.toLowerCase()===u.toLowerCase()&&x.hash===h);
  if(found){
    setCurrentUser({name:found.name,phone:found.phone,user:found.user});
    hideLayer($('#loginModal'));
    toast('Selamat datang kembali, '+found.name.split(' ')[0]+'!');
  }else{
    err.textContent='Username/email atau password salah.';err.hidden=false;
  }
});
$('#regForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const f=e.target,err=$('#regErr');err.hidden=true;
  const name=cleanLine(f.elements.name.value).slice(0,60);
  const phone=cleanLine(f.elements.phone.value).replace(/[^\d+]/g,'');
  const user=cleanLine(f.elements.user.value).slice(0,60);
  const pass=f.elements.pass.value;
  if(name.length<2){err.textContent='Nama minimal 2 huruf.';err.hidden=false;return}
  if(!/^(08|\+?628)\d{7,12}$/.test(phone)){err.textContent='Nomor WhatsApp tidak valid.';err.hidden=false;return}
  if(user.length<3){err.textContent='Email atau username minimal 3 karakter.';err.hidden=false;return}
  if(pass.length<6){err.textContent='Password minimal 6 karakter.';err.hidden=false;return}
  const users=loadJSON(KEYS.USERS,[]);
  if(users.some(x=>x.user.toLowerCase()===user.toLowerCase())||user.toLowerCase()==='admin'){
    err.textContent='Username atau email sudah terdaftar.';err.hidden=false;return;
  }
  const rec={name,phone,user,hash:await hashPass(pass)};
  users.push(rec);
  saveJSON(KEYS.USERS,users);
  setCurrentUser({name,phone,user});
  hideLayer($('#loginModal'));
  toast('Akun berhasil dibuat! Selamat datang, '+name.split(' ')[0]+'.');
});

$('#adminModal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))hideLayer($('#adminModal'))});
$('#adminLogoutBtn').addEventListener('click',()=>{
  setLoggedIn(false);updateAccountUI();hideLayer($('#adminModal'));toast('Anda telah keluar dari Admin CMS.');
});
$$('.tab-btn').forEach(b=>b.addEventListener('click',()=>{
  adminTab=b.dataset.tab;
  $$('.tab-btn').forEach(x=>x.setAttribute('aria-selected',String(x===b)));
  renderAdminTab();
}));

function openAdminDashboard(){
  renderAdminTab();
  showLayer($('#adminModal'));
}

function compressImageFile(file,maxDim=640){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=ev=>{
      const img=new Image();
      img.onload=()=>{
        let w=img.width,h=img.height;
        if(w>maxDim||h>maxDim){const r=Math.min(maxDim/w,maxDim/h);w=Math.round(w*r);h=Math.round(h*r)}
        const c=document.createElement('canvas');c.width=w;c.height=h;
        c.getContext('2d').drawImage(img,0,0,w,h);
        resolve(c.toDataURL('image/webp',0.82));
      };
      img.onerror=()=>reject(new Error('Gambar tidak valid'));
      img.src=ev.target.result;
    };
    reader.onerror=()=>reject(new Error('Gagal membaca file'));
    reader.readAsDataURL(file);
  });
}

function renderAdminTab(){
  const body=$('#adminBody');
  if(adminTab==='overview'){
    const lowStock=cms.products.filter(p=>p.st<=5).length;
    const newInq=inquiries.filter(i=>i.status==='Baru').length;
    const rev=inquiries.filter(i=>i.type==='Pesanan'&&i.status!=='Dibatalkan').reduce((s,i)=>s+(i.total||0),0);
    const waWarn=(cms.waNumber==='6281234567890')?`<div class="rule-box warn"><b>Perhatian:</b> Nomor WhatsApp masih placeholder (6281234567890). Ubah di tab <b>Edit Teks &amp; Gambar</b> agar pesanan tidak salah tujuan!</div>`:'';
    body.innerHTML=`
      ${waWarn}
      <div class="kpi-grid">
        <div class="kpi"><span>Total Produk</span><b>${cms.products.length}</b></div>
        <div class="kpi"><span>Stok Menipis (≤5)</span><b>${lowStock}</b></div>
        <div class="kpi"><span>Pesanan/Inquiry Baru</span><b>${newInq}</b></div>
        <div class="kpi"><span>Estimasi Omzet</span><b style="font-size:1.25rem">${rp(rev)}</b></div>
      </div>
      <div class="admin-box">
        <h4 style="font-size:1.25rem">Grafik Stok &amp; Performa Produk</h4>
        <canvas id="adminChart" class="chart-box" width="620" height="210"></canvas>
      </div>
      <div class="admin-box">
        <h4 style="font-size:1.3rem">Panduan Cepat CMS (How-To)</h4>
        <ol style="margin:0;padding-left:1.2rem;display:grid;gap:.45rem;font-size:.9rem">
          <li><b>Cara Update Teks &amp; Nomor WA:</b> Buka tab <b>Edit Teks &amp; Gambar</b>, ubah judul hero, deskripsi, alamat, jam buka, atau nomor WhatsApp, lalu klik <b>Simpan Pengaturan CMS</b>.</li>
          <li><b>Cara Kelola Produk &amp; Stok:</b> Buka tab <b>Kelola Produk</b> untuk menambah roti baru, mengedit harga/deskripsi, menandai produk sebagai <b>Andalan</b>, atau mengubah stok secara instan.</li>
          <li><b>Cara Update Gambar:</b> Di form Edit Produk (atau bagian Hero di tab Edit Teks), unggah file foto dari perangkat (otomatis dikompres) atau tempel URL gambar HTTPS.</li>
          <li><b>Cara Cek Pesanan &amp; Inquiry:</b> Buka tab <b>Pesanan &amp; Inquiry</b> untuk memantau pesanan checkout WhatsApp dan pertanyaan pelanggan, ubah status, atau ekspor CSV.</li>
          <li><b>Backup &amp; Source Code:</b> Buka tab <b>Backup &amp; Source Code</b> untuk mengunduh file cadangan database <code>.json</code> atau mengunduh ulang file HTML lengkap beserta data terbaru Anda.</li>
        </ol>
      </div>`;
    setTimeout(drawAdminChart,30);
  }else if(adminTab==='products'){
    const editing=editProdId?cms.products.find(p=>p.id===editProdId):null;
    const iconOpts=Object.keys(ICONS).map(k=>`<option value="${k}"${editing&&editing.icon===k?' selected':''}>${k}</option>`).join('');
    body.innerHTML=`
      <div class="admin-box">
        <h4 style="font-size:1.25rem">${editing?'Edit Produk: '+esc(editing.n):'Tambah Produk Baru'}</h4>
        <form id="prodForm" class="form-grid two">
          <label>Nama Produk<input class="fctl" name="n" required value="${esc(editing?.n||'')}"></label>
          <label>Kategori<input class="fctl" name="c" required value="${esc(editing?.c||'Roti')}" placeholder="Roti / Pastry / Kue manis"></label>
          <label>Harga (Rp)<input class="fctl" name="p" type="number" min="0" step="500" required value="${editing?editing.p:15000}"></label>
          <label>Stok<input class="fctl" name="st" type="number" min="0" required value="${editing?editing.st:10}"></label>
          <label>Ikon SVG Bawaan<select class="fctl" name="icon">${iconOpts}</select></label>
          <label>Warna Latar Kartu<input class="fctl" name="t" type="color" value="${esc(editing?.t||'#e0a84a')}" style="padding:.25rem"></label>
          <label>Bahan Utama<input class="fctl" name="b" value="${esc(editing?.b||'')}"></label>
          <label>Porsi / Berat<input class="fctl" name="s" value="${esc(editing?.s||'1 buah')}"></label>
          <label style="grid-column:1/-1">Deskripsi<textarea class="fctl" name="d" rows="2">${esc(editing?.d||'')}</textarea></label>
          <div style="grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.8rem;align-items:center">
            <div class="img-prev" id="prodImgPrev">${editing&&isSafeImg(editing.img)?`<img src="${esc(editing.img)}" alt="">`:prodSvg(editing||{icon:'croissant'})}</div>
            <div style="display:grid;gap:.4rem;flex:1;min-width:200px">
              <label>Upload Gambar Produk (JPG/PNG/WebP)<input class="fctl" type="file" id="prodImgFile" accept="image/*" style="padding:.4rem"></label>
              <label>Atau URL Gambar (HTTPS)<input class="fctl" name="img" id="prodImgUrl" value="${esc(editing?.img||'')}" placeholder="https://..."></label>
            </div>
          </div>
          <label style="grid-column:1/-1;display:flex;align-items:center;gap:.5rem;font-weight:700"><input type="checkbox" name="featured"${editing?.featured?' checked':''}> Jadikan Produk Andalan (kartu lebar sorotan)</label>
          <div style="grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.6rem">
            <button class="btn sm" type="submit">${editing?'Simpan Perubahan':'+ Tambah Produk'}</button>
            ${editing?'<button class="btn ghost sm" type="button" id="cancelEditProd">Batal Edit</button>':''}
            ${editing&&editing.img?'<button class="btn ghost sm" type="button" id="clearProdImg">Hapus Gambar</button>':''}
          </div>
        </form>
      </div>
      <div class="admin-box">
        <h4 style="font-size:1.25rem">Daftar Produk (${cms.products.length})</h4>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Aksi</th></tr></thead>
            <tbody>
              ${cms.products.map(p=>`<tr>
                <td><b>${esc(p.n)}</b> ${p.featured?'<span class="pill-st Baru">Andalan</span>':''}</td>
                <td>${esc(p.c)}</td>
                <td>${rp(p.p)}</td>
                <td>
                  <div style="display:inline-flex;align-items:center;gap:.35rem">
                    <button class="btn ghost sm" type="button" data-p="dec" data-id="${esc(p.id)}" style="min-height:30px;padding:0 .55rem">−</button>
                    <b>${p.st}</b>
                    <button class="btn ghost sm" type="button" data-p="inc" data-id="${esc(p.id)}" style="min-height:30px;padding:0 .55rem">+</button>
                  </div>
                </td>
                <td style="display:flex;gap:.35rem">
                  <button class="btn ghost sm" type="button" data-p="edit" data-id="${esc(p.id)}">Edit</button>
                  <button class="btn danger sm" type="button" data-p="del" data-id="${esc(p.id)}">Hapus</button>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    let tempImg=editing?.img||'';
    $('#prodImgFile').addEventListener('change',async ev=>{
      const file=ev.target.files[0];if(!file)return;
      try{
        tempImg=await compressImageFile(file);
        $('#prodImgUrl').value=tempImg;
        $('#prodImgPrev').innerHTML=`<img src="${esc(tempImg)}" alt="">`;
        toast('Gambar berhasil dimuat & dikompres!');
      }catch(err){toast('Gagal memproses gambar.')}
    });
    $('#cancelEditProd')?.addEventListener('click',()=>{editProdId=null;renderAdminTab()});
    $('#clearProdImg')?.addEventListener('click',()=>{tempImg='';$('#prodImgUrl').value='';$('#prodImgPrev').innerHTML=prodSvg(editing||{icon:'croissant'})});
    $('#prodForm').addEventListener('submit',e=>{
      e.preventDefault();
      const f=e.target;
      const imgVal=f.elements.img.value.trim()||tempImg;
      const obj={
        id:editing?editing.id:f.elements.n.value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'-'+Date.now().toString().slice(-3),
        n:cleanLine(f.elements.n.value),
        c:cleanLine(f.elements.c.value)||'Roti',
        p:Math.max(0,parseInt(f.elements.p.value,10)||0),
        st:Math.max(0,parseInt(f.elements.st.value,10)||0),
        icon:f.elements.icon.value,
        t:f.elements.t.value,
        b:cleanLine(f.elements.b.value),
        s:cleanLine(f.elements.s.value),
        d:cleanLine(f.elements.d.value),
        img:isSafeImg(imgVal)?imgVal:'',
        featured:f.elements.featured.checked
      };
      if(editing){const idx=cms.products.findIndex(x=>x.id===editing.id);if(idx>-1)cms.products[idx]=obj}
      else cms.products.push(obj);
      invalidateProdMap();saveJSON(KEYS.CMS,cms);
      editProdId=null;
      renderChips();renderGrid();renderAdminTab();
      toast('Produk berhasil disimpan!');
    });
    body.querySelector('table').addEventListener('click',e=>{
      const b=e.target.closest('[data-p]');if(!b)return;
      const act=b.dataset.p,id=b.dataset.id,p=cms.products.find(x=>x.id===id);if(!p)return;
      if(act==='inc'){p.st++;invalidateProdMap();saveJSON(KEYS.CMS,cms);renderGrid();renderAdminTab()}
      else if(act==='dec'){p.st=Math.max(0,p.st-1);invalidateProdMap();saveJSON(KEYS.CMS,cms);renderGrid();renderAdminTab()}
      else if(act==='edit'){editProdId=id;renderAdminTab()}
      else if(act==='del'){
        if(b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Yakin?';setTimeout(()=>{if(b.isConnected){b.dataset.confirm='';b.textContent='Hapus'}},2500);return}
        cms.products=cms.products.filter(x=>x.id!==id);
        delete cart[id];saveJSON(KEYS.CART,cart);invalidateProdMap();saveJSON(KEYS.CMS,cms);
        syncCart(false);renderChips();renderGrid();renderAdminTab();
        toast('Produk dihapus.');
      }
    });
  }else if(adminTab==='cms'){
    body.innerHTML=`
      <form id="cmsForm" class="admin-box">
        <h4 style="font-size:1.25rem">Teks Website, Toko &amp; Gambar Hero</h4>
        <div class="form-grid two">
          <label>Nama Toko / Brand<input class="fctl" name="brandName" value="${esc(cms.brandName)}"></label>
          <label>Nomor WhatsApp (628...)<input class="fctl" name="waNumber" value="${esc(cms.waNumber)}"></label>
          <label>Judul Hero (Bagian 1)<input class="fctl" name="heroTitlePre" value="${esc(cms.heroTitlePre)}"></label>
          <label>Judul Hero (Sorotan Merah)<input class="fctl" name="heroTitleHl" value="${esc(cms.heroTitleHl)}"></label>
          <label style="grid-column:1/-1">Subjudul Hero<textarea class="fctl" name="heroSub" rows="2">${esc(cms.heroSub)}</textarea></label>
          <label style="grid-column:1/-1">Teks Pita Berjalan (Marquee)<input class="fctl" name="marquee" value="${esc(cms.marquee)}"></label>
          <label>Judul Etalase<input class="fctl" name="menuTitle" value="${esc(cms.menuTitle)}"></label>
          <label>Subjudul Etalase<input class="fctl" name="menuSub" value="${esc(cms.menuSub)}"></label>
          <label>Alamat Toko<input class="fctl" name="address" value="${esc(cms.address)}"></label>
          <label>Label Jam Buka<input class="fctl" name="hoursLabel" value="${esc(cms.hoursLabel)}"></label>
          <label>Email Toko<input class="fctl" name="email" value="${esc(cms.email)}"></label>
          <label>Info Pesan Antar<input class="fctl" name="deliveryNote" value="${esc(cms.deliveryNote)}"></label>
          <label>Jam Buka (0-23)<input class="fctl" name="openHour" type="number" min="0" max="23" value="${cms.rules.openHour}"></label>
          <label>Jam Tutup (1-24)<input class="fctl" name="closeHour" type="number" min="1" max="24" value="${cms.rules.closeHour}"></label>
          <label>Batas Jam Antar Hari Sama<input class="fctl" name="sameDayCutoffHour" type="number" min="0" max="23" value="${cms.rules.sameDayCutoffHour}"></label>
          <label>Batas Qty Pesan H-1<input class="fctl" name="h1QtyThreshold" type="number" min="1" value="${cms.rules.h1QtyThreshold}"></label>
          <label style="grid-column:1/-1">Upload Gambar Hero (Opsional, kosongkan untuk Maskot Mitt)<input class="fctl" type="file" id="heroFile" accept="image/*" style="padding:.4rem"></label>
          <label style="grid-column:1/-1">Atau URL Gambar Hero<input class="fctl" name="heroImage" id="heroImgInput" value="${esc(cms.heroImage||'')}"></label>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:.6rem">
          <button class="btn sm" type="submit">Simpan Pengaturan CMS</button>
          <button class="btn ghost sm" type="button" id="clearHeroImg">Pakai Maskot SVG</button>
        </div>
      </form>
      <form id="passForm" class="admin-box">
        <h4 style="font-size:1.25rem">Keamanan: Ubah Password Admin</h4>
        <div class="form-grid two">
          <label>Username Baru<input class="fctl" name="newUser" required value="admin"></label>
          <label>Password Baru (min. 6 karakter)<input class="fctl" name="newPass" type="password" minlength="6" required></label>
        </div>
        <button class="btn sm" type="submit" style="width:max-content">Perbarui Kredensial</button>
      </form>`;

    $('#heroFile').addEventListener('change',async ev=>{
      const file=ev.target.files[0];if(!file)return;
      try{$('#heroImgInput').value=await compressImageFile(file,800);toast('Gambar hero siap disimpan!')}
      catch(e){toast('Gagal membaca gambar hero.')}
    });
    $('#clearHeroImg').addEventListener('click',()=>{$('#heroImgInput').value=''});
    $('#cmsForm').addEventListener('submit',e=>{
      e.preventDefault();
      const f=e.target;
      ['brandName','waNumber','heroTitlePre','heroTitleHl','heroSub','marquee','menuTitle','menuSub','address','hoursLabel','email','deliveryNote'].forEach(k=>{
        cms[k]=f.elements[k].value.trim();
      });
      cms.waNumber=cms.waNumber.replace(/\D/g,'')||'6281234567890';
      const hi=f.elements.heroImage.value.trim();
      cms.heroImage=isSafeImg(hi)?hi:'';
      cms.rules={
        openHour:Math.max(0,Math.min(23,parseInt(f.elements.openHour.value,10)||6)),
        closeHour:Math.max(1,Math.min(24,parseInt(f.elements.closeHour.value,10)||20)),
        sameDayCutoffHour:Math.max(0,Math.min(23,parseInt(f.elements.sameDayCutoffHour.value,10)||10)),
        h1QtyThreshold:Math.max(1,parseInt(f.elements.h1QtyThreshold.value,10)||20)
      };
      invalidateProdMap();saveJSON(KEYS.CMS,cms);
      renderCMSContent();
      toast('Teks & pengaturan toko diperbarui!');
    });
    $('#passForm').addEventListener('submit',async e=>{
      e.preventDefault();
      const f=e.target;
      const u=f.elements.newUser.value.trim(),p=f.elements.newPass.value;
      if(u.length<3||p.length<6){toast('Username min 3 & password min 6 karakter.');return}
      saveJSON(KEYS.AUTH,{user:u,hash:await hashPass(p)});
      f.reset();
      toast('Password admin berhasil diperbarui!');
    });
  }else if(adminTab==='inquiries'){
    body.innerHTML=`
      <div class="admin-box">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:.6rem">
          <h4 style="font-size:1.25rem">Pesanan &amp; Inquiry Masuk (${inquiries.length})</h4>
          <button class="btn ghost sm" type="button" id="exportCsvBtn">Ekspor CSV</button>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>ID &amp; Waktu</th><th>Pelanggan</th><th>Detail</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              ${inquiries.length?inquiries.map(iq=>`<tr>
                <td><b>${esc(iq.orderId)}</b><br><span style="font-size:.76rem;color:#6b5546">${new Date(iq.createdAt).toLocaleString('id-ID')}</span><br><span class="pill-st">${esc(iq.type)}</span></td>
                <td><b>${esc(iq.customerName)}</b><br>${esc(iq.phone)}<br><span style="font-size:.78rem">${esc(iq.method)} ${iq.schedule?'('+esc(iq.schedule)+')':''}</span></td>
                <td style="max-width:240px">${iq.items?.length?iq.items.map(x=>`${x.qty}x ${esc(x.name)}`).join(', '):''}${iq.address?'<br><i>Alamat: '+esc(iq.address)+'</i>':''}${iq.notes?'<br><i>Catatan: '+esc(iq.notes)+'</i>':''}</td>
                <td><b>${iq.total?rp(iq.total):'-'}</b></td>
                <td>
                  <select class="fctl" data-iq="${esc(iq.id)}" style="min-height:36px;padding:.25rem .5rem;font-size:.82rem">
                    ${['Baru','Diproses','Selesai','Dibatalkan'].map(st=>`<option value="${st}"${iq.status===st?' selected':''}>${st}</option>`).join('')}
                  </select>
                </td>
              </tr>`).join(''):'<tr><td colspan="5" style="text-align:center;padding:1.5rem">Belum ada pesanan atau inquiry masuk.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;

    body.querySelector('table').addEventListener('change',e=>{
      const sel=e.target.closest('[data-iq]');if(!sel)return;
      const iq=inquiries.find(x=>x.id===sel.dataset.iq);
      if(iq){iq.status=sel.value;saveJSON(KEYS.INQ,inquiries);toast('Status diperbarui ke: '+sel.value)}
    });
    $('#exportCsvBtn').addEventListener('click',()=>{
      const rows=[['OrderID','Tipe','Tanggal','Nama','Kontak','Metode','Jadwal','Total','Status','Catatan']];
      inquiries.forEach(i=>rows.push([i.orderId,i.type,i.createdAt,i.customerName,i.phone,i.method,i.schedule||'',i.total||0,i.status,i.notes||'']));
      const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');
      downloadFile('breadmittens-inquiries-'+todayLocal()+'.csv',csv,'text/csv;charset=utf-8');
    });
  }else if(adminTab==='kitchen'){
    const activeOrders=inquiries.filter(i=>i.type==='Pesanan'&&(i.status==='Baru'||i.status==='Diproses'));
    const totals={};
    activeOrders.forEach(o=>(o.items||[]).forEach(it=>{totals[it.name]=(totals[it.name]||0)+it.qty}));
    const entries=Object.entries(totals);
    body.innerHTML=`
      <div class="admin-box">
        <h4 style="font-size:1.25rem">Rekap Produksi Dapur (Kitchen Prep Sheet)</h4>
        <p class="muted" style="margin:0;font-size:.88rem">Total item yang perlu dipanggang dari <b>${activeOrders.length} pesanan aktif</b> (status Baru &amp; Diproses).</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Menu / Item</th><th>Total Qty Dipanggang</th></tr></thead>
            <tbody>
              ${entries.length?entries.map(([name,qty])=>`<tr><td><b>${esc(name)}</b></td><td><b style="font-size:1.1rem;color:var(--red)">${qty} pcs</b></td></tr>`).join(''):'<tr><td colspan="2" style="text-align:center;padding:1.2rem">Belum ada pesanan aktif untuk diproduksi.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>`;
  }else if(adminTab==='backup'){
    const snap=JSON.stringify({cms,inquiries,exportedAt:new Date().toISOString()},null,2);
    body.innerHTML=`
      <div class="admin-box">
        <h4 style="font-size:1.25rem">Database Backup &amp; Restore</h4>
        <p style="margin:0;font-size:.9rem">Simpan seluruh data produk, gambar, teks CMS, dan riwayat pesanan ke file <code>.json</code> atau pulihkan dari cadangan.</p>
        <div style="display:flex;flex-wrap:wrap;gap:.65rem">
          <button class="btn sm" type="button" id="dlBackupBtn">⬇ Download Backup (.json)</button>
          <label class="btn ghost sm" style="cursor:pointer">⬆ Restore Backup (.json)<input type="file" id="restoreFile" accept=".json,application/json" hidden></label>
          <button class="btn danger sm" type="button" id="resetAllBtn">Reset ke Data Bawaan</button>
        </div>
      </div>
      <div class="admin-box">
        <h4 style="font-size:1.25rem">Source Code &amp; Ekspor HTML</h4>
        <p style="margin:0;font-size:.9rem">Unduh file <code>Breadmittens.html</code> yang berisi seluruh kode sumber website ini, atau salin JSON konfigurasi CMS Anda.</p>
        <div style="display:flex;flex-wrap:wrap;gap:.65rem">
          <button class="btn sm" type="button" id="dlSourceBtn">⬇ Download Source Code (.html)</button>
          <button class="btn ghost sm" type="button" id="copySnapBtn">Salin JSON Database</button>
        </div>
        <div class="code-box">${esc(snap.slice(0,2500))}${snap.length>2500?'\n... (terpotong untuk pratinjau, gunakan Download Backup untuk file penuh)':''}</div>
      </div>`;

    $('#dlBackupBtn').addEventListener('click',()=>downloadFile('breadmittens-backup-'+todayLocal()+'.json',snap,'application/json'));
    $('#copySnapBtn').addEventListener('click',()=>fallbackCopy(snap));
    $('#dlSourceBtn').addEventListener('click',()=>{
      const docHtml='<!DOCTYPE html>\n'+document.documentElement.outerHTML;
      downloadFile('Breadmittens.html',docHtml,'text/html;charset=utf-8');
    });
    $('#restoreFile').addEventListener('change',ev=>{
      const file=ev.target.files[0];if(!file)return;
      const r=new FileReader();
      r.onload=e=>{
        try{
          const parsed=JSON.parse(e.target.result);
          if(!parsed.cms||!Array.isArray(parsed.cms.products))throw new Error('Format tidak valid');
          cms=parsed.cms;inquiries=Array.isArray(parsed.inquiries)?parsed.inquiries:[];
          invalidateProdMap();saveJSON(KEYS.CMS,cms);saveJSON(KEYS.INQ,inquiries);
          validateCart();syncCart(false);renderCMSContent();renderChips();renderGrid();renderAdminTab();
          toast('Database berhasil dipulihkan dari backup!');
        }catch(err){toast('File backup tidak valid.')}
      };
      r.readAsText(file);
    });
    $('#resetAllBtn').addEventListener('click',e=>{
      const b=e.currentTarget;
      if(b.dataset.confirm!=='1'){b.dataset.confirm='1';b.textContent='Klik lagi untuk konfirmasi Reset';setTimeout(()=>{if(b.isConnected){b.dataset.confirm='';b.textContent='Reset ke Data Bawaan'}},3000);return}
      cms=clone(DEFAULT_CMS);inquiries=[];cart={};
      invalidateProdMap();saveJSON(KEYS.CMS,cms);saveJSON(KEYS.INQ,inquiries);saveJSON(KEYS.CART,cart);
      syncCart(false);renderCMSContent();renderChips();renderGrid();renderAdminTab();
      toast('Semua data dikembalikan ke pengaturan awal.');
    });
  }
}

function downloadFile(name,content,mime){
  const blob=new Blob([content],{type:mime});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=name;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

/* ===================== CROSS-TAB SYNC & INIT ===================== */
window.addEventListener('storage',e=>{
  if(e.key===KEYS.CMS){cms=loadJSON(KEYS.CMS,DEFAULT_CMS);renderCMSContent();renderChips();renderGrid()}
  if(e.key===KEYS.CART){validateCart();syncCart(false)}
  if(e.key===KEYS.INQ){inquiries=loadJSON(KEYS.INQ,[]);if(!$('#adminModal').hidden&&adminTab==='inquiries')renderAdminTab()}
});

/* ===================== CRUMB CRUNCH & INTERACTIONS ===================== */
function spawnCrumbs(btn){
  if(reduce||!btn||!btn.getBoundingClientRect)return;
  const r=btn.getBoundingClientRect();
  const cx=r.left+r.width/2,cy=r.top+r.height/2;
  const colors=['#c98a54','#ffc93c','#e63b2e','#e8b36b'];
  for(let k=0;k<10;k++){
    const c=document.createElement('i');
    c.className='crumb';
    c.style.left=cx+'px';c.style.top=cy+'px';
    c.style.background=colors[k%colors.length];
    document.body.appendChild(c);
    const dx=(Math.random()-0.5)*150;
    const dy=-30-Math.random()*55;
    const rot=(Math.random()-0.5)*320;
    if(c.animate){
      const anim=c.animate([
        {transform:'translate(0,0) rotate(0deg) scale(.8)',opacity:1},
        {transform:`translate(${dx*0.75}px,${dy}px) rotate(${rot*0.4}deg) scale(1.15)`,opacity:1,offset:.22},
        {transform:`translate(${dx*0.85}px,${dy-6}px) rotate(${rot*0.6}deg) scale(1.05)`,opacity:1,offset:.72},
        {transform:`translate(${dx}px,${dy+120}px) rotate(${rot}deg) scale(.55)`,opacity:0}
      ],{duration:1450+Math.random()*250,easing:'ease-out'});
      anim.onfinish=()=>c.remove();
    }else{c.remove()}
  }
  const mitt=$('#heroArt .mitt');
  if(mitt&&mitt.animate){
    mitt.animate([{transform:'translateY(0) scale(1)'},{transform:'translateY(-18px) scale(1.06)'},{transform:'translateY(0) scale(1)'}],{duration:340,easing:'cubic-bezier(.22,1.5,.36,1)'});
  }
}

/* Pop/float feedback on clicked/tapped box or group */
document.addEventListener('pointerdown',e=>{
  const box=e.target.closest('.prod,.note,.ci,.hero-art');
  if(!box)return;
  box.classList.add('pop-active');
  setTimeout(()=>box.classList.remove('pop-active'),260);
});

/* Bidirectional headline & subtext hop animation on scroll in/out */
function splitHeadlineWords(el){
  if(!el||el.dataset.splitDone)return;
  const full=el.textContent.trim();
  el.setAttribute('aria-label',full);
  const parts=[...el.childNodes];
  const rebuilt=[];
  let wIdx=0;
  parts.forEach(node=>{
    if(node.nodeType===3){
      const words=node.textContent.split(/(\s+)/);
      words.forEach(w=>{
        if(!w)return;
        if(/^\s+$/.test(w))rebuilt.push(w);
        else rebuilt.push(`<span class="w" aria-hidden="true"><span class="wi" style="animation-delay:${(wIdx++)*55}ms">${esc(w)}</span></span>`);
      });
    }else if(node.nodeType===1){
      const cls=node.className?` class="${esc(node.className)}"`:'';
      const words=node.textContent.split(/(\s+)/);
      const inner=words.map(w=>{
        if(!w)return '';
        if(/^\s+$/.test(w))return w;
        return `<span class="w" aria-hidden="true"><span class="wi" style="animation-delay:${(wIdx++)*55}ms">${esc(w)}</span></span>`;
      }).join('');
      rebuilt.push(`<span${cls}>${inner}</span>`);
    }
  });
  el.innerHTML=rebuilt.join('');
  el.dataset.splitDone='1';
}

function initScrollHops(){
  if(reduce||!('IntersectionObserver' in window))return;
  const headlines=[$('#heroTitle'),$('#menuTitle'),$('#aboutTitle'),$('#contactTitle')].filter(Boolean);
  headlines.forEach(h=>splitHeadlineWords(h));
  const subtexts=[$('#heroSub'),$('#menuSub'),...$$('#kontak .info')].filter(Boolean);
  subtexts.forEach(s=>s.classList.add('hop-sub'));

  const targets=[...headlines,...subtexts];
  const io=new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      const el=en.target;
      if(en.isIntersecting){
        el.classList.remove('scroll-out','hop-anim');
        void el.offsetWidth;
        el.classList.add('scroll-in','hop-anim');
      }else{
        el.classList.remove('scroll-in','hop-anim');
        el.classList.add('scroll-out');
      }
    });
  },{threshold:0.15});
  targets.forEach(t=>io.observe(t));
}

/* Subtle staggered card entrance on scroll */
function observeCards(){
  if(reduce||!('IntersectionObserver' in window))return;
  const io=new IntersectionObserver(entries=>{
    let idx=0;
    entries.forEach(en=>{
      if(!en.isIntersecting)return;
      en.target.style.animationDelay=(idx++*55)+'ms';
      en.target.classList.add('reveal-in');
      en.target.addEventListener('animationend',()=>{en.target.classList.remove('reveal-in');en.target.style.animationDelay=''},{once:true});
      io.unobserve(en.target);
    });
  },{threshold:0.12});
  $$('.prod').forEach(el=>io.observe(el));
}

/* ===================== ADMIN ANALYTICS CANVAS CHART ===================== */
function drawAdminChart(){
  const cv=$('#adminChart');if(!cv)return;
  const ctx=cv.getContext('2d');
  const w=cv.width=cv.clientWidth||600,h=cv.height=210;
  ctx.clearRect(0,0,w,h);
  const prods=cms.products.slice(0,8);
  if(!prods.length)return;
  const maxSt=Math.max(10,...prods.map(p=>p.st));
  const padL=34,padB=38,padT=20,chartW=w-padL-16,chartH=h-padT-padB;
  const barW=Math.min(44,(chartW/prods.length)*0.62);
  const gap=chartW/prods.length;
  ctx.font='600 11px Figtree, sans-serif';
  ctx.textAlign='center';
  prods.forEach((pr,idx)=>{
    const bh=Math.max(4,(pr.st/maxSt)*chartH);
    const x=padL+idx*gap+(gap-barW)/2;
    const y=padT+chartH-bh;
    ctx.fillStyle=pr.st<=5?'#e63b2e':'#ffc93c';
    ctx.strokeStyle='#2b1a12';ctx.lineWidth=2;
    ctx.fillRect(x,y,barW,bh);ctx.strokeRect(x,y,barW,bh);
    ctx.fillStyle='#2b1a12';
    ctx.fillText(String(pr.st),x+barW/2,y-5);
    ctx.fillText(pr.n.split(' ')[0].slice(0,8),x+barW/2,h-16);
  });
}

/* ===================== SHARE CART LINK & FAQ ===================== */
$('#shareCartBtn').addEventListener('click',()=>{
  const payload=btoa(unescape(encodeURIComponent(JSON.stringify({cart,hampersCart}))));
  const url=location.href.split('#')[0]+'#cart='+payload;
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(url).then(()=>toast('Tautan keranjang patungan disalin!')).catch(()=>fallbackCopy(url));
  }else fallbackCopy(url);
});
(function loadSharedCartFromHash(){
  if(!location.hash.startsWith('#cart='))return;
  try{
    const data=JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(6)))));
    if(data&&data.cart){cart=data.cart;validateCart()}
    if(data&&Array.isArray(data.hampersCart)){hampersCart=data.hampersCart;saveJSON('bm_hampers_v1',hampersCart)}
    history.replaceState(null,'',location.pathname+location.search);
    toast('Keranjang patungan berhasil dimuat!');
  }catch(e){}
})();

$('#faqWrap').addEventListener('click',e=>{
  const q=e.target.closest('.faq-q');if(!q)return;
  const open=q.getAttribute('aria-expanded')==='true';
  q.setAttribute('aria-expanded',String(!open));
  q.lastElementChild.textContent=open?'+':'−';
  q.nextElementSibling.hidden=open;
});

/* ===================== LIVE OVEN COUNTDOWN ===================== */
function updateOvenCountdown(){
  const el=$('#ovenCountdownText');if(!el)return;
  const batches=(cms.ovenBatches||[6,10,15]).slice().sort((a,b)=>a-b);
  const now=new Date();
  let nextH=batches.find(h=>h>now.getHours());
  const target=new Date(now);
  if(nextH===undefined){nextH=batches[0];target.setDate(target.getDate()+1)}
  target.setHours(nextH,0,0,0);
  const diff=Math.max(0,Math.floor((target-now)/1000));
  const hh=String(Math.floor(diff/3600)).padStart(2,'0');
  const mm=String(Math.floor((diff%3600)/60)).padStart(2,'0');
  const ss=String(diff%60).padStart(2,'0');
  el.textContent=`Batch ${String(nextH).padStart(2,'0')}.00 WIB dalam ${hh}:${mm}:${ss}`;
}
setInterval(updateOvenCountdown,1000);

/* ===================== CUSTOM HAMPERS BUILDER ===================== */
let hSize=4,hSlots=[];
function renderHampers(){
  $('#hSize4').setAttribute('aria-selected',String(hSize===4));
  $('#hSize6').setAttribute('aria-selected',String(hSize===6));
  while(hSlots.length<hSize)hSlots.push(null);
  if(hSlots.length>hSize)hSlots=hSlots.slice(0,hSize);
  const map=byId();
  $('#hSlots').innerHTML=hSlots.map((pid,idx)=>{
    const item=pid?map[pid]:null;
    return `<button type="button" class="hslot${item?' filled':''}" data-hslot="${idx}" title="${item?'Klik untuk hapus':'Slot kosong'}">
      ${item?`${prodSvg(item)}<span>${esc(item.n.split(' ')[0])}</span>`:`<span>+ Slot ${idx+1}</span>`}
    </button>`;
  }).join('');
  $('#hPicker').innerHTML=cms.products.map(pr=>`
    <button type="button" class="hpick-btn" data-hpick="${esc(pr.id)}"${pr.st?'':' disabled'}>
      ${prodSvg(pr)}
      <div><div>${esc(pr.n)}</div><div class="muted">${pr.st?rp(pr.p):'Habis'}</div></div>
    </button>`).join('');
  const filled=hSlots.filter(Boolean);
  const orig=filled.reduce((sum,id)=>sum+(map[id]?map[id].p:0),0);
  const final=Math.round(orig*0.9);
  $('#hOrigPrice').textContent=rp(orig);
  $('#hFinalPrice').textContent=rp(final);
  const btn=$('#hAddCartBtn');
  btn.disabled=filled.length<hSize;
  btn.textContent=filled.length<hSize?`Pilih ${hSize-filled.length} roti lagi`:`Tambah Kotak (${rp(final)})`;
}
$('#openHampersBtn').addEventListener('click',()=>{hSlots=[];$('#hNote').value='';renderHampers();showLayer($('#hampersModal'))});
$('#hampersModal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))hideLayer($('#hampersModal'))});
$('#hSize4').addEventListener('click',()=>{hSize=4;renderHampers()});
$('#hSize6').addEventListener('click',()=>{hSize=6;renderHampers()});
$('#hSlots').addEventListener('click',e=>{
  const b=e.target.closest('[data-hslot]');if(!b)return;
  hSlots[Number(b.dataset.hslot)]=null;renderHampers();
});
$('#hPicker').addEventListener('click',e=>{
  const b=e.target.closest('[data-hpick]');if(!b)return;
  const emptyIdx=hSlots.indexOf(null);
  if(emptyIdx===-1){toast('Semua slot kotak sudah penuh!');return}
  hSlots[emptyIdx]=b.dataset.hpick;renderHampers();
});
$('#hAddCartBtn').addEventListener('click',()=>{
  const map=byId();
  const filled=hSlots.filter(Boolean);
  if(filled.length<hSize)return;
  const counts={};filled.forEach(id=>counts[id]=(counts[id]||0)+1);
  const summary=Object.entries(counts).map(([id,q])=>`${q}x ${map[id]?.n||id}`).join(', ');
  const orig=filled.reduce((s,id)=>s+(map[id]?.p||0),0);
  hampersCart.push({
    id:'HAMP-'+Date.now().toString().slice(-5),
    size:hSize,
    items:filled,
    summary,
    note:cleanLine($('#hNote').value).slice(0,140),
    finalPrice:Math.round(orig*0.9)
  });
  saveJSON('bm_hampers_v1',hampersCart);
  syncCart(true);
  spawnCrumbs($('#hAddCartBtn'));
  hideLayer($('#hampersModal'));
  toast(`Kotak Hampers Isi ${hSize} ditambahkan ke keranjang!`);
});

/* ===================== STATUS ===================== */
let currentStatusId=null;
function fmtTanggal(iso){const d=iso?new Date(iso):new Date();return d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})+' · '+d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})}
function foodEmoji(n){n=(n||'').toLowerCase();return n.includes('brown')?'🍫':n.includes('croissant')?'🥐':n.includes('donat')?'🍩':n.includes('kue')?'🍰':n.includes('cookie')?'🍪':'🥖'}
function foodIcon(it){const p=byId()[it.id];return p&&p.img?'<img src="'+p.img+'">':'<span>'+foodEmoji(it.name)+'</span>'}
function foodStack(o){return'<span class="food-stack">'+(o.items||[]).slice(0,3).map(it=>'<span class="ficon">'+foodIcon(it)+'</span>').join('')+'</span>'}
function foodGrid(o){const a=(o.items||[]).slice(0,8);let x='';for(let i=0;i<8;i++)x+=a[i]?'<span class="ficon">'+foodIcon(a[i])+'</span>':'<span class="ficon empty"></span>';return'<div class="food-grid">'+x+'</div>'}
function simulateStatuses(){let ch=false,now=Date.now();inquiries.forEach(o=>{if(!o.demo)return;const e=(now-new Date(o.createdAt).getTime())/1000;if(e>=20&&o.status!=='Selesai'){o.status='Selesai';ch=true}else if(e>=10&&o.status==='Baru'){o.status='Dikirim';ch=true}});if(ch)saveJSON(KEYS.INQ,inquiries)}
setInterval(()=>{simulateStatuses();if(!$('#statusModal').hidden){if(currentStatusId){const o=inquiries.find(x=>x.orderId===currentStatusId);if(o)renderStatus(o)}else renderOrderList()}},1000);
function eta(o){if(o.status==='Selesai')return'Sudah tiba';const e=(Date.now()-new Date(o.createdAt).getTime())/1000;return'Estimasi '+Math.ceil(Math.max(0,20-e))+' detik lagi'}
function pill(o){return'<span class="pill-mini '+(o.status==='Selesai'?'done':o.status==='Dikirim'?'ship':'')+'">'+esc(o.status)+'</span>'}
function renderOrderList(){currentStatusId=null;const body=$('#statusBody'),list=inquiries.filter(x=>x.type==='Pesanan');body.innerHTML=list.length?'<div class="order-list">'+list.map(o=>`<button class="order-card" data-order="${esc(o.orderId)}">${foodStack(o)}<span class="oc-main"><b>${esc(o.orderId)}</b><small>${esc(fmtTanggal(o.createdAt))}</small><small>${esc(eta(o))}</small></span><span class="oc-right">${pill(o)}<div class="oc-eta">${rp(o.total)}</div></span></button>`).join('')+'</div>':'<div class="order-empty">Belum ada pesanan.</div>';body.querySelectorAll('[data-order]').forEach(b=>b.onclick=()=>openOrderDetail(b.dataset.order))}
function scene(o){const M='<span class="scene-mitt">'+MITT+'</span>';if(o.status==='Selesai')return'<div class="status-scene scene-house"><span class="scene-label">🏠 Sudah diantar</span><div class="sun"></div><div class="house"></div><div class="scene-ground"></div>'+M+'</div>';if(o.status==='Dikirim')return'<div class="status-scene scene-city"><span class="scene-label">🛵 Sedang diantar</span><div class="bld b1"></div><div class="bld b2"></div><div class="sun"></div><div class="moto"><div class="moto-body"></div></div>'+M+'<div class="road"></div></div>';return'<div class="status-scene scene-bakery"><span class="scene-label">🥖 Sedang dibuat</span><div class="oven"></div><div class="shelf"></div><div class="scene-ground"></div>'+M+'</div>'}
function steps(o){const st=o.status,idx=st==='Selesai'?3:st==='Dikirim'?2:1,L=[['Pesanan Diterima','Masuk ke toko.'],['Sedang Dibuat','Mitty memanggang roti.'],['Sedang Dikirim','Kurir menuju lokasimu.'],['Selesai','Pesanan diterima.']];return'<div class="status-timeline">'+L.map((x,i)=>{const d=i<idx||st==='Selesai',c=i===idx&&st!=='Selesai';return'<div class="st-step '+(d?'done':'')+(c?' current':'')+'"><span class="st-dot">'+(d?'✓':i+1)+'</span><span class="st-txt"><b>'+x[0]+'</b>'+x[1]+'</span></div>'}).join('')+'</div>'}
function renderStatus(o){currentStatusId=o?o.orderId:null;if(!o)return;$('#statusBody').innerHTML='<button class="btn ghost sm" id="sBack" style="margin-bottom:.6rem">← Daftar</button>'+scene(o)+foodGrid(o)+'<div class="rule-box"><b>'+esc(o.orderId)+'</b> '+pill(o)+'<br><b>Pemesan:</b> '+esc(o.customerName)+'<br><b>Tanggal:</b> '+esc(fmtTanggal(o.createdAt))+'<br><b>Estimasi:</b> '+esc(eta(o))+'<br><b>Pembayaran:</b> '+esc(o.payment)+'<br><b>Total:</b> '+rp(o.total)+'</div>'+steps(o);$('#sBack').onclick=renderOrderList}
function openOrderDetail(id){simulateStatuses();renderStatus(inquiries.find(x=>x.orderId===id));showLayer($('#statusModal'))}
function openStatus(){simulateStatuses();renderOrderList();showLayer($('#statusModal'))}
$('#menuStatusBtn').addEventListener('click',()=>{closeMainMenu();openStatus()});$('#statusModal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))hideLayer($('#statusModal'))});
$('#recentRow').addEventListener('click',e=>{
  const b=e.target.closest('[data-rec]');if(b)openItem(b.dataset.rec);
});

/* ===================== CATERING / PARTY ESTIMATOR ===================== */
let catBundle=[];
function computeCatering(){
  const guests=Math.max(5,Math.min(300,parseInt($('#catGuests').value,10)||20));
  const type=$('#catType').value;
  const mult=type==='party'?2:type==='meeting'?1.5:1;
  const totalPcs=Math.ceil(guests*mult);
  const avail=cms.products.filter(p=>p.st>0);
  if(!avail.length){$('#catPlan').innerHTML='<p class="muted">Belum ada produk tersedia.</p>';catBundle=[];return}
  const picks=avail.slice(0,Math.min(4,avail.length));
  const perItem=Math.max(1,Math.floor(totalPcs/picks.length));
  let rem=totalPcs-perItem*picks.length;
  catBundle=picks.map(pr=>{
    const want=perItem+(rem>0?(rem--,1):0);
    const qty=Math.min(pr.st,want);
    return {id:pr.id,name:pr.n,price:pr.p,qty};
  }).filter(x=>x.qty>0);
  const totalPrice=catBundle.reduce((s,x)=>s+x.price*x.qty,0);
  $('#catPlan').innerHTML=`
    <b>Rekomendasi untuk ${guests} tamu (${totalPcs} porsi):</b>
    <ul style="margin:.4rem 0;padding-left:1.2rem;font-size:.9rem">${catBundle.map(x=>`<li>${x.qty}x ${esc(x.name)} (${rp(x.price*x.qty)})</li>`).join('')}</ul>
    <b style="color:var(--red)">Estimasi Total: ${rp(totalPrice)}</b>`;
}
$('#openCateringBtn').addEventListener('click',()=>{computeCatering();showLayer($('#cateringModal'))});
$('#cateringModal').addEventListener('click',e=>{if(e.target.closest('[data-close]'))hideLayer($('#cateringModal'))});
$('#catGuests').addEventListener('input',computeCatering);
$('#catType').addEventListener('change',computeCatering);
$('#catAddAllBtn').addEventListener('click',()=>{
  if(!catBundle.length){toast('Tidak ada paket tersedia.');return}
  catBundle.forEach(x=>addToCart(x.id,x.qty));
  spawnCrumbs($('#catAddAllBtn'));
  hideLayer($('#cateringModal'));
  toast('Paket acara ditambahkan ke keranjang!');
});

try{
  updateOvenCountdown();
  renderCMSContent();
  renderChips();
  renderGrid();
  renderRecent();
  observeCards();
  initScrollHops();
  syncCart(false);
  updateAccountUI();
}catch(err){
  console.error('Init error:',err);
  $('#grid').innerHTML='<p class="rule-box warn">Terjadi kesalahan saat memuat etalase. Silakan muat ulang halaman.</p>';
}
})();
