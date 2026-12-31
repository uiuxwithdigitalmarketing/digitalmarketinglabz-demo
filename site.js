
{
const $=s=>document.querySelector(s)||document.createElement('div');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

const hd=$('#hd');addEventListener('scroll',()=>hd.classList.toggle('s',scrollY>30),{passive:true});
const b=$('#burger'),m=$('#menu');
b.addEventListener('click',()=>{const o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);b.textContent=o?'✕':'☰'});
m.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{m.classList.remove('open');b.textContent='☰';b.setAttribute('aria-expanded',false)}));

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
