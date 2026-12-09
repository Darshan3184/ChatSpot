const mx=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const rnd=sd=>()=>(sd=sd*16807%2147483647)/2147483647;
let _u=0;
export function art(it){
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

const cache=new Map();
export const artFor=m=>{if(!cache.has(m.id))cache.set(m.id,art(m));return cache.get(m.id)};
export const picHtml=(m,photos)=>{const s=photos[m.id]||m.photo;return s?`<img class="ph" src="${s}" alt="${m.n}">`:artFor(m)};
