/* DM Labz — highway light rays on the home hero photo.
   Road edges are traced on the photo as fractions of its width/height, so rays stay on the road at any size. */
(()=>{
const img=document.querySelector('.hero .hbg'),box=document.querySelector('.hstick');if(!img||!box)return;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,mob=innerWidth<700;
const cv=document.createElement('canvas');cv.className='rays';cv.setAttribute('aria-hidden','true');img.after(cv);const c=cv.getContext('2d');
const n=p=>p.map(([x,y])=>[x/1047,y/698]);
const A=n([[-60,641],[0,620],[95,588],[190,555],[285,522],[380,490],[420,479],[441,470],[446,462],[437,451],[418,441],[402,430],[395,418]]),   // far edge: white headlights
      B=n([[-60,661],[0,640],[94,606],[188,572],[284,540],[380,508],[430,494],[460,478],[469,464],[458,448],[434,434],[414,424],[402,416]]); // near edge: amber and red tail lights
const cr=(P,t)=>{const m=P.length-1,f=Math.min(m-1e-6,Math.max(0,t*m)),i=f|0,u=f-i,g=k=>P[Math.min(m,Math.max(0,k))],a=g(i-1),b=g(i),d=g(i+1),e=g(i+2);
  return [0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*u+(2*a[k]-5*b[k]+4*d[k]-e[k])*u*u+(3*b[k]-a[k]-3*d[k]+e[k])*u*u*u))};
const N=260,TA=[],TB=[];
/* resample by perspective distance: far road is squeezed, so rays slow down as they recede */
{const M=1500,p=[];let L=0,q=null;for(let i=0;i<=M;i++){const a=cr(A,i/M),b=cr(B,i/M),x=(a[0]+b[0])/2*1.5,y=(a[1]+b[1])/2;if(q)L+=Math.hypot(x-q[0],y-q[1])/(1.15-.85*Math.min(1,Math.max(0,x/.63)));q=[x,y];p.push([L,a,b])}
 let k=0;for(let i=0;i<=N;i++){const w=L*i/N;while(k<M&&p[k][0]<w)k++;TA.push(p[k][1]);TB.push(p[k][2])}}
const R=Math.random,COL={w:['255,246,232','190,205,255'],o:['255,196,110','255,122,40'],r:['255,150,110','255,58,36']};
const rays=Array.from({length:mob?28:48},(_,i)=>{const near=i%5>1,u=near?.42+.56*((i*.618)%1):.02+.3*((i*.618)%1);return {u,k:near?(R()<.45?'r':'o'):'w',d:near?1:-1,p:R(),v:.09+R()*.13,l:.14+R()*.3,b:.55+R()*.45,s:.7+R()*.8}});
let W,H,S,ox,oy;
function fit(){const r=Math.min(devicePixelRatio||1,1.5);W=box.clientWidth;H=box.clientHeight;cv.width=W*r;cv.height=H*r;c.setTransform(r,0,0,r,0,0);c.lineCap='butt';
 const ar=img.naturalWidth/img.naturalHeight||1.5,h=Math.max(H,W/ar),w=h*ar,[px,py]=getComputedStyle(img).objectPosition.split(' ').map(v=>parseFloat(v)/100);S=[w,h];ox=(W-w)*px;oy=(H-h)*py}
const at=(i,u)=>{i=Math.max(0,Math.min(N,i));const k=i|0,f=i-k,a=TA[k],b=TB[k],a2=TA[Math.min(N,k+1)],b2=TB[Math.min(N,k+1)];
 const x=(a[0]+(b[0]-a[0])*u)*(1-f)+(a2[0]+(b2[0]-a2[0])*u)*f,y=(a[1]+(b[1]-a[1])*u)*(1-f)+(a2[1]+(b2[1]-a2[1])*u)*f;return [ox+x*S[0],oy+y*S[1]]};
const wide=i=>S[1]*(.0034-.0022*Math.min(1,i/N));
function band(u,col,al,wd){c.beginPath();for(let i=0;i<=N;i+=4){const q=at(i,u);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.strokeStyle=`rgba(${col},${al})`;c.lineWidth=S[1]*wd;c.stroke()}
function draw(t){
 c.clearRect(0,0,W,H);c.globalCompositeOperation='lighter';
 const b=.85+.15*Math.sin(t*1.7);
 band(.6,'255,110,40',.035*b,.05);band(.55,'255,130,50',.06*b,.026);band(.15,'255,236,210',.22*b,.0016);band(.7,'255,150,60',.2*b,.0022);
 for(const r of rays){
  const head=r.p*(1+r.l),G=18,[c0,c1]=COL[r.k];
  for(let g=0;g<G;g++){
   let a=head-r.l*g/G,z=head-r.l*(g+1)/G;if(a<0||z>1)continue;a=Math.min(1,a);z=Math.max(0,z);
   const i=(r.d>0?a:1-a)*N,j=(r.d>0?z:1-z)*N,f=1-g/G,al=f*f*r.b,p=at(i,r.u),m=at((i+j)/2,r.u),q=at(j,r.u),lw=wide(i)*r.s;
   c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(m[0],m[1]);c.lineTo(q[0],q[1]);
   c.strokeStyle=`rgba(${c1},${al*.13})`;c.lineWidth=lw*4;c.stroke();
   c.strokeStyle=`rgba(${f>.55?c0:c1},${al*.8})`;c.lineWidth=Math.max(.6,lw*(.35+.65*f));c.stroke()}
  if(head<1){const i=(r.d>0?head:1-head)*N,p=at(i,r.u),k=wide(i)*r.s*3.4,g=c.createRadialGradient(p[0],p[1],0,p[0],p[1],k);g.addColorStop(0,`rgba(255,250,240,${.75*r.b})`);g.addColorStop(.25,`rgba(${c0},${.28*r.b})`);g.addColorStop(1,`rgba(${c1},0)`);c.fillStyle=g;c.fillRect(p[0]-k,p[1]-k,k*2,k*2)}
 }}
let last=0,vis=false,run=false;
function loop(ms){if(!vis||document.hidden){run=false;return}const dt=Math.min(.05,(ms-last)/1000||0);last=ms;for(const r of rays){r.p+=r.v*dt;if(r.p>1){r.p=0;r.v=.09+R()*.13}}draw(ms/1000);requestAnimationFrame(loop)}
const kick=()=>{if(still)draw(0);else if(!run&&vis){run=true;last=performance.now();requestAnimationFrame(loop)}};
function start(){if(!img.naturalWidth)return;fit();new ResizeObserver(()=>{fit();if(still)draw(0)}).observe(box);new IntersectionObserver(e=>{vis=e[0].isIntersecting;kick()}).observe(box);document.addEventListener('visibilitychange',kick)}
img.complete?start():img.addEventListener('load',start,{once:true});
})();
