const MENU=[
{id:1,n:'Dry Mushroom',cat:'Starters',p:100,k:'m',c:'#8a5a2b',d:'Crisp button mushrooms tossed dry with curry leaf and our house masala.'},
{id:2,n:'Dry Gobi',cat:'Starters',p:90,k:'g',c:'#d9902f',d:'Golden cauliflower florets wok-tossed with spices until crunchy.'},
{id:3,n:'Pepper Dry Mushroom',cat:'Starters',p:110,k:'m',c:'#5b3a1e',pepper:1,d:'Mushrooms cracked with black pepper, garlic and green chilli.'},
{id:4,n:'Pepper Gobi',cat:'Starters',p:100,k:'g',c:'#a9651f',pepper:1,d:'Gobi with a peppery kick, fried dry and finished with fresh curry leaf.'},
{id:5,n:'Butter Dry Mushroom',cat:'Starters',p:120,k:'m',c:'#d4a23a',butter:1,d:'Mushrooms glazed in melting butter and kasuri methi.'},
{id:6,n:'Mushroom Kebab',cat:'Starters',p:120,k:'kb',c:'#9a6a35',d:'Spiced mushroom chunks grilled on skewers with onion and capsicum.'},
{id:7,n:'Mushroom Biryani',cat:'Biryani',p:250,k:'b',c:'#8a5a2b',d:'Fragrant basmati layered with masala mushrooms, mint and saffron.'}
];
const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cap=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-1" width="10" height="12" rx="3" fill="#f1e3c5"/><path d="M-15 1a15 13 0 0 1 30 0z" fill="${c}"/><path d="M-9-6a10 6 0 0 1 8-3" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
const flo=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="2" width="6" height="9" rx="2" fill="#e8dcb0"/><circle cx="-8" cy="1" r="8" fill="${c}"/><circle cx="7" cy="1" r="9" fill="${c}"/><circle cx="0" cy="-7" r="8" fill="${c}"/><circle cx="-3" cy="-8" r="3" fill="#fff" fill-opacity=".3"/></g>`;
const P=[[68,94],[98,90],[130,94],[84,102],[116,102],[100,78]];
const mx=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const rnd=sd=>()=>(sd=sd*16807%2147483647)/2147483647;
let _u=0;
function art(it){
 const u='a'+(++_u),R=rnd(it.id*977+31),c=it.c,g=`url(#${u}f)`,dk=mx(c,'#000000',.55);
 const spot=(n,fn)=>{let o='';for(let i=0;i<n;i++){const a=R()*6.283,r=Math.sqrt(R());o+=fn(120+Math.cos(a)*r*76,110+Math.sin(a)*r*21,i)}return o};
 const cp=(x,y,s)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"><ellipse cx="3" cy="11" rx="15" ry="4" fill="#000" opacity=".3"/><path d="M-6 7L-5 15Q0 17 5 15L6 7Z" fill="#ecd6a8"/><path d="M-17 5C-18-11 18-11 17 5C16 9 8 10 0 10C-8 10-16 9-17 5Z" fill="${g}" stroke="${dk}" stroke-width=".8"/><ellipse cx="-6" cy="-3" rx="6" ry="2.4" fill="#fff" opacity=".38" transform="rotate(-18 -6 -3)"/></g>`;
 const fl=(x,y,s)=>{let o=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"><ellipse cx="2" cy="10" rx="15" ry="4" fill="#000" opacity=".3"/><rect x="-3" y="2" width="6" height="9" rx="2" fill="#e8dcb0"/>`;
  for(let i=0;i<9;i++){const a=i*.7,r=i?8:0;o+=`<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(Math.sin(a)*r*.7-3).toFixed(1)}" r="${(5.5+R()*2.5).toFixed(1)}" fill="${g}" stroke="${dk}" stroke-width=".5"/>`}
  return o+'<ellipse cx="-4" cy="-8" rx="4" ry="1.8" fill="#fff" opacity=".3"/></g>'};
 const pts=[[102,92],[128,94],[100,103],[126,106],[76,108],[150,109],[88,116],[114,118],[140,119]];
 let s=`<svg viewBox="0 0 240 180" role="img" aria-label="${it.n}"><defs>
<linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6240"/><stop offset="1" stop-color="#3a2616"/></linearGradient>
<radialGradient id="${u}p" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".75" stop-color="#e3e7df"/><stop offset="1" stop-color="#aab1a6"/></radialGradient>
<radialGradient id="${u}f" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="${mx(c,'#ffffff',.5)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mx(c,'#000000',.5)}"/></radialGradient>
<radialGradient id="${u}v" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>
<filter id="${u}g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".02 .5" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .12 0 0 0 0 .07 0 0 0 0 .03 0 0 0 .9 -.25"/></filter>
<filter id="${u}b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
<rect width="240" height="180" fill="url(#${u}w)"/><rect width="240" height="180" filter="url(#${u}g)" opacity=".55"/><path d="M0 38H240M0 156H240" stroke="#22150a" opacity=".4"/>
<ellipse cx="124" cy="140" rx="108" ry="30" fill="#000" opacity=".5" filter="url(#${u}b)"/><ellipse cx="120" cy="112" rx="108" ry="38" fill="url(#${u}p)"/><ellipse cx="120" cy="113" rx="84" ry="27" fill="#f3f5f0" stroke="#c9cfc5" stroke-width="1.5"/><ellipse cx="120" cy="112" rx="80" ry="24" fill="none" stroke="#fff" opacity=".8"/>`;
 if(it.k=='m')pts.forEach((q,i)=>s+=cp(q[0],q[1],1.02-(i%3)*.06));
 if(it.k=='g')pts.forEach((q,i)=>s+=fl(q[0],q[1]-2,1-(i%3)*.05));
 if(it.k=='kb'){s+='<line x1="40" y1="128" x2="200" y2="90" stroke="#c8a56a" stroke-width="3" stroke-linecap="round"/>';
  [.18,.38,.58,.78].forEach((t,i)=>{const x=40+160*t,y=128-38*t,m=i%2==0,f=i==1?'#4d9b3a':i==3?'#c78fb0':g;
   s+=`<g transform="translate(${x} ${y}) rotate(-13)"><ellipse cx="3" cy="12" rx="16" ry="4" fill="#000" opacity=".3"/><rect x="-13" y="-12" width="26" height="24" rx="8" fill="${m?g:f}" stroke="${dk}" stroke-width=".7"/>`+(m?'<path d="M-8-8l6 14M0-9l6 14M8-8l3 8" stroke="#2a170a" stroke-width="1.7" opacity=".55"/>':'')+'<ellipse cx="-5" cy="-6" rx="5" ry="2" fill="#fff" opacity=".35"/></g>'});
  s+='<path d="M176 136q20-3 32 9q-23 8-32-9z" fill="#f4d94a" stroke="#d9b32c"/><ellipse cx="54" cy="132" rx="13" ry="5" fill="#3f8a3c"/><ellipse cx="52" cy="130" rx="8" ry="2.4" fill="#7ac36a" opacity=".7"/>'}
 if(it.k=='b'){s+='<path d="M46 120Q120 20 194 120Q120 138 46 120Z" fill="#f1dca0"/>';
  for(let i=0;i<150;i++){const a=R()*Math.PI,r=Math.sqrt(R()),x=120+Math.cos(a)*r*70,y=122-Math.sin(a)*r*50;s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.2" ry="1.1" fill="${['#fffaf0','#f6e7b4','#f5c86b','#ee8f2d','#fffaf0'][i%5]}" transform="rotate(${(R()*180)|0} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}
  for(let i=0;i<14;i++){const x=70+R()*100,y=96+R()*20;s+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q5-6 10 0" stroke="#7a4a1b" stroke-width="2" fill="none" stroke-linecap="round"/>`}
  s+=cp(104,80,.8)+cp(134,86,.75)+cp(118,68,.7)+'<path d="M112 58q8-9 16-1q-8 9-16 1z" fill="#3f8a3c"/><path d="M120 60q10-3 14 5q-10 3-14-5z" fill="#57a64a"/>'}
 if(it.k!='b'&&it.k!='kb')s+=spot(30,(x,y,i)=>i%3==0?`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.2" ry="1.4" fill="#3f8a3c" transform="rotate(${i*53} ${x.toFixed(1)} ${y.toFixed(1)})"/>`:i%3==1?`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="2.2" height="1.4" fill="#c1301f" transform="rotate(${i*41} ${x.toFixed(1)} ${y.toFixed(1)})"/>`:`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="3.2" height="1" fill="#e8d6e4" transform="rotate(${i*29} ${x.toFixed(1)} ${y.toFixed(1)})"/>`);
 if(it.pepper)s+=spot(34,(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".95" fill="#141414"/>`)+spot(4,(x,y)=>`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.4" ry="2.1" fill="none" stroke="#5aa84a" stroke-width="1.3"/>`);
 if(it.butter)s+='<ellipse cx="116" cy="104" rx="58" ry="14" fill="#ffd54a" opacity=".22"/><g transform="rotate(-8 120 88)"><rect x="110" y="82" width="20" height="12" rx="3" fill="#ffe27a"/><rect x="110" y="82" width="20" height="4" rx="2" fill="#fff3b0"/></g>';
 const sy=it.k=='b'?58:84;
 [104,122,142].forEach((x,i)=>s+=`<path class="steam" style="animation-delay:${i*.9}s" d="M${x} ${sy}q-9-11 0-22t-2-20" stroke="#fff" stroke-width="3" fill="none" opacity=".22" stroke-linecap="round" filter="url(#${u}b)"/>`);
 return s+`<rect width="240" height="180" fill="url(#${u}v)"/></svg>`}
function artOld(it){
 let s='<svg viewBox="0 0 200 140" role="img" aria-label="'+it.n+'"><ellipse cx="100" cy="116" rx="86" ry="17" fill="#000" opacity=".12"/><ellipse cx="100" cy="102" rx="86" ry="24" fill="#fffdf5" stroke="#b9cdb4" stroke-width="2"/><ellipse cx="100" cy="100" rx="64" ry="16" fill="#eef3ea"/>';
 if(it.k=='m')P.forEach((q,i)=>s+=cap(q[0],q[1],1.05-(i%2)*.1,it.c));
 if(it.k=='g')P.forEach((q,i)=>s+=flo(q[0],q[1]-2,1,it.c));
 if(it.k=='kb'){s+='<line x1="30" y1="108" x2="172" y2="66" stroke="#c9a36b" stroke-width="3" stroke-linecap="round"/>';
  [[56,100],[82,92],[108,84],[134,76]].forEach((q,i)=>s+=`<rect x="${q[0]-11}" y="${q[1]-11}" width="22" height="20" rx="6" fill="${i%2?'#6fa05c':it.c}" transform="rotate(-16 ${q[0]} ${q[1]})"/>`);
  s+='<circle cx="150" cy="96" r="7" fill="none" stroke="#b86bb3" stroke-width="3"/><circle cx="48" cy="92" r="6" fill="none" stroke="#b86bb3" stroke-width="3"/>'}
 if(it.k=='b'){s+='<path d="M42 104Q100 14 158 104Z" fill="#f3e7b8"/>';
  for(let i=0;i<46;i++){const a=(i*47)%100,b=(i*29)%46;s+=`<ellipse cx="${55+a}" cy="${100-b*1.5+ (a>50?(a-50)*.2:(50-a)*.2)}" rx="3" ry="1.2" fill="${i%5?'#fffaf0':'#f08a24'}" transform="rotate(${i*37} ${55+a} ${100-b})"/>`}
  s+=cap(88,66,.9,it.c)+cap(112,70,.85,it.c)+cap(100,50,.8,it.c)}
 if(it.pepper)for(let i=0;i<14;i++)s+=`<circle cx="${64+(i*31)%74}" cy="${80+(i*17)%22}" r="1.6" fill="#1b1b1b"/>`;
 if(it.pepper)s+='<ellipse cx="58" cy="104" rx="6" ry="2.4" fill="#4e9a3a" transform="rotate(-20 58 104)"/><ellipse cx="144" cy="106" rx="6" ry="2.4" fill="#4e9a3a" transform="rotate(15 144 106)"/>';
 if(it.butter)s+='<rect x="92" y="62" width="16" height="11" rx="3" fill="#ffe27a" transform="rotate(-8 100 68)"/><rect x="94" y="64" width="6" height="3" rx="1" fill="#fff6c4" transform="rotate(-8 100 68)"/>';
 s+='<path d="M150 90q10-9 17-2q-8 8-17 2z" fill="#4f9a55"/><path d="M40 98q8-9 15-3q-7 8-15 3z" fill="#4f9a55"/>';
 return s+'</svg>'}
let cart={};try{cart=JSON.parse(localStorage.getItem('dryspot-cart')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('dryspot-cart',JSON.stringify(cart))}catch(e){}};
const byId=id=>MENU.find(m=>m.id==id);
function grid(f='All'){$('#grid').innerHTML=MENU.filter(m=>f=='All'||m.cat==f).map(m=>`<div class="card" data-id="${m.id}"><button class="art" style="border:0;border-bottom:2px solid var(--ink);cursor:pointer" data-open="${m.id}" aria-label="View ${m.n}">${pic(m)}</button><div class="info"><h3>${m.n}</h3><p>${m.d}</p><div class="row"><span class="price">₹${m.p}</span><button class="add" data-add="${m.id}" aria-label="Add ${m.n} to cart">+</button></div></div></div>`).join('')}
function render(){const ids=Object.keys(cart).filter(i=>cart[i]>0);let t=0,n=0;
 $('#items').innerHTML=ids.length?ids.map(i=>{const m=byId(i),q=cart[i];t+=m.p*q;n+=q;return `<div class="line"><b>${m.n}</b><b>₹${m.p*q}</b><span style="color:var(--muted)">₹${m.p} each</span><div class="qty"><button data-dec="${i}" aria-label="Less">−</button>${q}<button data-inc="${i}" aria-label="More">+</button><button data-rm="${i}" aria-label="Remove ${m.n}" title="Remove">✕</button></div></div>`}).join(''):'<div class="empty">Your cart is empty.<br>Pick something tasty from the menu.</div>';
 $('#total').textContent='₹'+t;$('#badge').textContent=n;$('#order').disabled=!n;$('#clearCart').disabled=!n;save();rb()}
function bump(){if(RM)return;$('#badge').animate([{transform:'scale(1)'},{transform:'scale(1.7)'},{transform:'scale(1)'}],{duration:400});$('#page').animate([{transform:'translateY(0)'},{transform:'translateY(-7px)'},{transform:'translateY(0)'}],{duration:380,easing:'ease-out'})}
function fly(el){const b=$('#cartBtn').getBoundingClientRect(),r=el.getBoundingClientRect(),e=document.createElement('div');e.className='fly';e.textContent='🍄';e.style.left=r.left+r.width/2-16+'px';e.style.top=r.top+'px';document.body.appendChild(e);
 const dx=b.left+b.width/2-(r.left+r.width/2),dy=b.top-r.top;
 e.animate([{transform:'translate(0,0) scale(1)'},{transform:`translate(${dx*.4}px,${dy-90}px) scale(1.5) rotate(120deg)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.4) rotate(300deg)`,opacity:.3}],{duration:750,easing:'ease-in'}).onfinish=()=>{e.remove();bump()}}
function add(id,el,q=1){cart[id]=(cart[id]||0)+q;render();if(RM)return;const c=el&&el.closest('.card');if(c){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}el?fly(el):bump()}
const cls=(c,on)=>document.body.classList.toggle(c,on);
function openItem(id){const m=byId(id);let q=1;const M=$('#modal');
 M.innerHTML=`<button class="x" aria-label="Close" data-close>✕</button><div class="art">${pic(m)}</div><div class="body"><h2>${m.n}</h2><p>${m.d}</p><div class="row"><span class="price">₹${m.p}</span><div class="qty"><button data-q="-1" aria-label="Less">−</button><b id="mq">1</b><button data-q="1" aria-label="More">+</button></div></div><button class="pill solid big" style="margin-top:16px" id="madd">Add to cart</button><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><label class="pill" style="cursor:pointer">📷 Use my photo<input type="file" accept="image/*" id="mph" hidden></label><button class="pill" id="mrst">Use drawing</button></div></div>`;
 M.onclick=e=>{const t=e.target;if(t.dataset.q){q=Math.max(1,q+ +t.dataset.q);$('#mq').textContent=q}
  if(t.id=='madd'){add(id,t,q);cls('modal-open',false)}if(t.hasAttribute('data-close'))cls('modal-open',false)};
 $('#mph').onchange=e=>{if(e.target.files[0])setPhoto(id,e.target.files[0])};$('#mrst').onclick=()=>{delete photos[id];savePh();refreshPh(id)};cls('modal-open',true);M.querySelector('.x').focus()}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.add)add(t.dataset.add,t);
 if(t.dataset.open)openItem(t.dataset.open);
 if(t.dataset.inc){cart[t.dataset.inc]++;render();bump()}
 if(t.dataset.dec){cart[t.dataset.dec]--;render()}
 if(t.dataset.f){document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-pressed',b==t));grid(t.dataset.f)}});
$('#cartBtn').onclick=()=>cls('cart-open',true);
$('#closeCart').onclick=()=>cls('cart-open',false);
$('#scrim').onclick=()=>{cls('cart-open',false);cls('modal-open',false)};
document.addEventListener('keydown',e=>{if(e.key=='Escape'){cls('cart-open',false);cls('modal-open',false)}});
$('#seeMenu').onclick=()=>$('#menu').scrollIntoView({behavior:RM?'auto':'smooth'});
$('#theme').onclick=()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark'};
$('#order').onclick=()=>{const nm=$('#name').value.trim()||'Guest',no='DS-'+Math.floor(1000+Math.random()*9000);
 $('#items').innerHTML=`<div id="done"><h3>Thank you, ${nm.replace(/</g,'&lt;')}!</h3><p>Order ${no} is being tossed in the pan. We’ll call you when it’s ready.</p></div>`;
 cart={};bill=null;$('#total').textContent='₹0';$('#badge').textContent=0;$('#order').disabled=true;$('#name').value='';save();if(!RM)$('#page').animate([{transform:'scale(.96)'},{transform:'scale(1.02)'},{transform:'scale(.96)'}],{duration:500})};
let photos={},bill=null;try{photos=JSON.parse(localStorage.getItem('dryspot-photos')||'{}')}catch(e){}
const pic=m=>{const s=photos[m.id]||m.photo;return s?`<img class="ph" src="${s}" alt="${m.n}">`:art(m)};
function savePh(){try{localStorage.setItem('dryspot-photos',JSON.stringify(photos))}catch(e){alert('The photo could not be saved because browser storage is full.')}}
function refreshPh(id){const a=document.querySelector('#modal .art');if(a)a.innerHTML=pic(byId(id));grid(document.querySelector('.tab[aria-pressed="true"]').dataset.f)}
function setPhoto(id,file){const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,720/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);photos[id]=c.toDataURL('image/jpeg',.82);savePh();refreshPh(id)};im.src=fr.result};fr.readAsDataURL(file)}
function rb(){const ids=Object.keys(cart).filter(i=>cart[i]>0);let t=0;
 $('#quick').innerHTML=MENU.map(m=>`<div class="qrow"><span>${m.n}<small>₹${m.p}</small></span><div class="qty"><button data-bd="${m.id}" aria-label="Less ${m.n}">−</button><b>${cart[m.id]||0}</b><button data-bi="${m.id}" aria-label="Add ${m.n}">+</button></div></div>`).join('');
 $('#blines').innerHTML=ids.length?ids.map(i=>{const m=byId(i),q=cart[i];t+=m.p*q;return `<tr><td>${m.n}</td><td>${q}</td><td>₹${m.p}</td><td>₹${m.p*q}</td></tr>`}).join(''):'<tr><td colspan="4" style="color:var(--muted)">No items yet.</td></tr>';
 $('#btot').textContent='₹'+t;$('#bcust').textContent=$('#cust').value.trim()||'–';
 $('#bno').textContent=bill?'Bill '+bill.no:'Draft bill';$('#bdate').textContent=bill?bill.at:'Not generated yet';rp(t)}
$('#cust').oninput=rb;
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.bi||t.dataset.bd){const id=t.dataset.bi||t.dataset.bd;cart[id]=Math.max(0,(cart[id]||0)+(t.dataset.bi?1:-1));bill=null;render();if(t.dataset.bi)bump()}
 if(t.id=='bgen'){if(!Object.values(cart).some(v=>v>0)){$('#bno').textContent='Add items first';return}bill={no:'DS-'+Math.floor(1000+Math.random()*9000),at:new Date().toLocaleString()};rb()}
 if(t.id=='bnew'){cart={};bill=null;$('#cust').value='';drawPay();render()}
 if(t.id=='bprint')window.print();if(t.id=='clearCart'){cart={};bill=null;render()}if(t.dataset.rm){delete cart[t.dataset.rm];bill=null;render()}if(t.dataset.pm){pm=t.dataset.pm;document.querySelectorAll('.pm').forEach(b=>b.setAttribute('aria-pressed',b==t));drawPay();bill=null;rb()}});
let pm='Cash',upi='';try{upi=localStorage.getItem('dryspot-upi')||''}catch(e){}
function drawPay(){$('#payx').innerHTML=pm=='Cash'?'<label for="recv">Amount received (₹)</label><input id="recv" type="number" min="0" inputmode="numeric" placeholder="e.g. 500">':pm=='UPI'?`<label for="upi">Your UPI ID</label><input id="upi" value="${upi.replace(/"/g,'&quot;')}" placeholder="yourname@bank" autocomplete="off"><small>The customer scans this with any UPI app. Check your phone for the payment before you generate the bill.</small>`:'<small>Take the payment on your card machine, then generate the bill.</small>'}
function rp(t){const rc=pm=='Cash'&&$('#recv')?+$('#recv').value||0:0;let ln='Payment: '+pm;
 if(rc)ln+=rc>=t?` · Received ₹${rc} · Change ₹${rc-t}`:` · Received ₹${rc} · Balance ₹${t-rc}`;
 if(pm=='UPI'&&upi)ln+=' · '+upi;
 ln+=' · '+(bill?(rc&&rc<t?'BALANCE DUE':'PAID'):'Pending');$('#bpay').textContent=ln;
 const q=$('#bqr');q.innerHTML='';q.hidden=pm!='UPI';
 if(pm=='UPI'){if(!upi||t<=0){q.innerHTML=`<span class="qnote">${!upi?'Enter your UPI ID to show the payment QR code on the bill.':'Add items to show the payment QR code.'}</span>`}
 else{const bx=document.createElement('div');bx.className='qrbox';q.appendChild(bx);
  const tx=document.createElement('div');tx.className='qrtxt';tx.innerHTML=`<b>Scan to pay ₹${t}</b><span>The amount is already filled in. Scan, check ₹${t} and pay.</span>`;q.appendChild(tx);
  try{new QRCode(bx,{text:`upi://pay?pa=${encodeURIComponent(upi)}&pn=Dry%20Spot&am=${t}.00&cu=INR&tn=${encodeURIComponent('Bill '+(bill?bill.no:'Dry Spot'))}`,width:150,height:150})}catch(e){bx.textContent='QR code unavailable.'}}}}
document.addEventListener('input',e=>{if(e.target.id=='recv')rb();if(e.target.id=='upi'){upi=e.target.value.trim();try{localStorage.setItem('dryspot-upi',upi)}catch(_){}rb()}});
const nav=$('#nav'),bg=$('#burger');
bg.onclick=()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
nav.addEventListener('click',e=>{if(e.target.matches('a'))nav.classList.remove('open')});
const links=[...nav.querySelectorAll('a')];
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+en.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
['home','menu','bill','about','contact'].forEach(i=>io.observe(document.getElementById(i)));
const sc=document.createElement('div');sc.className='scene';sc.innerHTML=art(MENU[4]);sc.appendChild(document.querySelector('.hero .logo'));document.querySelector('.hero').appendChild(sc);
drawPay();grid();render();
