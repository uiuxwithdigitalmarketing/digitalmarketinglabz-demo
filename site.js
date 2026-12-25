
{
const $=s=>document.querySelector(s)||document.createElement('div');
const words=['Website Development','Local SEO','Mobile Apps','Domain & Hosting','Google & Social Ads','Marketing Consulting'];
const row=words.map(w=>`<span>${w}</span>`).join('');$('#mq').innerHTML=row+row;

const ic={
 cube:'<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M21 7l-9 5-9-5"/>',
 play:'<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/>',
 chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
 spark:'<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"/>',
 web:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M2 9h20"/>',
 pin:'<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"/>'};
const svc=[
 ['web','#ff5a36','Website Development','A fast, mobile-first website that explains what you do in seconds and makes calling or enquiring one tap away.'],
 ['pin','#14b89c','Local SEO','Your Google Business Profile, service pages and listings set up so you show up on Google and Maps in the areas you serve.'],
 ['chart','#e83e8c','Google & Social Ads','Google, Facebook and Instagram ads aimed at people near you who are ready to buy — tracked so you see what each lead costs.'],
 ['globe','#3b82f6','Domain & Hosting','Your .com, .ca or .net, fast secure hosting and SSL, all looked after so you never have to think about it.'],
 ['phone','#7b61ff','Mobile Apps','One app for iPhone and Android, built from a single codebase — for bookings, loyalty or ordering.'],
 ['spark','#f5a524','Marketing Advice','Stuck on something specific? A straight-talking session on what to fix first, and what to skip.']];
$('#svc').innerHTML=svc.map(([k,c,h,p],i)=>`<div class="card rv" style="--k:${c};transition-delay:${i%3*.1}s"><div class="ic"><svg viewBox="0 0 24 24">${ic[k]}</svg></div><h3>${h}</h3><p>${p}</p></div>`).join('');

const pr=[
 ['Basic','$99','For getting online · startups and new businesses',['One-page site that says what you do and how to reach you','Made for phones, with tap-to-call and an enquiry form','Set up so Google can read it','Domain + hosting available as an add-on','1 month of edits after launch'],0],
 ['Standard','$499','For looking like the best choice · local stores and services',['Up to 5 pages, one for each main service','Gallery of your real work or products','Google-ready titles, sitemap and page setup','Domain + hosting free for the first year','1 month of edits after launch'],1],
 ['Premium','$899','For selling online · e-commerce and catalogue sites',['WordPress site with 10+ product or service pages','Product gallery, cart and payment gateway setup','Google-ready product pages','Domain + hosting free for the first year','1 month of edits after launch'],0]];
$('#pr').innerHTML=pr.map(([n,a,f,l,h],i)=>`<div class="plan rv${h?' hot':''}" style="transition-delay:${i*.1}s">${h?'<span class="tag">Most popular</span>':''}<h3>${n.toUpperCase()}</h3><div class="amt">${a} <small>one-time · you own it</small></div><p class="for">${f}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn" href="contact.html">Get my free preview →</a></div>`).join('');
const wy=[['Page one wins','If you are not on the first screen of results, most people never see the rest of your website.'],['Demand is already there','People near you are searching for what you sell right now. The job is being the business they find.'],['Fixed price, no guessing','You know the full cost before we start. No hourly meter, no surprise invoices.'],['Talk to the builders','The people who build your site are the people who answer. No chatbot, no relay.']];
$('#wy').innerHTML=wy.map(([h,p],i)=>`<div class="rv" style="transition-delay:${i*.08}s"><b>0${i+1}</b><h3>${h}</h3><p>${p}</p></div>`).join('');
const inc=[['📱','Made for phones','Most customers find you on a phone first.'],['📞','Tap to call','One tap from any page to reach you.'],['✉️','Enquiry form','Lands in your inbox, tested before launch.'],['🗂️','A page per service','So Google can match you to each job.'],['📍','Your service areas','Mention the towns and neighbourhoods you cover.'],['🔎','Google setup','Titles, sitemap and the details search engines read.'],['🖼️','Your real work','Photos of your jobs and products, not stock.'],['🔒','SSL & secure hosting','The padlock in the browser, set up for you.']];
$('#inc').innerHTML=inc.map(([e,h,p],i)=>`<div class="rv" style="transition-delay:${i%4*.06}s"><i aria-hidden="true">${e}</i><span><h3>${h}</h3><p>${p}</p></span></div>`).join('');
$('#ch').innerHTML=['Contractors & trades','Salons & spas','Clinics & wellness','Restaurants & cafés','Retail stores','Law & accounting','Real estate','E-commerce brands','Cleaning services','Auto & repair','Fitness studios','Non-profits & unions'].map(t=>`<span>${t}</span>`).join('');
const fq=[['Do I have to pay before I see anything?','No. We design your homepage first and send you a link. If the direction is not right, you walk away.'],['Do I own my website?','Yes. Our packages are one-time payments, and the site is yours once it is paid for.'],['Is hosting included?','Standard and Premium include a domain and hosting free for the first year. On Basic it is an add-on.'],['How long does it take?','Once we have your content and approval on the preview, we agree a launch date up front so you are not left guessing.'],['Do you guarantee Google rankings?','No one honestly can, because nobody controls Google. We do the work that gives you the best chance: the right pages, a set-up Google profile and clean technical basics.'],['What do you need from me?','Your logo if you have one, photos of your work, the services you offer and the areas you serve. We help with the wording.'],['Can you fix the website I already have?','Often, yes. Send us the link and we will tell you honestly whether it is worth fixing or rebuilding.']];
$('#fq').innerHTML=fq.map(([q,a],i)=>`<details${i===0?' open':''}><summary>${q}</summary><p>${a}</p></details>`).join('');

const G={n:[1280,495,640,358,390,349],r:[1164,450,581,325,390,394]};
const wk=[
 ['DirectWay Recycling','E-waste recycling · Ontario','https://directwayrecycling.ca/','directway','#2f7d32','n'],
 ['JS Legal Consulting','Business incorporation · Ontario','https://jslegalconsulting.ca/','jslegal','#e89a1c','n'],
 ['Natasha Mann Artistry','Bridal makeup artist','https://natashamannartistry.com/','natasha','#c98b6b','n'],
 ['Rugs Place','Persian rug store · WooCommerce','https://rugs-place.com/','rugs','#8b2c2c','r'],
 ['S&V Millets','Millet products store · WooCommerce','https://svmillets.com/','svmillets','#7fb71f','n'],
 ['Kalm Beauty & Wellness','Skincare & wellness studio','https://kalmbeautywellness.com/','kalm','#1fae9b','n'],
 ['OPSEU Local 374','Union local · Mackenzie Health','https://opseulocal374.org/','opseu','#2d58c6','n']];
const cols=(f,iw,ih,cw,hb)=>{const sz=(iw/cw*100).toFixed(2)+'% auto',bx=(cw/(iw-cw)*100).toFixed(2)+'%';return `<div class="col" style="aspect-ratio:${cw}/${ih};background-image:url(${f});background-size:${sz};background-position:0 0"></div><div class="col" style="aspect-ratio:${cw}/${hb};background-image:url(${f});background-size:${sz};background-position:${bx} 0"></div>`};
$('#wk').innerHTML=wk.map(([t,s,u,k,c,g],i)=>{const [iw,ih,tc,th,mc,mh]=G[g],w='work/'+k;return `<a class="proj rv${i===0?' wide':''}" href="${u}" target="_blank" rel="noopener" style="--k:${c}66;transition-delay:${i%2*.1}s" aria-label="${t.replace('&','&amp;')} — open live site in a new tab">
<figure class="stage2">
 <div class="dev dk"><div class="bz"><div class="scr"><div class="rail"><img src="${w}-d1.jpg" alt="${t.replace('&','&amp;')} website on desktop" loading="lazy" width="${iw}" height="${ih}"><img src="${w}-d2.jpg" alt="" loading="lazy" width="${iw}" height="${ih}"></div></div></div><div class="neck"></div><div class="base"></div></div>
 <div class="dev tb"><div class="bz"><div class="scr" role="img" aria-label="${t.replace('&','&amp;')} website on tablet">${cols(w+'-t.jpg',iw,ih,tc,th)}</div></div></div>
 <div class="dev ph"><div class="bz"><div class="scr" role="img" aria-label="${t.replace('&','&amp;')} website on mobile">${cols(w+'-m.jpg',iw,ih,mc,mh)}</div></div></div>
</figure>
<div class="pinfo"><div><h3>${t.replace('&','&amp;')}</h3><small>${s}</small></div><span class="go" aria-hidden="true">↗</span></div></a>`}).join('');

const pc=[['Tell us about you','A short form or a quick call: what you do, where you work and what you want more of.','25%'],['See your free preview','We design your homepage and send you a live link. Ask for changes, or walk away.','50%'],['Approve & build','Happy with it? We build the full site and set it up for Google.','75%'],['Launch & get found','We go live on your domain, connect your Google profile and keep improving.','100%']];
$('#pc').innerHTML=pc.map(([h,p,w],i)=>`<div class="step rv" style="--w:${w};transition-delay:${i*.1}s"><b>0${i+1}</b><h3>${h}</h3><p>${p}</p><div class="bar"><i></i></div></div>`).join('');

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

const hd=$('#hd');addEventListener('scroll',()=>hd.classList.toggle('s',scrollY>30),{passive:true});
const b=$('#burger'),m=$('#menu');
b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'});
m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{m.classList.remove('open');b.textContent='☰';b.setAttribute('aria-expanded',false)}));

const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!reduce&&matchMedia('(pointer:fine)').matches){
 document.querySelectorAll('.card').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%');c.style.transform=`perspective(800px) rotateY(${(x-.5)*8}deg) rotateX(${(.5-y)*8}deg)`});
  c.addEventListener('mouseleave',()=>c.style.transform='')});
}

$('#f').addEventListener('submit',e=>{e.preventDefault();$('#ok').style.display='block';e.target.reset()});
}

/* ---- hero particle galaxy -> map pin ---- */
(()=>{if(!document.getElementById('gx'))return;const $=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const cv=$('#gx'),cx=cv.getContext('2d'),hero=$('#top'),hc=$('#hcopy'),cap=$('#hcap');
 const mob=matchMedia('(max-width:700px)').matches,N=mob?2400:5200,DPR=Math.min(devicePixelRatio||1,mob?1.5:1.75);
 let W,H,S;const P=new Float32Array(N*6),C=new Array(N),sz=new Float32Array(N),tw=new Float32Array(N);
 const pal=['255,255,255','255,255,255','235,230,255','255,150,120','190,170,255','120,235,215'];
 // pin target: head ring + body tapering to tip, as 3D shell
 function pin(i){const r=Math.random();let x,y,z;
  if(r<.62){const a=Math.random()*Math.PI*2,R=.36,rr=R*(.55+.45*Math.sqrt(Math.random()));x=Math.cos(a)*rr;y=-.32+Math.sin(a)*rr;z=(Math.random()-.5)*.16*(rr/R)}
  else{const t=Math.pow(Math.random(),.8),w=.34*(1-t);const side=Math.random()<.5?-1:1;x=side*w*Math.sqrt(Math.random());y=-.08+t*.7;z=(Math.random()-.5)*.12*(1-t)}
  if(Math.random()<.08){const a=Math.random()*Math.PI*2,rr=.13;x=Math.cos(a)*rr;y=-.32+Math.sin(a)*rr;z=0}
  const k=mob?.78:.62;return [x*k,(y-.02)*k,z*k]}
 for(let i=0;i<N;i++){
  const arm=i%3,rad=Math.pow(Math.random(),.65),ang=arm*2.0944+rad*5.4+(Math.random()-.5)*(0.5+rad*.4);
  const sp=.05+.95*rad,nz=(Math.random()-.5)*(.08*(1-rad)+.02);
  const core=Math.random()<.12;const rr=core?Math.random()*.12:sp;
  P[i*6]=Math.cos(ang)*rr;P[i*6+1]=Math.sin(ang)*rr;P[i*6+2]=nz;
  const t=pin(i);P[i*6+3]=t[0];P[i*6+4]=t[1];P[i*6+5]=t[2];
  C[i]=Math.random()<.78?0:1+Math.floor(Math.random()*5);sz[i]=Math.random()<.04?2.2:.6+Math.random()*1.1;tw[i]=Math.random()*6.28}
 const FS=pal.map(c=>Array.from({length:12},(_,q)=>`rgba(${c},${((q+1)/12).toFixed(3)})`)),GS=pal.map(c=>`rgba(${c},.12)`);
 const stars=Array.from({length:mob?90:180},()=>[Math.random(),Math.random(),Math.random()*.9+.2,Math.random()*6.28]);
 function rs(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0);S=Math.min(W,H)*(mob?.62:.5)}
 rs();addEventListener('resize',rs);
 let prog=0,vis=true,mx=0,my=0;
 const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 function onScroll(){const r=hero.getBoundingClientRect(),span=hero.offsetHeight-innerHeight;prog=cl(-r.top/Math.max(span,1),0,1);
  hc.style.opacity=cl(1-prog*2.6,0,1);hc.style.transform=`translateY(${-prog*60}px) scale(${1-prog*.05})`;
  cap.style.opacity=cl((prog-.55)*3.2,0,1);cap.style.transform=`translateY(${(1-cl((prog-.55)*3.2,0,1))*20}px)`}
 addEventListener('scroll',onScroll,{passive:true});onScroll();
 if(matchMedia('(pointer:fine)').matches)addEventListener('mousemove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
 let run=false;const kick=()=>{if(!run&&vis&&!reduce){run=true;requestAnimationFrame(fr)}};
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;kick()}).observe(hero);
 let sm=0,smx=0,smy=0;
 function draw(t){
  cx.globalCompositeOperation='source-over';cx.fillStyle='#05040b';cx.fillRect(0,0,W,H);
  cx.globalCompositeOperation='lighter';
  for(const s of stars){const a=.25+.35*Math.sin(t*.0012+s[3]);cx.fillStyle=`rgba(255,255,255,${a*s[2]})`;cx.fillRect(s[0]*W,s[1]*H,s[2],s[2])}
  sm+=(ease(cl((prog-.08)/.62,0,1))-sm)*.08;smx+=(mx-smx)*.05;smy+=(my-smy)*.05;
  const m=sm,rot=t*.00007+m*.6,tilt=1.05*(1-m)+.0,cr=Math.cos(rot),sr=Math.sin(rot),ct=Math.cos(tilt),st2=Math.sin(tilt);
  const ry=Math.sin(t*.0005)*.65*m+smx*.6,cy=Math.cos(ry),sy=Math.sin(ry);
  const ox=W/2+smx*30,oy=H*(.52-m*.1)+smy*20,F=2.6;
  for(let i=0;i<N;i++){const k=i*6;
   // galaxy: spin in plane, then tilt around X
   let gx=P[k]*cr-P[k+1]*sr,gy=P[k]*sr+P[k+1]*cr,gz=P[k+2];
   let y1=gy*ct-gz*st2,z1=gy*st2+gz*ct;gx*=1.25;
   // pin: rotate around Y
   const px=P[k+3]*cy+P[k+5]*sy,pz=-P[k+3]*sy+P[k+5]*cy,py=P[k+4];
   const j=Math.sin(i*12.9898)*.5;const w=cl(m*1.25-j*.25,0,1);const e=w*w*(3-2*w);
   const X=gx+(px-gx)*e,Y=y1+(py-y1)*e,Z=z1+(pz-z1)*e;
   const d=F/(F+Z);const sx=ox+X*S*d,sy2=oy+Y*S*d;if(sx<-5||sx>W+5||sy2<-5||sy2>H+5)continue;
   const tw2=.55+.45*Math.sin(t*.002+tw[i]);const a=cl((.35+.5*tw2)*d*(.7+e*.4),0,1);const r=sz[i]*d;
   cx.fillStyle=FS[C[i]][Math.max(0,Math.round(a*12)-1)];
   if(r>1.6){cx.fillRect(sx-r/2,sy2-r/2,r,r);cx.fillStyle=GS[C[i]];cx.fillRect(sx-r*1.6,sy2-r*1.6,r*3.2,r*3.2)}
   else cx.fillRect(sx-r/2,sy2-r/2,r,r)}
  // core glow
  const g=cx.createRadialGradient(ox,oy-m*S*.3,0,ox,oy-m*S*.3,S*(.5-m*.25));g.addColorStop(0,`rgba(255,120,90,${.16+m*.1})`);g.addColorStop(.4,'rgba(150,120,255,.06)');g.addColorStop(1,'rgba(0,0,0,0)');
  cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 function fr(t){if(!vis){run=false;return}draw(t);requestAnimationFrame(fr)}
 if(reduce)draw(0);else kick();
})();
/* ---- 3D hero slider ---- */
(()=>{const R=document.getElementById('hsR');if(!R)return;
const hs=document.getElementById('slides'),T=document.getElementById('hsT'),D=document.getElementById('hsD'),N=document.getElementById('hsN'),S=document.getElementById('hsS'),TL=document.getElementById('hsTilt');
const red=matchMedia('(prefers-reduced-motion:reduce)').matches,DUR=6500;
const chip=(c,e,t)=>'<span class="hs-chip"><b style="background:'+c+'">'+e+'</b>'+t+'</span>';
const sl=[
 {c:'#ff5a36',c2:'#7b61ff',eb:'Website development',h:'Websites that turn visitors into <em>calls</em>.',p:'Fast, mobile-first websites from $99 — built around how your customers search, compare and get in touch.',a:['Get my free preview','contact.html'],b:['See pricing','pricing.html'],
  f:'<div class="hs-l z1 f-br"><div class="f-bar"><i></i><i></i><i></i><span>yourbusiness.com</span></div><img src="work/jslegal-d1.jpg" alt="" loading="eager"></div><div class="hs-l z3 f1a">'+chip('#ff5a36','✆','Tap to call')+'</div><div class="hs-l z2 f1b">'+chip('#22a06b','✓','New enquiry')+'</div><div class="hs-l z1 f1c"><span></span><span></span><span></span></div>'},
 {c:'#3de0c4',c2:'#2d58c6',eb:'Local SEO',h:'Show up on <em>Google Maps</em>, where buyers look first.',p:'Google Business Profile, service-area pages and listings set up so nearby customers find you before a competitor.',a:['Get found locally','contact.html'],b:['How it works','process.html'],
  f:'<div class="hs-l z1 f-map"><span class="pin" style="left:18%;top:30%"></span><span class="pin" style="left:70%;top:62%"></span><span class="pin" style="left:36%;top:68%"></span><span class="pin big" style="left:52%;top:28%"></span></div><div class="hs-l z2 f-list"><strong>Your Business</strong><small>Open now · Near you</small><div class="row"><span>Call</span><span>Directions</span><span>Website</span></div></div>'},
 {c:'#e83e8c',c2:'#ff5a36',eb:'Google & social ads',h:'Ads that reach people <em>ready to buy</em>.',p:'Google, Facebook and Instagram campaigns aimed at your area — with every lead tracked, so you know what each one costs.',a:['Plan my ads','contact.html'],b:['All services','services.html'],
  f:'<div class="hs-l z2 f-ad"><small>Sponsored · yourbusiness.com</small><strong>Your Business — Book Today</strong><p>Trusted local service. Free quotes. Call or book online in minutes.</p></div><div class="hs-l z1 f-bars"><span style="height:30%"></span><span style="height:45%"></span><span style="height:40%"></span><span style="height:62%"></span><span style="height:78%"></span><span style="height:100%"></span></div><div class="hs-l z3 f3a">'+chip('#e83e8c','↗','Leads tracked')+'</div>'},
 {c:'#7b61ff',c2:'#3de0c4',eb:'Domain & hosting',h:'Your domain, hosting and SSL, <em>handled</em>.',p:'Secure, fast hosting with your .com, .ca or .net — free for the first year on Standard and Premium.',a:['Get started','contact.html'],b:['Compare packages','pricing.html'],
  f:'<div class="hs-l z2 f-url"><i>🔒</i>https://yourbusiness.com</div><div class="hs-l z1 f-srv"><div></div><div></div><div></div></div><div class="hs-l z3 f4a">'+chip('#22a06b','✓','SSL active')+'</div><div class="hs-l z2 f4b">'+chip('#7b61ff','⚡','Fast hosting')+'</div>'},
 {c:'#f5a524',c2:'#e83e8c',eb:'Mobile apps',h:'One app for <em>iPhone and Android</em>.',p:'Hybrid apps from a single codebase — for bookings, loyalty or ordering — that grow with your business.',a:['Talk about an app','contact.html'],b:['See our work','work.html'],
  f:'<div class="hs-l z1 f-ph"><div class="ap"></div><div class="it"></div><div class="it"></div><div class="it"></div><div class="bt"></div></div><div class="hs-l z3 f5a">'+chip('#f5a524','★','Book in 2 taps')+'</div><div class="hs-l z2 f5b">'+chip('#1a73e8','◎','iOS + Android')+'</div>'}];
const n=sl.length,step=360/n;let i=0,pos=0,timer=null,paused=false;
T.innerHTML=sl.map((s,k)=>'<article class="hs-t'+(k?'':' on')+'" id="hst'+k+'" role="group" aria-roledescription="slide" aria-label="'+(k+1)+' of '+n+'"'+(k?' aria-hidden="true"':'')+'><span class="hs-eb" style="color:'+s.c+'">'+s.eb+'</span>'+'<h2>'+s.h+'</h2>'+'<p>'+s.p+'</p><div class="hs-cta"><a class="btn" href="'+s.a[1]+'"'+(k?' tabindex="-1"':'')+'>'+s.a[0]+' →</a><a class="btn ghost" href="'+s.b[1]+'"'+(k?' tabindex="-1"':'')+'>'+s.b[0]+'</a></div></article>').join('');
R.innerHTML=sl.map((s,k)=>'<div class="hs-f'+(k?'':' on')+'" data-k="'+k+'" aria-hidden="true"><div class="hs-card">'+s.f+'</div></div>').join('');
D.innerHTML=sl.map((s,k)=>'<button role="tab" aria-label="Slide '+(k+1)+': '+s.eb+'" aria-selected="'+(k?'false':'true')+'"'+(k?'':' class="on"')+'><i></i></button>').join('');
const F=[...R.children],A=[...T.children],B=[...D.children];
function lay(){const cw=R.offsetWidth,rad=Math.round(cw/2/Math.tan(Math.PI/n))+40;R.dataset.r=rad;F.forEach((f,k)=>f.style.transform='rotateY('+(k*step)+'deg) translateZ('+rad+'px)');ring()}
function ring(){R.style.transform='translateZ(-'+R.dataset.r+'px) rotateY('+(-pos*step)+'deg)'}
function go(k,dir){k=((k%n)+n)%n;if(k===i)return;let d=k-i;if(dir)d=dir>0?((d+n)%n):-((n-d)%n);else if(Math.abs(d)>n/2)d-=Math.sign(d)*n;pos+=d;const old=A[i];old.classList.remove('on');old.classList.add('out');old.setAttribute('aria-hidden','true');old.querySelectorAll('a').forEach(a=>a.tabIndex=-1);setTimeout(()=>old.classList.remove('out'),500);
 i=k;const s=sl[i];A[i].classList.add('on');A[i].removeAttribute('aria-hidden');A[i].querySelectorAll('a').forEach(a=>a.removeAttribute('tabindex'));F.forEach((f,j)=>f.classList.toggle('on',j===i));B.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i)});
 N.textContent=String(i+1).padStart(2,'0')+' / '+String(n).padStart(2,'0');hs.style.setProperty('--sc',s.c);hs.style.setProperty('--sc2',s.c2);ring();restart()}
function restart(){clearTimeout(timer);B.forEach(b=>{const x=b.firstChild;x.style.animation='none';x.offsetWidth;x.style.animation=''});if(!red&&!paused)timer=setTimeout(()=>go(i+1,1),DUR)}
document.getElementById('hsPrev').onclick=()=>go(i-1,-1);document.getElementById('hsNext').onclick=()=>go(i+1,1);
B.forEach((b,k)=>b.onclick=()=>go(k));F.forEach((f,k)=>f.onclick=()=>go(k));
hs.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1,1);if(e.key==='ArrowLeft')go(i-1,-1)});
const pause=v=>{paused=v;hs.classList.toggle('paused',v);if(v)clearTimeout(timer);else restart()};
hs.addEventListener('focusin',()=>pause(true));hs.addEventListener('focusout',e=>{if(!hs.contains(e.relatedTarget))pause(false)});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else if(!paused)restart()});
let sx=null;S.addEventListener('pointerdown',e=>sx=e.clientX);S.addEventListener('pointerup',e=>{if(sx!==null&&Math.abs(e.clientX-sx)>40)go(i+(e.clientX<sx?1:-1),e.clientX<sx?1:-1);sx=null});
if(!red&&matchMedia('(pointer:fine)').matches){S.addEventListener('mousemove',e=>{const r=S.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;TL.style.transform='rotateY('+(x*14)+'deg) rotateX('+(-y*10)+'deg)'});S.addEventListener('mouseleave',()=>TL.style.transform='')}
addEventListener('resize',lay);lay();restart();
// soft dot field
const cv=document.getElementById('hsdots');if(cv&&!red){const c=cv.getContext('2d');let W,H,P=[];const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight;P=Array.from({length:Math.min(90,Math.round(W/14))},()=>({x:Math.random()*W,y:Math.random()*H,v:.1+Math.random()*.35,r:Math.random()*1.4+.3}))};rs();addEventListener('resize',rs);
 let vis=true,run=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!run){run=true;requestAnimationFrame(f)}}).observe(hs);
 function f(){if(!vis){run=false;return}c.clearRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.6)';P.forEach(p=>{p.y-=p.v;if(p.y<-4){p.y=H+4;p.x=Math.random()*W}c.fillRect(p.x,p.y,p.r,p.r)});requestAnimationFrame(f)}}
})();

{const p=(location.pathname.split('/').pop()||'index.html').replace('.html','');document.querySelectorAll('#menu a').forEach(a=>{if(a.getAttribute('href').replace('.html','')===p){a.classList.add('on');a.setAttribute('aria-current','page')}})}
