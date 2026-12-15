const $=s=>document.querySelector(s),R=document.documentElement;
R.style.setProperty('--o',`url(${C.owner.photo2})`);R.style.setProperty('--o2',`url(${C.owner.photo})`);['me','me2','me3'].forEach(i=>$('#'+i).src=C.owner.cutout);
const pal=[["#5a1226","#1a050b"],["#7a2a1a","#1f0b07"],["#3a1030","#12050f"],["#6c3a22","#1a0d07"],["#4a1622","#14060a"]];let pi=0;
const ph=(img,l="",cls="")=>{const p=pal[pi++%pal.length];return `<div class="ph ${img?'has':''} ${cls}" style="--c1:${p[0]};--c2:${p[1]}">${img?`<img src="${img}" alt="${l}" loading="lazy">`:''}<i>${l?l+' · ':''}your photo here</i></div>`};
const wa=t=>`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t||'Hello Memory By Me!')}`;
const soc=()=>`<a href="${C.instagram}" target="_blank" rel="noopener" aria-label="Instagram">IG</a><a href="${C.facebook}" target="_blank" rel="noopener" aria-label="Facebook">f</a><a href="${C.youtube}" target="_blank" rel="noopener" aria-label="YouTube">▶</a><a href="${wa()}" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a>`;
const nav=[["Home","#home"],["About","#about"],["Services","#services"],["Work","#portfolio"],["Stories","#stories"],["Contact","#book"]];
$('#mn').innerHTML=nav.map(n=>`<li><a href="${n[1]}">${n[0]}</a></li>`).join('');
$('#mn').onclick=e=>{if(e.target.tagName=='A'){$('#mn').classList.remove('o');$('#mb').setAttribute('aria-expanded',false)}};$('#mb').onclick=()=>{$('#mb').setAttribute('aria-expanded',$('#mn').classList.toggle('o'))};
$('#n1').textContent=C.owner.name;
const card=s=>`<div class="cd"><h3>${s[0]}</h3><p>${s[1]}</p></div>`;$('#sl').innerHTML=C.services.slice(0,2).map(card).join('')+card(C.services[3]);$('#sr').innerHTML=card(C.services[2])+card(C.services[4])+card(C.services[7]);
$('#sg').innerHTML=C.services.map(s=>`<div class="it rv"><h3>${s[0]}</h3><p>${s[1]}</p><a href="#portfolio" data-f="${s[2]}">Explore</a></div>`).join('');
const cats=["All Work","Weddings","Pre-Weddings","Cinematic Films","Couples","Events","Portraits"];let cf="All Work";
function drawP(){$('#fl').innerHTML=cats.map(c=>`<button class="${c==cf?'a':''}" data-c="${c}">${c}</button>`).join('');$('#ms').innerHTML=C.portfolio.map((p,i)=>({p,i})).filter(o=>cf=="All Work"||o.p.cat==cf).map(o=>`<button data-i="${o.i}" aria-label="Open ${o.p.title}">${ph(o.p.img,o.p.title,o.p.tall?'t':'s')}<span class="cap"><small>${o.p.cat}</small><b>${o.p.title}</b></span>${o.p.video!==undefined?'<span class="pl">▶</span>':''}</button>`).join('')}
drawP();$('#fl').onclick=e=>{if(e.target.dataset.c){cf=e.target.dataset.c;drawP()}};document.addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(f){cf=f.dataset.f;drawP()}});
const md=$('#md'),mbd=$('#mbd');const vid=(v,i,t)=>v?`<video src="${v}" poster="${i||''}" controls autoplay playsinline></video>`:`<div class="vd"><div><div style="font-size:2.4rem">▶</div><p class="mut">${t}: add your video link in the content settings at the top of the code.</p></div></div>`;
function show(h){mbd.innerHTML=h;md.classList.add('o');document.body.style.overflow='hidden';md.scrollTop=0;md.querySelector('.x').focus()}function hide(){md.classList.remove('o');document.body.style.overflow='';mbd.innerHTML=''}
md.querySelector('.x').onclick=hide;md.onclick=e=>{if(e.target===md)hide()};addEventListener('keydown',e=>{if(e.key=='Escape')hide()});
$('#ms').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const p=C.portfolio[b.dataset.i];show(p.video!==undefined?`<h3 style="margin-bottom:16px">${p.title}</h3>${vid(p.video,p.img,p.title)}`:`${ph(p.img,p.title)}<h3 style="text-align:center;margin-top:14px">${p.title}</h3>`)};
$('#st').innerHTML=C.stories.map((s,i)=>`<button data-s="${i}" class="rv">${ph(s.img,s.title)}<small style="color:var(--gold)">${s.place}</small><h3>${s.title}</h3><p class="mut">${s.story}</p></button>`).join('');
$('#st').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const s=C.stories[b.dataset.s];show(`<small style="color:var(--gold)">${s.place}</small><h2>${s.title}</h2><p style="max-width:640px;font:600 1.4rem/1.4 var(--d);margin:18px 0">${s.story}</p>${ph(s.img,"Cover")}<div class="gl">${s.gallery.map((g,k)=>ph(g,"Gallery "+(k+1))).join('')}</div><h3 style="margin-bottom:14px">The film</h3>${vid(s.video,s.img,s.title)}<p style="text-align:center;margin-top:30px"><a class="pill pr" href="#book" onclick="hide()">Book your story</a></p>`)};
$('#fm').innerHTML=C.films.map((f,i)=>`<button data-v="${i}" class="rv" aria-label="Play ${f.title}">${ph(f.img,f.title)}<span class="pl">▶</span><span class="tt"><small style="color:var(--gold)">${f.tag}</small><br><b style="font:600 1.3rem var(--d)">${f.title}</b></span></button>`).join('');
$('#fm').onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const f=C.films[b.dataset.v];show(`<h3 style="margin-bottom:16px">${f.title}</h3>${vid(f.video,f.img,f.title)}`)};
$('#pg').innerHTML=C.process.map((p,i)=>`<div class="rv"><span>${i+1}</span><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('');
$('#wy').innerHTML=C.why.map(w=>`<div class="rv"><svg viewBox="0 0 24 24"><path d="${w[2]}"/></svg><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join('');
let ti=0;function drawT(){const t=C.reviews[ti];$('#tm').innerHTML=`${ph(t.img,t.name)}<blockquote>“${t.text}”</blockquote><p>${t.name}</p><div class="dt">${C.reviews.map((_,i)=>`<button class="${i==ti?'a':''}" data-t="${i}" aria-label="Review ${i+1}"></button>`).join('')}</div>`}
drawT();$('#tm').onclick=e=>{if(e.target.dataset.t){ti=+e.target.dataset.t;drawT()}};setInterval(()=>{ti=(ti+1)%C.reviews.length;drawT()},7000);
/* exhibition */
const tr=$('#tr'),N=C.portfolio.length,GAP=Math.min(innerWidth*.3,340);tr.innerHTML=C.portfolio.map(p=>`<div class="c">${ph(p.img,p.title)}</div>`).join('');const cs=[...tr.children];
function ex(){const s=$('#ex'),r=s.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(s.offsetHeight-innerHeight))),W=innerWidth,GAP=Math.min(W*.3,340),tot=GAP*(N-1);
 cs.forEach((c,i)=>{const x=W*.9+i*GAP-p*(tot+W*1.1),o=(x+GAP/2-W/2)/W;c.style.transform=`translateX(${x}px) translateZ(${-Math.abs(o)*380}px) rotateY(${-o*50}deg) rotateZ(${(i%2?1:-1)*2}deg)`;c.style.opacity=Math.max(.2,1-Math.abs(o)*.7)})}
/* calendar */
let cm=new Date();cm.setDate(1);let sel='';const pad=n=>String(n).padStart(2,'0');
function cal(){const y=cm.getFullYear(),m=cm.getMonth(),f=new Date(y,m,1).getDay(),d=new Date(y,m+1,0).getDate(),t=new Date();t.setHours(0,0,0,0);
 $('#mt').textContent=cm.toLocaleString('en',{month:'long',year:'numeric'});let h=['S','M','T','W','T','F','S'].map(x=>`<b>${x}</b>`).join('')+'<span></span>'.repeat(f);
 for(let i=1;i<=d;i++){const k=`${y}-${pad(m+1)}-${pad(i)}`,off=new Date(y,m,i)<t||C.booked.includes(k);h+=`<button data-d="${k}" ${off?'disabled':''} class="${k==sel?'sel':''}" aria-label="${k}">${i}</button>`}$('#cg').innerHTML=h}
cal();$('#pv').onclick=()=>{cm.setMonth(cm.getMonth()-1);cal()};$('#nx').onclick=()=>{cm.setMonth(cm.getMonth()+1);cal()};
$('#cg').onclick=e=>{const b=e.target.closest('[data-d]');if(b&&!b.disabled){sel=b.dataset.d;$('#dt').value=sel;cal()}};
$('#ty').innerHTML=C.types.map(t=>`<option>${t}</option>`).join('');
$('#fm2').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));window.open(wa(`Hello Memory By Me! I'd like to book a session.\nName: ${d.name}\nPhone: ${d.phone}\nEmail: ${d.email}\nEvent: ${d.type}\nDate: ${d.date}\nLocation: ${d.loc}\nMessage: ${d.msg}`),'_blank');$('#fs').textContent='Opening WhatsApp with your details. Press send there to finish.'};
$('#ci').innerHTML=`${C.phone}<br>${C.email}`;$('#so1').innerHTML=soc();$('#so2').innerHTML=soc();
$('#op').src=C.owner.photo;$('#oi').textContent="“"+C.owner.intro+"”";$('#on').textContent=C.owner.name;$('#or').textContent=C.owner.role;$('#oc').innerHTML=`${C.phone} &nbsp;|&nbsp; ${C.email}`;
$('#fn').innerHTML=[...nav,["Instagram",C.instagram],["WhatsApp",wa()]].map(n=>`<li><a href="${n[1]}" ${n[1][0]!='#'?'target="_blank" rel="noopener"':''}>${n[0]}</a></li>`).join('');
setTimeout(()=>{$('#ld').style.transform='translateY(-100%)';setTimeout(()=>$('#ld').remove(),1100)},1800);
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const wm=$('#wm');addEventListener('scroll',()=>{if(scrollY<innerHeight*1.2)wm.style.transform=`translateY(${scrollY*.3}px)`;ex()},{passive:true});addEventListener('resize',ex);ex();
const fcs=[...document.querySelectorAll('.fc')],base=fcs.map(f=>f.style.transform);addEventListener('mousemove',e=>{const dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;fcs.forEach((f,i)=>f.style.transform=`${base[i]} translate(${dx*(i+1)*-14}px,${dy*(i+1)*-14}px)`);const c=$('#cur');c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';c.classList.toggle('b',!!e.target.closest('a,button'))});