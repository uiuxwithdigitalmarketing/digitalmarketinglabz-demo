/* DM Labz home page behaviour */
(()=>{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],$=(s,r=document)=>r.querySelector(s);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const press=(all,b)=>all.forEach(x=>x.setAttribute('aria-pressed',x===b));
const seen=(el,fn,t=.35)=>new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();fn()}},{threshold:t}).observe(el);

/* who we build for: one panel open at a time */
const pn=$$('.m-pan a');
pn.forEach(a=>['pointerenter','focus'].forEach(v=>a.addEventListener(v,()=>pn.forEach(x=>x.classList.toggle('on',x===a)))));

/* service cards: glow follows the cursor */
$$('.sv a').forEach(a=>a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect();a.style.setProperty('--x',e.clientX-r.left+'px');a.style.setProperty('--y',e.clientY-r.top+'px')}));

/* phone: plays once, then stays where you leave it */
const mb=$$('.m-min button'),mv=$$('.m-v');let tm;
const show=i=>{press(mb,mb[i]);mv.forEach((v,k)=>v.classList.toggle('on',k===i))};
mb.forEach((b,i)=>b.addEventListener('click',()=>{clearInterval(tm);show(i)}));
if(!still)seen($('.m-ph'),()=>{let i=0;tm=setInterval(()=>{show(++i);if(i===3)clearInterval(tm)},2600)},.5);

/* work: point at a name, see the site */
const wl=$$('.m-ls a'),wp=$$('.m-pv div');
wl.forEach((a,i)=>['pointerenter','focus'].forEach(v=>a.addEventListener(v,()=>{wl.forEach(x=>x.classList.toggle('on',x===a));wp.forEach((d,k)=>d.classList.toggle('on',k===i))})));

/* the bill */
const D=JSON.parse($('#m-plans').textContent),pb=$$('.m-pick button'),rc=$('.m-rc');
pb.forEach((b,i)=>b.addEventListener('click',()=>{press(pb,b);const [n,a,l]=D[i];$('h3',rc).textContent=n;$('.m-tot b',rc).textContent=a;
  $('ul',rc).replaceChildren(...[['Homepage preview','$0'],...l.map(x=>[x,'included'])].map(r=>{const li=document.createElement('li');r.forEach(t=>{const s=document.createElement('span');s.textContent=t;li.append(s)});return li}));
  rc.classList.remove('pr');void rc.offsetWidth;rc.classList.add('pr')}));

/* streetcar follows the scroll */
const tr=$('.m-tr'),sl=$$('.m-st li');let p=0,g=0,on=false;
const drive=()=>{const r=tr.getBoundingClientRect(),h=innerHeight;g=still?1:Math.max(0,Math.min(1,(h*.72-r.top)/(h*.42)));p+=(g-p)*(still?1:.1);tr.style.setProperty('--p',p.toFixed(4));sl.forEach((l,i)=>l.classList.toggle('on',p>=i/3-.03));if(on&&!still)requestAnimationFrame(drive)};
new IntersectionObserver(e=>{const was=on;on=e[0].isIntersecting;if(on&&!was)drive()},{rootMargin:'100px'}).observe(tr);

/* ask: tap a question, get our written answer */
const th=$('.m-th');
const say=(html,c)=>{const e=document.createElement('p');if(c)e.className=c;e.innerHTML=html;th.append(e);th.scrollTop=th.scrollHeight};
$$('.m-ch button').forEach(b=>b.addEventListener('click',()=>{b.disabled=true;say(b.textContent,'u');const d=document.createElement('div');d.className='m-dot';d.innerHTML='<i></i><i></i><i></i>';d.setAttribute('aria-hidden','true');th.append(d);th.scrollTop=th.scrollHeight;setTimeout(()=>{d.remove();say(b.dataset.a)},still?0:750)}));

/* door sign turns to OPEN */
const fl=$('.m-flip');still?fl.classList.add('go'):seen(fl,()=>setTimeout(()=>fl.classList.add('go'),700),.8);
})();
