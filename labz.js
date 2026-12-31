/* DM Labz — behaviour for everything below the hero */
(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],$=(s,r=document)=>r.querySelector(s);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));

/* scroll-lit words */
const lits=$$('.lit').map(el=>{
  if(still)return null;
  const words=el.textContent.trim().split(/\s+/);el.setAttribute('aria-label',words.join(' '));
  el.innerHTML=words.map(w=>`<span aria-hidden="true">${w}</span>`).join(' ');
  return {el,w:[...el.children]};
}).filter(Boolean);

/* the travelling pin */
const slots=$$('.slot');let mk=null,at=null;
if(slots.length){
  mk=document.createElement('span');mk.className='mk';mk.setAttribute('aria-hidden','true');
  mk.innerHTML='<svg viewBox="0 0 24 24"><path fill="#ff5a36" d="M12 23.5S3.8 15.6 3.8 9a8.2 8.2 0 0 1 16.4 0c0 6.600-8.200 14.500-8.200 14.500z"/><circle cx="12" cy="9" r="3.300" fill="#fff"/></svg>';
}
function hop(to){
  if(!mk||to===at)return;
  const from=at&&mk.getBoundingClientRect();
  if(at)at.classList.remove('has');
  to.append(mk);to.classList.add('has');at=to;mk.classList.remove('land');
  if(!from||still)return;
  const b=to.getBoundingClientRect();if(!b.width)return;
  let dx=from.left-b.left,dy=from.top-b.top;const lim=innerHeight*.9;
  dy=clamp(dy,-lim,lim);dx=clamp(dx,-b.left,innerWidth-b.right);
  const s=from.width/b.width||1,lift=Math.min(130,40+Math.hypot(dx,dy)*.18);
  mk.getAnimations().forEach(a=>a.cancel());
  mk.animate([
    {transform:`translate(${dx}px,${dy}px) scale(${s})`,easing:'cubic-bezier(.3,.1,.5,1)'},
    {transform:`translate(${dx*.45}px,${dy*.45-lift}px) scale(${(s+1)/2}) rotate(${dx>0?-12:12}deg)`,offset:.5,easing:'cubic-bezier(.5,0,.8,.5)'},
    {transform:'none',offset:.86},{transform:'translateY(-12%)',offset:.93},{transform:'none'}
  ],{duration:850}).onfinish=()=>mk.classList.add('land');
}

/* one scroll loop */
const frame=$('.frame'),
  idx=$$('.idx a').map(a=>({a,t:document.getElementById(a.hash.slice(1))})).filter(x=>x.t);
/* route map */
const routes=$$('.rt').map(el=>{const m=$('.rt-map',el),d=$('.dn',m),L=d.getTotalLength(),s=$$('.rs',m),n=$$('.rn',m),pin=$('.rp',m);d.style.strokeDasharray=L;const a=[150,450,750,1050].map(x=>{let lo=0,hi=L;for(let i=0;i<24;i++){const q=(lo+hi)/2;d.getPointAtLength(q).x<x?lo=q:hi=q}return lo/L});return {a,el,m,d,L,s,n,pin,g:0,p:still?1:0,h:null}});
function drive(){
  routes.forEach(o=>{const t=still?o.a[3]:(o.h===null?o.a[0]+o.g*(o.a[3]-o.a[0]):o.a[o.h]);if(Math.abs(t-o.p)<.0005&&o.done)return;o.done=true;o.p+=(t-o.p)*(still?1:.09);
    const q=o.d.getPointAtLength(o.p*o.L);o.pin.style.left=q.x/12+'%';o.pin.style.top=q.y/6+'%';o.d.style.strokeDashoffset=o.L*(1-o.p);
    o.el.style.setProperty('--p',clamp((o.p-o.a[0])/(o.a[3]-o.a[0])).toFixed(4));
    let k=0;o.a.forEach((a,i)=>{const on=o.p>=a-.012;if(on)k=i;o.s[i].classList.toggle('on',on);o.n[i].classList.toggle('on',on)});o.s.forEach((x,i)=>x.classList.toggle('now',i===k))});
  if(!still&&routes.some(o=>o.v))requestAnimationFrame(drive);else going=false}
let going=false;const go4=()=>{if(!going){going=true;requestAnimationFrame(drive)}};
if(routes.length){const ro=new IntersectionObserver(e=>{e.forEach(x=>{routes.find(o=>o.m===x.target).v=x.isIntersecting});go4()});routes.forEach(o=>{ro.observe(o.m);o.s.forEach((x,i)=>{x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')o.h=i});x.addEventListener('pointerleave',()=>o.h=null)})});go4()}

let tick=false;
function run(){
  tick=false;const vh=innerHeight;
  if(frame&&!still){const r=frame.getBoundingClientRect();frame.style.setProperty('--p',clamp((vh-r.top)/(vh*.75)).toFixed(3));frame.style.setProperty('--q',clamp((vh*.3-r.top)/(vh*.6)).toFixed(3))}
  lits.forEach(({el,w})=>{const r=el.getBoundingClientRect(),p=clamp((vh*.88-r.top)/(vh*.38+r.height));w.forEach((s,i)=>s.style.setProperty('--o',(.24+.76*clamp(p*w.length*1.15-i)).toFixed(2)))});
  routes.forEach(o=>{const r=o.m.getBoundingClientRect();o.g=clamp((vh*.72-r.top)/(innerWidth<1001?r.height*.85:Math.max(200,vh*.72-150)))});
  if(idx.length){let k=0;idx.forEach((x,i)=>{if(x.t.getBoundingClientRect().top<vh*.4)k=i});idx.forEach((x,i)=>{x.a.classList.toggle('on',i===k);i===k?x.a.setAttribute('aria-current','true'):x.a.removeAttribute('aria-current')})}
  if(mk){
    let t=null;const on=$('.idx a.on .slot');
    slots.forEach(s=>{if((s.closest('.idx')&&s!==on)||!s.offsetWidth||s.closest('.off'))return;if((s.closest('.rt-map')||s).getBoundingClientRect().top<vh*.72)t=s});
    if(t)hop(t);
  }
}
const ask=()=>{if(!tick){tick=true;requestAnimationFrame(run)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);run();

/* cursor light on joined grids */
if(matchMedia('(pointer:fine)').matches)$$('.jg,.sv').forEach(g=>g.addEventListener('pointermove',e=>{const c=e.target.closest('.jg>*,.sv>*');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));

/* one answer open at a time, per group */
$$('.qa').forEach(g=>g.addEventListener('toggle',e=>{if(e.target.open)$$('details[open]',g).forEach(d=>{if(d!==e.target)d.open=false})},true));

/* package finder */
const press=(all,b)=>all.forEach(x=>x.setAttribute('aria-pressed',x===b));
const fp=$$('[data-plan]');
fp.forEach(b=>b.addEventListener('click',()=>{press(fp,b);const w=$('.plans');w.classList.add('pick2');$$('.pl',w).forEach(p=>{const on=p.id===b.dataset.plan;p.classList.toggle('sel',on);$('.slot',p).classList.toggle('off',!on);if(on){hop($('.slot',p));if(innerWidth<1001)p.scrollIntoView({behavior:still?'auto':'smooth',block:'center'})}})}));

/* work filter */
const wf=$$('[data-cat-btn]');
wf.forEach(b=>b.addEventListener('click',()=>{press(wf,b);const c=b.dataset.catBtn;let n=0;$$('.work.g2 .proj').forEach(p=>{const on=c==='all'||p.dataset.cat===c;p.hidden=!on;if(on)n++;p.classList.toggle('wide',on&&n===1);p.classList.add('in')});
  $$('.work.g2 .proj:not([hidden])').forEach((p,i,a)=>p.classList.toggle('wide',i===0&&a.length%2===1));$('#cnt').textContent=n+(n===1?' project':' projects')}));

/* free check */
const q=$('#quiz');
if(q){
  const li=$$('li',q),R=$('#res'),draw=()=>{
    const a=li.map(l=>($('input:checked',l)||{}).value),done=a.filter(Boolean).length,yes=a.filter(v=>v==='y').length,fix=li.filter((l,i)=>a[i]==='n');
    $('.sc',R).firstChild.textContent=yes;$('.track',R).style.setProperty('--w',yes/li.length*100+'%');
    const all=done===li.length;
    $('h3',R).textContent=!done?'Answer to see your score':!all?`${li.length-done} to go`:yes===li.length?'You are in great shape.':yes>=5?'Good base. A few gaps.':'Customers are missing you.';
    $('#rtxt').textContent=!done?'Nothing is saved or sent. It all stays on this page.':fix.length?'Worth fixing first:':all?'The basics are covered. Ads may be your next step.':'Nothing to fix so far.';
    $('ul',R).innerHTML=fix.slice(0,4).map(l=>`<li><a href="${l.dataset.to}"><span>${l.dataset.fix}</span><span aria-hidden="true">→</span></a></li>`).join('');
  };
  q.addEventListener('change',draw);draw();
}

/* services submenu: hover, click, keyboard */
const nd=$('.nd');
if(nd){const b=$('.nb',nd),set=v=>{nd.classList.toggle('op',v);b.setAttribute('aria-expanded',v)};
  b.addEventListener('click',()=>set(!nd.classList.contains('op')));
  nd.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);b.focus()}});
  nd.addEventListener('focusout',e=>{if(innerWidth>860&&!nd.contains(e.relatedTarget))set(false)});
  document.addEventListener('click',e=>{if(!nd.contains(e.target))set(false)});
  if($('.sub a.on',nd))$('a',nd).classList.add('on')}

/* search test: switch and typed queries */
const sp=$('.serp');
if(sp){const bs=$$('[data-seek]');bs.forEach(b=>b.addEventListener('click',()=>{press(bs,b);const on=b.dataset.seek==='1';sp.classList.toggle('up',on);$('.me small',sp).textContent=on?'Open now, two streets away':'Page two'}));
  if(!still){const ty=$('#ty'),Q=['plumber near me','bridal makeup near me','rug store toronto','lunch near me'];let q=0,n=Q[0].length,d=-1,v=false;
    new IntersectionObserver(e=>{v=e[0].isIntersecting}).observe(sp);
    const step=()=>{let w=70;if(v){n+=d;if(n<=0){d=1;q=(q+1)%Q.length;w=350}else if(n>=Q[q].length&&d>0){d=-1;w=2200}else if(d<0)w=32;ty.textContent=Q[q].slice(0,Math.max(0,n))||'\u200b'}setTimeout(step,w)};setTimeout(step,2200)}}

/* sideways gallery */
const gl=$('#gal');
if(gl){const go=d=>gl.scrollBy({left:d*(gl.firstElementChild.offsetWidth+20),behavior:still?'auto':'smooth'});$('#gp').onclick=()=>go(-1);$('#gx2').onclick=()=>go(1)}

/* contact form (demo) */
const f=$('#f');
if(f){
  const want=new URLSearchParams(location.search).get('need');if(want){const r=$$('input[name=need]',f).find(x=>x.value===want);if(r)r.checked=true}
  f.addEventListener('submit',e=>{e.preventDefault();$('#ok').style.display='block';f.reset()});
}
})();

/* Toronto skyline draws itself when the footer arrives */
(()=>{const t=document.querySelector('.tor');if(!t||matchMedia('(prefers-reduced-motion:reduce)').matches)return;t.classList.add('draw');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){t.classList.add('go');o.disconnect()}},{threshold:.2}).observe(t)})();
