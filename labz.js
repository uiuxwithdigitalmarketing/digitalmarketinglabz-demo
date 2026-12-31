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
const frame=$('.frame'),deck=$$('.deck .proj'),procs=$$('.pr2').map(p=>({p,li:$$('.steps li',p),n:$('.num',p),t:$('.track',p),k:-1})),
  idx=$$('.idx a').map(a=>({a,t:document.getElementById(a.hash.slice(1))})).filter(x=>x.t);
let tick=false;
function run(){
  tick=false;const vh=innerHeight;
  if(frame&&!still){const r=frame.getBoundingClientRect();frame.style.setProperty('--p',clamp((vh-r.top)/(vh*.75)).toFixed(3));frame.style.setProperty('--q',clamp((vh*.3-r.top)/(vh*.6)).toFixed(3))}
  lits.forEach(({el,w})=>{const r=el.getBoundingClientRect(),p=clamp((vh*.88-r.top)/(vh*.38+r.height));w.forEach((s,i)=>s.style.setProperty('--o',(.24+.76*clamp(p*w.length*1.15-i)).toFixed(2)))});
  if(!still)deck.forEach((c,i)=>{const n=deck[i+1];if(!n)return;const a=c.getBoundingClientRect(),b=n.getBoundingClientRect();c.style.setProperty('--d',clamp(1-(b.top-a.top-12)/a.height).toFixed(3))});
  procs.forEach(o=>{let k=0;o.li.forEach((l,i)=>{if(l.getBoundingClientRect().top<vh*.55)k=i});if(k===o.k)return;o.k=k;o.li.forEach((l,i)=>l.classList.toggle('on',i===k));o.n.textContent=k+1;o.t.style.setProperty('--w',(k+1)/o.li.length*100+'%')});
  if(idx.length){let k=0;idx.forEach((x,i)=>{if(x.t.getBoundingClientRect().top<vh*.4)k=i});idx.forEach((x,i)=>{x.a.classList.toggle('on',i===k);i===k?x.a.setAttribute('aria-current','true'):x.a.removeAttribute('aria-current')})}
  if(mk){
    let t=null;const on=$('.idx a.on .slot');
    slots.forEach(s=>{if((s.closest('.idx')&&s!==on)||!s.offsetWidth||s.closest('.off'))return;if(s.getBoundingClientRect().top<vh*.72)t=s});
    if(t)hop(t);
  }
}
const ask=()=>{if(!tick){tick=true;requestAnimationFrame(run)}};
addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',ask);run();

/* cursor light on joined grids */
if(matchMedia('(pointer:fine)').matches)$$('.jg').forEach(g=>g.addEventListener('pointermove',e=>{const c=e.target.closest('.jg>*');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));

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
