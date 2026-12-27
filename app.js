{
'use strict';
const $=i=>document.getElementById(i),E=$('e'),c=$('c'),g=c.getContext('2d'),P=Math.PI,NOMBRE=$('m').textContent,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,
cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),R=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const G=document.createElement('canvas');G.width=G.height=64;{const q=G.getContext('2d'),r=q.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fffbe0');r.addColorStop(.14,'#ffe58c');r.addColorStop(.4,'rgba(255,184,60,.28)');r.addColorStop(1,'rgba(255,160,30,0)');q.fillStyle=r;q.fillRect(0,0,64,64)}
const F=Array.from({length:26},()=>[rnd(),rnd(),rnd(),rnd()]);
let CW=1,CH=1,CX=0,CY=0,NY=0,CS=1,trz=-1;
const T2=$('t2'),LM=T2.getTotalLength(),TR=['t0','t1','t2','t3'].map($),FL=[...document.querySelectorAll('#cu .fl')];TR.forEach(q=>{q.style.strokeDasharray=LM+' '+LM;q.style.strokeDashoffset=LM});
const HO=[];
let libre=false,W,H,T0=null;
function size(){const d=Math.min(2,devicePixelRatio||1);W=E.clientWidth;H=E.clientHeight;c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
 const q=document.createElement('canvas').getContext('2d');q.font='100px "Great Vibes",cursive';$('m').style.fontSize=Math.min(W*.21,W*84/q.measureText(NOMBRE).width)+'px';const u=$('cu');CW=u.offsetWidth;CH=u.offsetHeight;CX=W/2;CY=u.offsetTop+CH/2;NY=$('m').offsetTop+$('m').offsetHeight*.5}
const dot=(x,y,r,a)=>{if(a<=.01)return;g.globalAlpha=cl(a);g.drawImage(G,x-r,y-r,2*r,2*r)};
/* Entrada: la cámara avanza entre capas de follaje siguiendo una luciérnaga. t<0 = esperando el toque.
   [capa, escala quieta, escala al llegar, empieza, termina, ¿se queda?] */
const CAPAS=[['h1',1.01,1.12,.3,5,1],['h2',1.03,2.6,.1,3.9],['hi',1.04,2.7,0,3],['hd',1.04,2.7,0,3],['h3',1.22,3,0,2.2]];
const vuelo=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*x*(x*(6*x-15)+10)};
function draw(t,now){
 const a=Math.max(0,t),vaiv=1-.6*R(a,4,6),luz=R(a,.2,3.6),sx=Math.sin(now*.55)*vaiv,sy=Math.sin(now*.8)*vaiv;
 $('f').style.transform=`translate(${sx*.4}%,${sy*.25}%) scale(${mix(1,1.16,vuelo(a,0,5.6))})`;$('n').style.opacity=1-luz*.9;
 CAPAS.forEach(([id,s0,s1,i,f,q],n)=>{const k=vuelo(a,i,f),s=$(id).style;s.transform=`translate(${sx*(.3+n*.45)}%,${sy*(.2+n*.3)}%) scale(${mix(s0,s1,k)})`;s.opacity=q?1:1-R(k,.45,.95);s.visibility=!q&&k>=1?'hidden':''});
 const e=vuelo(a,1.2,5),tr=R(a,2.7,5.1),CU=$('cu');CS=mix(.62,1,e);CU.style.transform=`translateY(${(1-e)*9}%) scale(${CS})`;CU.style.visibility=a>2.6?'':'hidden';
 if(tr!==trz){trz=tr;for(const q of TR)q.style.strokeDashoffset=LM*(1-tr);HO.forEach(q=>{const k=R(tr*1.12,q.k,q.k+.1);q.n.setAttribute('transform',`translate(${q.x} ${q.y}) rotate(${q.r}) scale(${k*q.s})`)})}
 const pf=R(a,4.5,6.1);$('fo').setAttribute('opacity',R(a,4.6,5.5));$('ve').setAttribute('opacity',R(a,4.2,4.9)*.55*(1-R(a,4.9,6)));const z=mix(1.16,1.02,pf);$('fi').setAttribute('transform',`translate(${150-150*z+sx*1.6} ${160-160*z+sy}) scale(${z})`);
 $('t0').style.opacity=.26*(1-.8*R(a,5.2,6.6));$('t1').style.opacity=.6*(1-R(a,5.2,6.6));$('t3').style.opacity=R(a,5,5.8);
 FL.forEach((q,i)=>{const x=cl((a-4.7-i*.16)/.9),k=x<=0?0:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2);q.style.opacity=cl(x*3);q.style.transform=`scale(${k}) rotate(${(i<2?[200,150][i]:[-7,8,2][i-2])+(1-x)*-40+sx*1.2}deg)`});
 $('hal').style.opacity=R(a,3,4.6)*(.62+.1*Math.sin(now*1.6));$('hal').style.transform=`scale(${mix(.5,.95,e)})`;
 const te=1-R(a,0,.5);$('s').style.opacity=te;$('s2').style.opacity=te;
 $('v').style.opacity=R(a,4.4,5.8);$('x').style.opacity=R(a,5.7,6.4);const es=R(a,6,7.6),w=100-100*es+'% 0';$('m').style.webkitMaskPosition=w;$('m').style.maskPosition=w;$('d').style.opacity=R(a,7.3,8.1);$('baja').style.opacity=R(a,7.8,8.4);
 if(a>7&&!libre)soltar();$('b').style.display=t<0?'':'none';
 g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
 // luciérnagas: al avanzar se abren hacia los lados, como si las pasaras
 const v=vuelo(a,0,5);F.forEach((p,i)=>{const z=((p[2]+v*1.6)%1),k=a>0&&a<5.2?mix(1,.55+z*1.5,R(a,0,.6)*(1-R(a,4.4,5.2))):1,x=W/2+((p[0]-.5)+.05*Math.sin(now*.5*(1+p[2])+i))*W*k*1.1,y=H*.5+((p[1]-.5)+.04*Math.cos(now*.6*(1+p[3])+i*2))*H*k;dot(x,y,W*(.018+.022*p[2])*k,.35+.65*Math.max(0,Math.sin(now*(1+p[3])+i*3)))});
 // la guía: espera al centro, se adelanta, dibuja el marco, escribe el nombre y se queda rondando
 const M=(q)=>{const p=T2.getPointAtLength(LM*q);return[CX+(p.x-150)/300*CW*CS,CY+((p.y-200)/400+(1-e)*.09)*CH*CS]};
 const pos=(t,n)=>{const q=Math.max(0,t),k=vuelo(q,0,2.6),A=[W*(.5+.035*Math.sin(n*1.7)*(1-k)+.17*Math.sin(q*2.6)*Math.sin(k*P)),H*(mix(.545,.5,k)+.012*Math.cos(n*2.3)*(1-k)-.05*Math.sin(k*P)),mix(1,.36,k)];if(q<2.3)return A;
  const B=M(R(q,2.7,5.1)),k1=R(q,2.3,2.8),s=R(q,6,7.6),C=[W*(.12+.78*s),NY+Math.sin(s*30)*W*.045,.42],k2=R(q,5.3,6),an=n*.55,D=[W*(.5+.43*Math.cos(an)),H*(.33+.3*Math.sin(an*1.3)),.36],k3=R(q,7.7,9.4);
  return[0,1,2].map(i=>mix(mix(mix(A[i],i<2?B[i]:.42,k1),C[i],k2),D[i],k3))};
 for(let i=16;i>=0;i--){const u=i*.035,p=pos(a-u,now-u);dot(p[0],p[1],W*(i?.055:.16)*p[2]*(i?1-i/18:1+.12*Math.sin(now*3)),i?.5*(1-i/17):1)}
 if(t<0){const p=pos(0,now);dot(p[0],p[1],W*.4,.28+.12*Math.sin(now*2.4))}
 // chispas que caen del marco mientras se dibuja y del nombre mientras se escribe
 if(a>2.7&&a<9.6)for(let i=0;i<90;i++){const u=i/90,m=i%3>0,t0=m?2.75+u*2.3:6+u*1.6,d=a-t0;if(d<0||d>1.9)continue;const p=m?M(R(t0,2.7,5.1)):[W*(.12+.78*R(t0,6,7.6)),NY],r1=F[i%26],h=(i*.618)%1;dot(p[0]+(h-.5)*W*.16*d,p[1]+(r1[1]-.4)*W*.08*d+W*.055*d*d,W*(.012+.022*r1[2]),(1-d/1.9)*(.55+.45*Math.sin(now*14+i)))}
 g.globalCompositeOperation='source-over';g.globalAlpha=1}
const raiz=document.documentElement,son=$('son');
function soltar(){libre=true;raiz.classList.remove('cerrado')}
/* luciérnagas al deslizar: nacen con el movimiento, salen de cada elemento que aparece,
   y la luciérnaga guía acompaña al invitado por toda la página */
const lu=$('lu'),gl=lu.getContext('2d');let ch=[],sy0=0,vel=0,gx=0,gy=0,cola=[],meta=null,titulos=[];
const punto=(x,y,r,a)=>{if(a>.01){gl.globalAlpha=cl(a);gl.drawImage(G,x-r,y-r,2*r,2*r)}};
const chispa=(x,y,vx,vy,v,r)=>{if(ch.length<130)ch.push({x,y,vx,vy,v,t:0,r,f:rnd()*7})};
function enjambre(el){if(calm)return;const b=el.getBoundingClientRect(),o=lu.getBoundingClientRect(),n=el.tagName==='H2'?16:24;for(let i=0;i<n;i++){const k=rnd()*2*(b.width+b.height),h=k<b.width?[k,0]:k<b.width+b.height?[b.width,k-b.width]:k<2*b.width+b.height?[k-b.width-b.height,b.height]:[0,k-2*b.width-b.height];chispa(b.left-o.left+h[0],b.top+h[1],(rnd()-.5)*46,-12-rnd()*46,1.3+rnd()*1.7,.6+rnd()*.8)}}
function sueltas(n,dt){const w=lu.clientWidth,h=lu.clientHeight;if(lu.width!==w||lu.height!==h){lu.width=w;lu.height=h}gl.clearRect(0,0,w,h);gl.globalCompositeOperation='lighter';
 const y0=scrollY,d=y0-sy0;sy0=y0;vel+=(d-vel)*.18;const s=y0*.12,ent=cl((y0-H*.35)/(H*.4));
 F.slice(0,20).forEach((p,i)=>{const x=(p[0]+.06*Math.sin(n*.5*(1+p[2])+i))*w,y=(((p[1]+.04*Math.cos(n*.6*(1+p[3])+i*2))*h-s*(1+p[2]))%h+h)%h;punto(x,y,w*(.018+.024*p[2]),ent*(.25+.6*Math.max(0,Math.sin(n*(1+p[3])+i*3))+Math.min(.4,Math.abs(vel)*.02)))});
 // el movimiento despierta luciérnagas nuevas
 let q=Math.min(4,Math.abs(d)*.055);while(rnd()<q){q--;chispa(rnd()*w,d>0?h*(.55+.45*rnd()):h*.45*rnd(),(rnd()-.5)*36,-d*1.1-10-rnd()*22,1.1+rnd()*1.5,.45+rnd()*.9)}
 ch=ch.filter(p=>{p.t+=dt;if(p.t>p.v)return false;p.x+=(p.vx+22*Math.sin(n*3+p.f))*dt;p.y+=p.vy*dt-d*.45;p.vx*=.985;p.vy*=.975;const k=p.t/p.v;punto(p.x,p.y,w*.03*p.r,Math.min(1,k*6)*(1-k)*(.7+.3*Math.sin(n*13+p.f)));return true});
 // la guía se posa junto al título más cercano
 let best=1e9;meta=null;for(const t of titulos){const b=t.getBoundingClientRect(),c=Math.abs(b.top+b.height/2-h*.42);if(b.width&&c<best){best=c;meta=b}}
 const o=lu.getBoundingClientRect().left,lado=Math.sin(y0/420)>0?1:-1;let tx=w*(.5+lado*.44),ty=h*(.5+.16*Math.sin(n*.7));if(meta&&best<h*.36){tx=meta.left-o+meta.width*(.5+.47*Math.cos(n*.9));ty=meta.top+meta.height*(.5+.55*Math.sin(n*.9))}
 const f=1-Math.pow(.035,dt);gx+=(tx-gx)*f;gy+=(ty-gy)*f;cola.unshift([gx,gy]);cola.length=Math.min(cola.length,18);
 for(let i=cola.length-1;i>=0;i--)punto(cola[i][0],cola[i][1],w*(i?.045*(1-i/20):.085),ent*(i?.45*(1-i/18):1))
 $('bosque').style.transform=`translateY(${-9*cl(y0/(document.documentElement.scrollHeight-h))}%)`}
let ant=0;
function loop(ms){if(window.__alto)return;const n=ms/1000,dt=Math.min(.05,n-ant);ant=n;
 if(scrollY<H)draw(T0===null?-1:calm?10:n-T0,calm?1:n);
 if(scrollY>H*.3&&!calm)sueltas(n,dt);else if(lu.width)gl.clearRect(0,0,lu.width,lu.height);
 requestAnimationFrame(loop)}
window.__ver=(t,n)=>{window.__alto=1;draw(t,n)};
/* música y apertura */
function tocar(){son.play().catch(()=>{})}
son.onplay=()=>$('mus').classList.remove('no');son.onpause=()=>$('mus').classList.add('no');
$('b').onclick=()=>{T0=performance.now()/1000;$('mus').style.display='grid';son.volume=.8;tocar()};
$('mus').onclick=()=>son.paused?tocar():son.pause();
let volver=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){volver=!son.paused;son.pause()}else if(volver)tocar()});
$('otra').onclick=()=>{raiz.classList.add('cerrado');libre=false;scrollTo(0,0);T0=null};
addEventListener('resize',()=>{if(E.clientWidth!==W||Math.abs(E.clientHeight-H)>1)size()});
/* aparecer al bajar */
const io=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ya');enjambre(x.target);io.unobserve(x.target)}}),{threshold:.12});document.querySelectorAll('.rv,#cuenta,#ruta').forEach(x=>io.observe(x));titulos=[...document.querySelectorAll('section h2')];
/* fotos apiladas */
const mazo=$('mazo'),fs=[...mazo.children];let or=fs.map((_,i)=>i),x0=null,dx=0;
function acomoda(){or.forEach((k,i)=>{const s=fs[k].style;s.zIndex=9-i;s.transition='';s.transform=`rotate(${[0,3.2,-3.4,5][i]||0}deg) translateY(${i*1.2}%) scale(${1-i*.02})`;fs[k].setAttribute('aria-hidden',i>0)})}
let ocup=false;function pasa(d){if(ocup)return;ocup=true;const f=fs[or[0]];f.style.transition='';f.style.transform=`translate(${d*125}%,-4%) rotate(${d*16}deg)`;setTimeout(()=>{or.push(or.shift());acomoda();ocup=false},300)}
function regresa(){if(ocup)return;or.unshift(or.pop());acomoda()}
mazo.onpointerdown=e=>{if(ocup)return;x0=e.clientX;dx=0;mazo.setPointerCapture(e.pointerId)};
mazo.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;const s=fs[or[0]].style;s.transition='none';s.transform=`translateX(${dx}px) rotate(${dx*.05}deg)`};
mazo.onpointerup=mazo.onpointercancel=e=>{if(x0===null)return;x0=null;if(e.type==='pointerup'&&Math.abs(dx)>50)pasa(Math.sign(dx));else acomoda()};
$('sig').onclick=()=>pasa(-1);$('ant').onclick=regresa;acomoda();
/* fecha: se cambia solo en <body data-iv-fecha> */
const F0=new Date(document.body.dataset.ivFecha);
function cuenta(){let s=Math.max(0,Math.floor((F0-Date.now())/1000));$('cd').textContent=Math.floor(s/86400);$('ch').textContent=Math.floor(s/3600)%24;$('cm').textContent=Math.floor(s/60)%60;$('cs').textContent=s%60}cuenta();setInterval(cuenta,1000);
{const z=d=>d.toISOString().replace(/[-:]|\.\d+/g,''),fi=new Date(+F0+5*36e5),ti='XV años de '+NOMBRE;
 $('cal').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(ti)+'&dates='+z(F0)+'/'+z(fi)+'&location='+encodeURIComponent('Villa Los Lirios, Santo Domingo')}
/* la luciérnaga recorre el mapa al bajar */
const r0=$('r0'),r1=$('r1'),LG=r0.getTotalLength();r1.setAttribute('d',r0.getAttribute('d'));r1.style.strokeDasharray=LG+' '+LG;
function ruta(){const b=$('ruta').getBoundingClientRect(),h=innerHeight,k=calm?1:cl((h*.62-b.top)/(b.height*.85)),q=r0.getPointAtLength(LG*k);r1.style.strokeDashoffset=LG*(1-k);r1.style.opacity=k?1:0;$('lz').setAttribute('transform',`translate(${q.x} ${q.y})`)}
addEventListener('scroll',ruta,{passive:true});ruta();
/* regalos */
$('vercta').onclick=()=>{const o=$('cta').classList.toggle('ab');$('vercta').setAttribute('aria-expanded',o);$('vercta').textContent=o?'Ocultar datos':'Ver datos de cuenta'};
$('copia').onclick=()=>{const b=$('copia'),ok=t=>{b.textContent=t;setTimeout(()=>b.textContent='Copiar número',2000)};try{navigator.clipboard.writeText($('ncta').textContent).then(()=>ok('Número copiado'),()=>ok('No se pudo copiar'))}catch(e){ok('No se pudo copiar')}};
/* el beso: corazones, salto, y la carta abre la confirmación */
let besado=false;
$('charca').onclick=()=>{const s=$('charca');for(let i=0;i<9;i++){const d=document.createElement('div');d.className='co';d.style.cssText=`--x:${(rnd()-.5)*78}cqw;--y:${-14-rnd()*44}cqw;--r:${(rnd()-.5)*70}deg;animation-delay:${i*.05}s`;d.innerHTML='<svg viewBox="0 0 32 29"><path d="M16 29C2 19-2 9 4 3C9-2 15 2 16 7C17 2 23-2 28 3C34 9 30 19 16 29Z" fill="'+['#f07a6a','#ffd772','#e55a55'][i%3]+'"/></svg>';s.append(d);setTimeout(()=>d.remove(),2300)}
 enjambre($('sapo'));if(besado)return;besado=true;s.classList.add('beso');$('pide').textContent='¡Gracias por el beso!';$('pide2').textContent='Aquí está tu carta.';
 setTimeout(()=>{$('confirma').classList.add('luzca');enjambre($('iv-confirmar'));const b=document.querySelector('#iv-confirmar [data-x=abrir]');if(b)b.click();else $('iv-confirmar').scrollIntoView({block:'center',behavior:'smooth'})},1700)};
if('scrollRestoration' in history)history.scrollRestoration='manual';scrollTo(0,0);
Promise.all([document.fonts.load('40px "Great Vibes"',NOMBRE).catch(()=>0),...[...document.querySelectorAll('#e img')].map(i=>i.decode().catch(()=>0))]).then(()=>{size();window.__listo=1;requestAnimationFrame(loop)});
}