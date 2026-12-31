/* DM Labz — 3D digital waves. One WebGL context draws every <canvas class="wv" data-w="0-5">.
   0 website mesh · 1 local SEO ripples · 2 ads climbing peaks · 3 hosting data lanes · 4 app dots · 5 advice calm lines */
(()=>{
const T=[...document.querySelectorAll('canvas.wv')];if(!T.length)return;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G=document.createElement('canvas'),gl=G.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
if(!gl){T.forEach(t=>t.remove());return}
const COL=[['#ff5a36','#b9a6ff'],['#3de0c4','#5f8bff'],['#ff4f9a','#ff9a4a'],['#4d9bff','#3de0c4'],['#9b82ff','#ff7ac0'],['#ffb340','#ff5a36']]
  .map(p=>p.map(h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255)));
const NX=150,NZ=64;
const VS=`attribute vec2 g;uniform float t,w,asp,px,big,mx;varying float a,h;varying vec2 q;
void main(){
 float x=(g.x-.5)*9.,z=g.y*7.,y=0.,k=0.;
 if(w<.5){y=.42*sin(x*.9+t*.8)*cos(z*.8-t*.5)+.22*sin(x*1.9-z*1.1+t);}
 else if(w<1.5){float r=length(vec2(x-1.2,z-2.6));y=.5*sin(r*3.2-t*2.)*exp(-r*.34);k=smoothstep(.35,0.,abs(fract(r*.16-t*.1)-.5)*3.)*exp(-r*.2);}
 else if(w<2.5){float s=smoothstep(0.,1.,g.x);y=(.15+s*1.15)*pow(abs(sin(x*1.35+sin(z*.7+t*.25)*.6)),2.4)*(.65+.35*sin(z*1.3-t*.9))-.12;}
 else if(w<3.5){y=.26*sin(x*1.4+z*.45-t*.4)+.1*sin(z*2.-t);float n=fract(sin(floor(g.x*149.+.5)*91.7)*437.5);k=smoothstep(.93,1.,fract(g.y*1.-t*(.08+n*.16)+n))*1.5;}
 else if(w<4.5){y=.38*sin((x+z)*1.25-t*1.1)+.26*sin((x-z)*.8+t*.7);}
 else{y=.34*sin(x*.6+t*.45+z*.28)+.16*sin(x*1.15-t*.3+z*.8);}
 y+=.22*exp(-pow((x/9.-mx)*4.,2.))*exp(-pow((z-2.)*.7,2.))*step(-2.,mx);
 float d=z+1.35;
 gl_Position=vec4(x*1.55/clamp(asp,1.1,2.5)*1.25,(y-1.02)*1.5+d*.36,0.,d);
 gl_PointSize=clamp(px*big/d,1.,9.);
 float f=smoothstep(7.,1.6,z)*smoothstep(0.,.5,z+.25);
 h=clamp(y*1.05+.45,0.,1.);a=f*(.2+.8*h)+k*f;q=g;}`;
const FS=`precision mediump float;varying float a,h;varying vec2 q;uniform vec3 c0,c1;uniform float o,pt;
void main(){float m=1.;if(pt>.5){vec2 p=gl_PointCoord-.5;m=smoothstep(.5,.1,length(p));}
 vec3 c=mix(c1,c0,h);c+=max(a-1.,0.)*.6;float A=clamp(a*o*m,0.,1.);gl_FragColor=vec4(c*A,A);}`;
const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);
if(!gl.getProgramParameter(P,gl.LINK_STATUS)){T.forEach(t=>t.remove());return}
gl.useProgram(P);const U={};['t','w','asp','px','big','mx','c0','c1','o','pt'].forEach(n=>U[n]=gl.getUniformLocation(P,n));
const v=new Float32Array(NX*NZ*2),rows=[],lanes=[],sparse=[];
for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++){const i=z*NX+x;v[i*2]=x/(NX-1);v[i*2+1]=z/(NZ-1);
 if(x<NX-1){rows.push(i,i+1);if(z%3===0)sparse.push(i,i+1)}if(z<NZ-1&&x%2===0)lanes.push(i,i+NX)}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);
const at=gl.getAttribLocation(P,'g');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
const ib=a=>{const b=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(a),gl.STATIC_DRAW);return [b,a.length]};
const R=ib(rows),L=ib(lanes),S=ib(sparse);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(0,0,0,0);gl.enable(gl.SCISSOR_TEST);
const seg=(b,o)=>{gl.uniform1f(U.pt,0);gl.uniform1f(U.o,o);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b[0]);gl.drawElements(gl.LINES,b[1],gl.UNSIGNED_SHORT,0)};
const dots=(o,b)=>{gl.uniform1f(U.pt,1);gl.uniform1f(U.o,o);gl.uniform1f(U.big,b);gl.drawArrays(gl.POINTS,0,NX*NZ)};
const M=[()=>{seg(R,.2);seg(L,.26);dots(.55,3.2)},()=>{seg(S,.4);dots(.8,4)},()=>{seg(R,.5);dots(.3,2.6)},()=>{seg(L,.6);dots(.4,2.6)},()=>dots(1.5,9),()=>{seg(S,1.25);dots(.45,3)}];

const it=T.map(c=>({c,x:c.getContext('2d'),w:+c.dataset.w,on:false,mx:-9,tx:-9,big:!c.closest('a')}));
const size=()=>{const r=Math.min(devicePixelRatio||1,1.5);let W=1,H=1;it.forEach(o=>{o.W=Math.max(1,Math.round(o.c.offsetWidth*r));o.H=Math.max(1,Math.round(o.c.offsetHeight*r));o.c.width=o.W;o.c.height=o.H;W=Math.max(W,o.W);H=Math.max(H,o.H)});G.width=W;G.height=H;it.r=r};
function paint(o,t){
 const {W,H}=o;gl.viewport(0,0,W,H);gl.scissor(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT);
 o.mx+=(o.tx-o.mx)*(o.mx<-2||o.tx<-2?1:.08);
 gl.uniform1f(U.t,t);gl.uniform1f(U.w,o.w);gl.uniform1f(U.asp,W/H);gl.uniform1f(U.px,it.r);gl.uniform1f(U.mx,o.mx);
 gl.uniform3fv(U.c0,COL[o.w][0]);gl.uniform3fv(U.c1,COL[o.w][1]);M[o.w]();
 o.x.clearRect(0,0,W,H);o.x.drawImage(G,0,G.height-H,W,H,0,0,W,H)}
let run=false,n=0;
function loop(ms){const vis=it.filter(o=>o.on);if(!vis.length||document.hidden){run=false;return}n++;vis.forEach((o,i)=>{if(o.big||(n+i)%2===0)paint(o,ms/1000)});requestAnimationFrame(loop)}
const kick=()=>{if(still){it.forEach(o=>o.on&&paint(o,3));return}if(!run){run=true;requestAnimationFrame(loop)}};
size();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{size();kick()},120)});
const io=new IntersectionObserver(es=>{es.forEach(e=>{it.find(o=>o.c===e.target).on=e.isIntersecting});kick()},{rootMargin:'80px'});
it.forEach(o=>{io.observe(o.c);const h=o.c.parentElement;h.addEventListener('pointermove',e=>{const r=o.c.getBoundingClientRect();o.tx=(e.clientX-r.left)/r.width-.5});h.addEventListener('pointerleave',()=>o.tx=-9)});
document.addEventListener('visibilitychange',kick);
})();
