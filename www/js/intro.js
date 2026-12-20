/* ===== ASHES OF THE LAST LIFE: новое меню и вступительная кат-сцена =====
   Работает как отдельный слой поверх игры. Код игры не изменяется:
   NEW GAME  -> кат-сцена -> newGame()   (существующая функция)
   CONTINUE  -> loadGame()               (существующая функция, сохранение 'lk1')       */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const root=$('ash-root'),cv=$('ash-cv'),g=cv.getContext('2d'),txt=$('ash-txt'),fin=$('ash-final'),panel=$('ash-panel'),
      bNew=$('ash-new'),bCont=$('ash-cont'),bSet=$('ash-set'),bAbout=$('ash-about'),bSkip=$('ash-skip'),hint=$('ash-hint');
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,
      sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},
      hh=n=>{n=Math.imul(n^n>>>15,2246822519);n^=n>>>13;n=Math.imul(n,3266489917);n^=n>>>16;return(n>>>0)/4294967296},
      rng=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},
      rgb=a=>'rgb('+a[0]+','+a[1]+','+a[2]+')',rgba=(a,al)=>'rgba('+a[0]+','+a[1]+','+a[2]+','+al+')';
/* --- мосты к существующей игре (только чтение/вызов её функций) --- */
const HS=()=>{try{return typeof hasSave==='function'&&!!hasSave()}catch(e){return false}};
const GMUTE=()=>{try{return typeof mute!=='undefined'&&!!mute}catch(e){return false}};
const GSTATE=()=>{try{return S}catch(e){return null}};
const cfg=Object.assign({vol:.6,low:false},(()=>{try{return JSON.parse(localStorage.getItem('ashes_cfg')||'{}')}catch(e){return{}}})());
const saveCfg=()=>{try{localStorage.setItem('ashes_cfg',JSON.stringify(cfg))}catch(e){}};
const F={mode:'menu',guard:0,starting:false,raf:0,last:0,t:0,cutT:0,ep:-1,skipping:false,confirm:0,panelOpen:false,audioDone:false};

/* ============================ СЦЕНА / РЕНДЕР ============================ */
let vw=1280,vh=720,S0=1,hz=430,XL=-170,XR=1450,cx=640,DPR=1,DT=.016,mx=0,mxs=0;
function resize(){const w=innerWidth||1,h=innerHeight||1;DPR=cfg.low?1:Math.min(window.devicePixelRatio||1,1.5);cv.width=Math.max(1,Math.round(w*DPR));cv.height=Math.max(1,Math.round(h*DPR));
 S0=Math.min(h/720,w/560);vw=w/S0;vh=h/S0;cx=vw/2;XL=-170;XR=vw+170;hz=vh*(vw/vh<.8?.45:.6)}
addEventListener('resize',resize);resize();
addEventListener('pointermove',e=>{if(F.mode==='menu')mx=(e.clientX/innerWidth-.5)*2},{passive:true});

function sky(stops){const gr=g.createLinearGradient(0,0,0,hz);stops.forEach(s=>gr.addColorStop(s[0],s[1]));g.fillStyle=gr;g.fillRect(XL-20,-20,XR-XL+40,vh+40)}
function glow(x,y,r,c,a){if(a<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgba(c,1));gr.addColorStop(1,rgba(c,0));g.globalAlpha=a;g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.globalAlpha=1}
function ridge(base,amp,col,seed,px,fq){fq=fq||.004;g.fillStyle=col;g.beginPath();g.moveTo(XL,vh+20);for(let x=XL;x<=XR;x+=10){const u=(x+px)*fq+seed*11;g.lineTo(x,base-amp*(.5*Math.sin(u)+.3*Math.sin(u*2.3+seed)+.2*Math.sin(u*5.1+seed*3)+.5))}g.lineTo(XR,vh+20);g.closePath();g.fill()}
function ridgeY(x,base,amp,seed,px,fq){fq=fq||.004;const u=(x+px)*fq+seed*11;return base-amp*(.5*Math.sin(u)+.3*Math.sin(u*2.3+seed)+.2*Math.sin(u*5.1+seed*3)+.5)}
function pines(base,hgt,col,seed,px,dens,amp,rs,rseed){g.fillStyle=col;g.beginPath();const i0=Math.floor((px+XL)/dens)-2,i1=Math.ceil((px+XR)/dens)+2;
 for(let i=i0;i<=i1;i++){const k=hh(i*131+seed),x=i*dens+k*dens*.7-px,h=hgt*(.65+hh(i*17+seed)*.7),w=h*.36,y=(amp?ridgeY(x,base,amp,rseed||seed,px*(rs||1),.006):base)+4;
  for(let t=0;t<4;t++){const ty=y-h*(t/4)*.82,tw=w*(1-t*.17),th=h*.36;g.moveTo(x-tw/2,ty);g.lineTo(x,ty-th);g.lineTo(x+tw/2,ty)}g.rect(x-w*.04,y-8,w*.08,10)}
 g.fill();if(amp){g.beginPath();g.moveTo(XL,vh+20);for(let x=XL;x<=XR;x+=12)g.lineTo(x,ridgeY(x,base,amp,rseed||seed,px*(rs||1),.006)+8);g.lineTo(XR,vh+20);g.closePath();g.fill()}else g.fillRect(XL,base+2,XR-XL,vh)}
const FS={};function fogSpr(c){if(FS[c])return FS[c];const s=document.createElement('canvas');s.width=256;s.height=128;const x=s.getContext('2d');x.scale(1,.5);const gr=x.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,'rgba('+c+',1)');gr.addColorStop(.5,'rgba('+c+',.45)');gr.addColorStop(1,'rgba('+c+',0)');x.fillStyle=gr;x.fillRect(0,0,256,256);return FS[c]=s}
function fog(y,h,a,c,sp,t,seed,n){if(a<=0)return;n=(n||7)*(cfg.low?.6:1)|0;const w=vw/n*2.4,span=vw+w*3,s=fogSpr(c);g.globalAlpha=a;for(let i=0;i<n;i++){const bx=((hh(i+seed*17)*span+t*sp)%span+span)%span-w*1.2,by=y+Math.sin(t*.2+i*2+seed)*h*.1;g.drawImage(s,bx-w,by-h/2,w*2,h)}g.globalAlpha=1}
const AP=[];for(let i=0;i<150;i++)AP.push({x:Math.random(),y:Math.random(),z:Math.random(),ph:Math.random()*TAU,s:.55+Math.random()*.9});
function ashFall(t,o){const n=Math.floor(AP.length*(cfg.low?.5:1)*o.n);g.fillStyle=rgb(o.col);for(let i=0;i<n;i++){const p=AP[i],spd=(o.up?-1:1)*(8+p.z*26)*(o.fall||1);
 p.y+=spd*DT/vh;p.x+=(Math.sin(t*.7+p.ph)*9+(o.wind||0)*(.4+p.z))*DT/vw;if(p.y>1.03)p.y-=1.06;if(p.y<-.03)p.y+=1.06;if(p.x>1.03)p.x-=1.06;if(p.x<-.03)p.x+=1.06;
 g.globalAlpha=(.22+p.z*.5)*o.a;g.beginPath();g.arc(p.x*vw,p.y*vh,(.7+p.z*2.1)*(o.size||1)*p.s,0,TAU);g.fill()}g.globalAlpha=1}
function flame(x,y,w,h,t,seed){glow(x,y-h*.45,h*1.6,[255,120,30],.3);g.globalCompositeOperation='lighter';const C=['rgba(200,60,10,.5)','rgba(255,135,30,.55)','rgba(255,215,120,.6)'];
 for(let k=0;k<3;k++){const fw=w*(1-k*.27),fh=h*(1-k*.27)*(.82+.18*Math.sin(t*9+seed*3+k*2));g.fillStyle=C[k];g.beginPath();g.moveTo(x-fw/2,y);g.quadraticCurveTo(x-fw*.65+Math.sin(t*7+seed)*fw*.25,y-fh*.5,x+Math.sin(t*5+seed+k)*fw*.25,y-fh);g.quadraticCurveTo(x+fw*.65,y-fh*.45,x+fw/2,y);g.fill()}
 g.globalCompositeOperation='source-over'}
function smoke(x,y,t,n,col,hgt,sp){for(let i=0;i<n;i++){const age=((t*(sp||.06)+i/n)%1),px=x+Math.sin(i*3+t*.3)*18*age+age*50,py=y-age*hgt,r=12+age*70;glow(px,py,r,col,Math.sin(age*Math.PI)*.3)}}
function block(x,b,w,h,col,ruin,r,wall,roof){g.fillStyle=col;g.beginPath();g.moveTo(x,b);g.lineTo(x,b-h);
 if(ruin){const n=Math.max(3,Math.round(w/(wall?16:8)));for(let i=1;i<=n;i++)g.lineTo(x+w*i/n,b-h*(1-ruin*(r()*(i%2?1:.35))))}
 else{const n=Math.max(2,Math.round(w/(wall?9:7))),cw=w/(2*n-1),mh=Math.min(5,h*.12);for(let i=0;i<n;i++){const x0=x+cw*2*i;g.lineTo(x0,b-h-mh);g.lineTo(x0+cw,b-h-mh);g.lineTo(x0+cw,b-h);if(i<n-1)g.lineTo(x0+cw*2,b-h)}}
 g.lineTo(x+w,b);g.closePath();g.fill();
 if(roof&&!ruin){g.beginPath();g.moveTo(x-2,b-h);g.lineTo(x+w/2,b-h-roof);g.lineTo(x+w+2,b-h);g.closePath();g.fill()}}
function castle(x,b,s,col,o){const r=rng(o.seed||3),T=[[-150,26,62,30],[-92,30,92,38],[0,52,150,0],[96,30,86,40],[158,24,60,28],[-40,22,110,26],[44,22,104,26]];
 block(x-190*s,b,380*s,34*s,col,o.ruin,r,true,0);
 T.forEach((q,i)=>{block(x+q[0]*s-q[1]*s/2,b,q[1]*s,q[2]*s,col,o.ruin?(i===2?o.ruin*.6:o.ruin):0,r,false,q[3]*s)});
 if(o.lit){T.forEach((q,i)=>{const a=(o.lit)*(.55+.3*Math.sin(o.t*3+i*1.7));g.fillStyle=rgba([255,190,100],a);g.fillRect(x+q[0]*s-1.5*s,b-q[2]*s*.55,3*s,6*s);if(q[2]>80)g.fillRect(x+q[0]*s-1.5*s,b-q[2]*s*.3,3*s,6*s)})}}
function spire(x,b,w,h,col,ruin){g.fillStyle=col;g.beginPath();g.moveTo(x-w/2,b);g.lineTo(x-w/2,b-h*.55);if(ruin){g.lineTo(x-w*.2,b-h*.86);g.lineTo(x+w*.05,b-h*.74);g.lineTo(x+w*.25,b-h*.8)}else g.lineTo(x,b-h);g.lineTo(x+w/2,b-h*.55);g.lineTo(x+w/2,b);g.fill()}
function cathedral(x,b,s,col,o){g.fillStyle=col;g.fillRect(x-70*s,b-52*s,140*s,52*s);g.beginPath();g.moveTo(x-74*s,b-52*s);g.lineTo(x-20*s,b-86*s);g.lineTo(x+74*s,b-52*s);g.closePath();g.fill();
 spire(x-46*s,b-52*s,18*s,110*s,col,o.ruin);spire(x+20*s,b-52*s,22*s,170*s,col,o.ruin);
 if(o.lit){g.fillStyle=rgba([255,200,120],o.lit*(.6+.2*Math.sin(o.t*2)));g.beginPath();g.arc(x-12*s,b-34*s,6*s,0,TAU);g.fill();g.fillRect(x+16*s,b-30*s,3*s,10*s)}}
function town(x0,x1,b,s,col,seed,o){const step=17*s;for(let x=x0,i=0;x<x1;x+=step,i++){const r1=hh(i*7+seed),r2=hh(i*13+seed+3),w=(11+r1*10)*s,h=(10+r2*16)*s,y=b-hh(i*3+seed)*6*s;g.fillStyle=col;g.fillRect(x,y-h,w,h);g.beginPath();
 if(o.ruin&&r1>.4){g.moveTo(x-1,y-h);g.lineTo(x+w*.4,y-h-5*s);g.lineTo(x+w*.55,y-h-1*s);g.lineTo(x+w*.7,y-h-7*s);g.lineTo(x+w,y-h)}else{g.moveTo(x-2*s,y-h);g.lineTo(x+w/2,y-h-(8+r2*6)*s);g.lineTo(x+w+2*s,y-h)}g.closePath();g.fill();
 if(o.lit&&r2>.3){g.fillStyle=rgba([255,190,100],o.lit*(.5+.3*Math.sin(o.t*2+i)));g.fillRect(x+w*.3,y-h*.6,2*s,3*s)}
 if(o.fire&&r1>.55&&r2>.25)flame(x+w/2,y-h*.7,w*.75,(14+r2*16)*s,o.t,i)}}
function soldier(x,y,s,col,t,ph,spear){const bob=Math.sin(t*6+ph)*1.4*s,lg=Math.sin(t*6+ph);g.fillStyle=col;g.fillRect(x-2.5*s,y-14*s+bob,5*s,10*s);g.beginPath();g.arc(x,y-17*s+bob,2.7*s,0,TAU);g.fill();g.fillRect(x-2.5*s,y-4*s+bob,2*s,4*s+lg*s);g.fillRect(x+.5*s,y-4*s+bob,2*s,4*s-lg*s);
 if(spear){g.fillRect(x+4*s,y-34*s+bob,s,32*s);g.beginPath();g.moveTo(x+3.4*s,y-34*s+bob);g.lineTo(x+4.5*s,y-40*s+bob);g.lineTo(x+5.6*s,y-34*s+bob);g.fill()}}
function banner(x,y,s,col,cloth,t,ph){g.fillStyle=col;g.fillRect(x,y-52*s,1.4*s,50*s);g.fillStyle=cloth;g.beginPath();g.moveTo(x+1.4*s,y-52*s);for(let i=0;i<=6;i++)g.lineTo(x+1.4*s+i*3*s,y-52*s+Math.sin(t*5+i*.8+ph)*2*s);for(let i=6;i>=0;i--)g.lineTo(x+1.4*s+i*3*s,y-40*s+Math.sin(t*5+i*.8+ph)*2*s);g.closePath();g.fill()}
function army(base,t,dir,s,col,cloth,n,sp,seed){const span=vw+500,sp2=60*s;for(let i=0;i<n;i++){const px=(((i*span/n+t*sp*dir)%span)+span)%span-250,jy=hh(i*5+seed)*8*s;soldier(px,base+jy+(i%2)*5*s,s,col,t,i*1.7,true);if(i%6===2)banner(px-6*s,base+jy,s,col,cloth,t,i)}}
function statue(x,b,s,col,hl,t,dmg){g.fillStyle=col;g.fillRect(x-48*s,b-16*s,96*s,16*s);g.fillRect(x-38*s,b-30*s,76*s,14*s);
 g.beginPath();g.moveTo(x-32*s,b-30*s);g.lineTo(x-22*s,b-140*s);g.quadraticCurveTo(x,b-152*s,x+22*s,b-140*s);g.lineTo(x+32*s,b-30*s);g.closePath();g.fill();
 g.beginPath();g.moveTo(x-22*s,b-138*s);g.quadraticCurveTo(x-62*s,b-122*s,x-66*s,b-88*s);g.lineTo(x-55*s,b-86*s);g.quadraticCurveTo(x-50*s,b-112*s,x-14*s,b-126*s);g.fill();
 g.beginPath();g.moveTo(x+22*s,b-138*s);g.quadraticCurveTo(x+50*s,b-126*s,x+54*s,b-108*s);g.lineTo(x+47*s,b-104*s);g.lineTo(x+43*s,b-112*s);g.quadraticCurveTo(x+36*s,b-120*s,x+14*s,b-126*s);g.fill();
 g.beginPath();g.ellipse(x,b-160*s,13*s,17*s,0,0,TAU);g.fill();
 g.strokeStyle=hl;g.lineWidth=1.4*s;g.beginPath();g.moveTo(x-22*s,b-138*s);g.lineTo(x-31*s,b-32*s);g.moveTo(x-12*s,b-170*s);g.quadraticCurveTo(x-14*s,b-160*s,x-11*s,b-148*s);g.stroke();
 if(dmg){g.fillStyle='#070605';g.beginPath();g.moveTo(x-9*s,b-173*s);g.lineTo(x+2*s,b-170*s);g.lineTo(x-1*s,b-163*s);g.lineTo(x+7*s,b-158*s);g.lineTo(x+3*s,b-150*s);g.lineTo(x-8*s,b-152*s);g.lineTo(x-11*s,b-160*s);g.closePath();g.fill();
  g.strokeStyle='#060504';g.lineWidth=1.2*s;g.beginPath();g.moveTo(x+4*s,b-176*s);g.lineTo(x+9*s,b-162*s);g.lineTo(x+5*s,b-148*s);g.lineTo(x+12*s,b-130*s);g.lineTo(x+6*s,b-104*s);g.moveTo(x-18*s,b-132*s);g.lineTo(x-8*s,b-118*s);g.lineTo(x-14*s,b-96*s);g.stroke()}}
function glyph(x,y,s,i,a,t){const r=rng(i*97+5);g.strokeStyle=rgba([226,190,110],a*(.8+.2*Math.sin(t*3+i)));g.lineWidth=1.6;g.beginPath();const n=3+(r()*3|0);let px=x+(r()-.5)*s,py=y-s*.5;g.moveTo(px,py);for(let k=0;k<n;k++){px=x+(r()-.5)*s;py=y-s*.5+r()*s;g.lineTo(px,py)}g.stroke();if(r()>.5){g.beginPath();g.arc(x,y+(r()-.5)*s*.4,s*.14,0,TAU);g.stroke()}}
function deadTree(x,y,len,ang,depth,w,r){if(depth<=0||len<4)return;const x2=x+Math.cos(ang)*len,y2=y+Math.sin(ang)*len;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();
 const n=depth>2?2:(r()>.4?2:1);for(let i=0;i<n;i++)deadTree(x2,y2,len*(.68+r()*.14),ang+(i?1:-1)*(.35+r()*.5)*(r()>.5?1:.7),depth-1,w*.68,r)}
function cottage(x,b,s,col,o){g.fillStyle=col;g.fillRect(x-45*s,b-48*s,90*s,48*s);g.beginPath();g.moveTo(x-54*s,b-46*s);g.lineTo(x-14*s,b-82*s);g.lineTo(x+4*s,b-76*s);g.lineTo(x+24*s,b-84*s);g.lineTo(x+54*s,b-44*s);g.lineTo(x+40*s,b-48*s);g.lineTo(x-40*s,b-48*s);g.closePath();g.fill();g.fillRect(x+26*s,b-98*s,10*s,24*s);
 g.fillStyle='#030403';g.fillRect(x-30*s,b-34*s,15*s,16*s);g.fillRect(x+14*s,b-34*s,15*s,16*s);g.beginPath();g.moveTo(x-6*s,b);g.lineTo(x-6*s,b-26*s);g.lineTo(x+6*s,b-30*s);g.lineTo(x+7*s,b);g.fill();
 if(o.flick>0){g.fillStyle=rgba([255,170,80],o.flick);g.fillRect(x+14*s,b-34*s,15*s,16*s)}}
function figure(x,y,s,col,t){g.fillStyle=col;g.beginPath();g.moveTo(x-5*s,y-26*s);g.lineTo(x-9*s-Math.sin(t*1.6)*2*s,y);g.lineTo(x+10*s+Math.sin(t*1.9)*3*s,y);g.lineTo(x+6*s,y-24*s);g.closePath();g.fill();g.beginPath();g.arc(x,y-31*s,4.5*s,0,TAU);g.fill();g.fillRect(x+7*s,y-14*s,1.4*s,14*s)}
function cam(z,pan){const k=DPR*S0;g.setTransform(k*z,0,0,k*z,k*(cx*(1-z)+pan),k*(hz*(1-z)))}
function base(){const k=DPR*S0;g.setTransform(k,0,0,k,0,0)}

/* --------- сцены --------- */
function sceneMenu(t){const px=mxs*26;
 sky([[0,'#0f1114'],[.5,'#25262a'],[.82,'#4a4338'],[1,'#7a6847']]);
 glow(cx+vw*.14,hz-24,vw*.55,[205,160,92],.3+.03*Math.sin(t*.4));
 fog(hz*.5,hz*.5,.35,'96,92,86',2.4,t,1);
 ridge(hz+4,80,'#3a3830',1.7,px*.2,.0035);
 fog(hz-14,120,.4,'122,108,84',3,t,2);
 const por=vw/vh<.8,ks=por?.8:1.05,kx=(por?cx:cx+vw*.29)-px*.3;castle(kx,hz-4,ks,'#24231f',{ruin:.34,seed:5,t});cathedral(kx+(por?-vw*.3:vw*.17),hz-2,ks*.9,'#24231f',{ruin:1,t});town(kx-190*ks,kx+230*ks,hz+6,ks,'#23221d',4,{ruin:1,t});
 g.fillStyle='#232219';g.fillRect(XL,hz+4,XR-XL,vh);
 ridge(hz+30,50,'#262920',2.9,px*.5,.005);
 fog(hz+22,110,.55,'104,98,84',4,t,3);
 pines(hz+40,86,'#1a1d17',11,px*.8+200,26,24,.9,3);
 fog(hz+60,130,.5,'92,88,76',5.5,t,4,8);
 pines(hz+78,128,'#10130e',23,px*1.4+80,30,30,1,5);
 fog(hz+112,150,.42,'80,76,66',7,t,5,8);
 pines(hz+150,210,'#080a07',37,px*2.4,44,36,1,7);
 g.fillStyle='#050604';g.fillRect(XL,hz+180,XR-XL,vh);
 ashFall(t,{n:.75,col:[168,160,146],a:.9,wind:14,size:1});
 fog(vh*.93,vh*.2,.35,'60,58,50',6,t,6,6)}
function sceneE1(t,te){const z=1+te*.003;cam(z,-te*1.6);
 sky([[0,'#2d3340'],[.4,'#6b6a74'],[.72,'#c79a68'],[1,'#f0c98a']]);
 glow(cx-vw*.12,hz-18,vw*.7,[255,206,130],.6);glow(cx-vw*.12,hz-18,70,[255,240,200],.7);
 fog(hz*.55,hz*.45,.25,'228,196,160',2,t,1);
 ridge(hz-4,95,'#7b7c8a',1.1,te*2,.0034);ridge(hz+8,70,'#5e6272',2.4,te*3,.0045);
 const kx=cx+vw*.08;cathedral(kx-vw*.2,hz+14,1.0,'#3d3f4a',{lit:.8,t});
 castle(kx+10,hz+16,1.05,'#383a46',{lit:1,t,seed:2,ruin:0});
 town(kx-vw*.36,kx+vw*.46,hz+22,1.15,'#31323d',9,{lit:1,t});
 for(const q of [[-92,130],[0,150],[96,126]])banner(kx+10+q[0]*1.05,hz+16-q[1]*1.05,1,'#2a2b34','#a8423a',t,q[0]);
 g.fillStyle='#2c2e26';g.fillRect(XL,hz+22,XR-XL,vh);
 ridge(hz+64,46,'#2f3a28',3.3,te*6,.005);
 fog(hz+56,90,.3,'236,200,150',3,t,3);
 pines(hz+86,92,'#1d2a1a',17,te*10,34,30,1,4);
 ridge(hz+150,40,'#26331f',4.1,te*14,.004);
 g.fillStyle='#1b2616';g.fillRect(XL,hz+190,XR-XL,vh);
 for(let i=0;i<9;i++){const pxx=((i*vw/9+te*(3+i%3*1.6))%(vw+80))-40;soldier(pxx,hz+160+(i%3)*10,1.5,i%2?'#14170f':'#1d1a12',t,i*1.3,0)}
 for(let i=0;i<5;i++){const bx=cx-vw*.25+i*80+Math.sin(t*.7+i)*30,by=hz*.45+Math.sin(t*.9+i*2)*22+i*14,f=Math.sin(t*9+i)*3;g.strokeStyle='#241f1f';g.lineWidth=1.3;g.beginPath();g.moveTo(bx-6,by-f);g.lineTo(bx,by);g.lineTo(bx+6,by-f);g.stroke()}
 ashFall(t,{n:.22,col:[255,226,160],a:.8,wind:10,size:.6,fall:.5});
 fog(hz+130,120,.22,'255,214,160',4,t,5)}
function sceneE2(t,te){const z=1+te*.0028;cam(z,te*1.2);
 sky([[0,'#17110f'],[.45,'#3d2219'],[.78,'#8a3d1c'],[1,'#d27a2a']]);
 glow(cx-vw*.1,hz-10,vw*.7,[230,100,30],.55+.06*Math.sin(t*6));
 for(let i=0;i<4;i++)smoke(cx-vw*.3+i*vw*.2,hz+10,t+i*3,8,[26,18,14],hz*.9,.05);
 ridge(hz-4,80,'#32170f',1.5,0,.0036);
 const kx=cx+vw*.05;castle(kx,hz+14,1.0,'#1d0e0a',{ruin:.55,seed:8,t});cathedral(kx-vw*.24,hz+16,.95,'#1d0e0a',{ruin:1,t});
 flame(kx-60,hz-74,26,50,t,1);flame(kx+95,hz-60,22,44,t,2);flame(kx+4,hz-130,18,40,t,3);flame(kx-vw*.24+22,hz-100,20,46,t,4);
 town(kx-vw*.4,kx+vw*.45,hz+22,1.2,'#170a07',6,{ruin:1,fire:true,t});
 {const gg=g.createLinearGradient(0,hz+24,0,vh);gg.addColorStop(0,'#6a2a12');gg.addColorStop(.4,'#2e120a');gg.addColorStop(1,'#080302');g.fillStyle=gg;g.fillRect(XL,hz+24,XR-XL,vh)}
 glow(cx,hz+50,vw*.75,[240,110,34],.5);fog(hz+70,110,.7,'210,92,30',3,t,7);
 ridge(hz+96,26,'#1a0b07',4.4,te*3,.006);
 for(let i=0;i<3;i++)smoke(cx-vw*.36+i*vw*.34,hz+90,t*1.1+i*2,6,[14,10,8],hz*.7,.07);
 army(hz+78,te,-1,1.15,'#060302','#b03a1c',20,22,2);
 army(hz+124,te,-1,1.7,'#040101','#b83a1c',12,30,9);
 army(hz+180,te,-1,2.4,'#020000','#c03a1c',7,40,5);
 g.strokeStyle='#050302';for(let k=0;k<2;k++){const bx=k?vw-60:50;g.lineWidth=14;g.beginPath();g.moveTo(bx,vh);g.lineTo(bx+(k?-8:8),hz+90);g.stroke()}
 ashFall(t,{n:.7,col:[255,150,60],a:.95,wind:-20,size:.7,up:true,fall:1.4});ashFall(t,{n:.35,col:[60,50,46],a:.7,wind:-8,size:1.2,fall:.7});
 fog(hz+100,120,.25,'90,44,24',4,t,5)}
function sceneE3(t,te){const z=1+te*.0055;cam(z,0);
 sky([[0,'#06080b'],[.5,'#10151a'],[.85,'#232a2e'],[1,'#3a4244']]);
 const mxp=cx+vw*.18,myp=hz*.52;glow(mxp,myp,170,[190,200,196],.2);g.fillStyle='rgba(206,212,206,.78)';g.beginPath();g.arc(mxp,myp,30,0,TAU);g.fill();g.fillStyle='rgba(30,36,38,.35)';g.beginPath();g.arc(mxp-8,myp-6,9,0,TAU);g.fill();g.beginPath();g.arc(mxp+10,myp+9,6,0,TAU);g.fill();
 fog(myp+10,90,.55,'60,68,70',3,t,2);fog(myp-34,70,.4,'50,58,60',-2,t,3);
 ridge(hz-4,70,'#151b1c',1.9,0,.0042);fog(hz,90,.4,'76,86,86',3,t,4);
 pines(hz+20,100,'#0d1213',5,te*2,24,20,1,2);fog(hz+34,100,.45,'70,80,80',4,t,5);
 {const gg=g.createLinearGradient(0,hz+30,0,vh);gg.addColorStop(0,'#1c2524');gg.addColorStop(.4,'#0e1313');gg.addColorStop(1,'#040606');g.fillStyle=gg;g.fillRect(XL,hz+30,XR-XL,vh)}
 glow(cx,hz+50,vw*.55,[110,126,124],.22);
 pines(hz+52,110,'#0a0f0f',13,te*5,40,12,1,3);fog(hz+66,110,.55,'92,108,106',3,t,8);
 const rv=cx+8,rw=vh*.5;g.fillStyle=g.createLinearGradient(0,hz+30,0,vh);g.fillStyle='#2a3433';g.beginPath();g.moveTo(rv-5,hz+30);g.lineTo(rv+5,hz+30);g.lineTo(cx+vw*.36,vh+10);g.lineTo(cx-vw*.3,vh+10);g.closePath();g.fill();
 g.strokeStyle='rgba(60,70,68,.35)';g.lineWidth=2;for(const k of [-.1,.12]){g.beginPath();g.moveTo(rv,hz+30);g.lineTo(cx+vw*k*2.6,vh+10);g.stroke()}
 cottage(cx-vw*.3,hz+92,1.7,'#030404',{flick:.55*sm(1-te/9)*(.7+.3*Math.sin(t*18))*(te<9?1:0)});
 g.strokeStyle='#050707';g.lineWidth=3;for(let i=0;i<7;i++){const fx=cx-vw*.3+60+i*26*1.2,fy=hz+96+i*6;g.beginPath();g.moveTo(fx,fy);g.lineTo(fx+(i%3-1)*3,fy-30+(i%2)*6);g.stroke()}
 g.beginPath();g.moveTo(cx-vw*.3+54,hz+78);g.lineTo(cx-vw*.3+210,hz+114);g.stroke();
 g.strokeStyle='#040606';deadTree(cx+vw*.3,vh+4,vh*.11,-Math.PI/2-.08,7,9,rng(4));
 const lx=cx+vw*.14,ly=hz+84;g.fillStyle='#050707';g.fillRect(lx,ly-52,3,52);g.fillRect(lx-6,ly-54,15,3);glow(lx+1,ly-44,34,[255,170,80],.28*(.6+.4*Math.sin(t*21)*Math.sin(t*7)));g.fillStyle=rgba([255,196,120],.7);g.fillRect(lx-1,ly-47,5,6);
 fog(hz+110,150,.4,'52,60,60',5,t,6,8);fog(vh*.92,vh*.18,.4,'48,54,54',7,t,7,6);
 ashFall(t,{n:1,col:[190,186,176],a:.95,wind:24,size:1.15,fall:1.3})}
function sceneE4(t,te){const z=1+te*.0035;cam(z,0);const fl=hz*1.08;
 g.fillStyle=g.createLinearGradient(0,0,0,fl);g.fillStyle='#0d0b09';g.fillRect(XL-20,-20,XR-XL+40,vh+40);
 const wg=g.createLinearGradient(0,0,0,fl);wg.addColorStop(0,'#050403');wg.addColorStop(1,'#1b1712');g.fillStyle=wg;g.fillRect(XL,0,XR-XL,fl);
 const fg=g.createLinearGradient(0,fl,0,vh);fg.addColorStop(0,'#1c1812');fg.addColorStop(1,'#060504');g.fillStyle=fg;g.fillRect(XL,fl,XR-XL,vh);
 g.strokeStyle='rgba(120,100,70,.12)';g.lineWidth=1;for(let k=-9;k<=9;k++){g.beginPath();g.moveTo(cx+k*40,fl);g.lineTo(cx+k*150,vh);g.stroke()}for(let i=1;i<7;i++){const y=fl+Math.pow(i/6,2)*(vh-fl);g.beginPath();g.moveTo(XL,y);g.lineTo(XR,y);g.stroke()}
 const shaft=g.createLinearGradient(0,0,0,fl+70);shaft.addColorStop(0,'rgba(255,226,160,.30)');shaft.addColorStop(1,'rgba(255,226,160,.05)');g.globalCompositeOperation='lighter';g.fillStyle=shaft;g.beginPath();g.moveTo(cx-50,-10);g.lineTo(cx+50,-10);g.lineTo(cx+170,fl+80);g.lineTo(cx-170,fl+80);g.closePath();g.fill();g.globalCompositeOperation='source-over';
 const ss=1.3,hy=fl+10-160*ss;
 const R=24;for(let i=0;i<R;i++){const a=i/R*TAU+t*.04,gx=cx+Math.cos(a)*170,gy=hy+Math.sin(a)*150*.78;glyph(gx,gy,22,i,.9*(1-sm((te-1.5-i*.55)/2.6)),t)}
 glow(cx,hy,150,[210,170,90],.12*(1-sm(te/16)));
 statue(cx,fl+10,ss,'#2d2924','rgba(190,170,130,.28)',t,true);
 for(const sd of [-1,1]){const px=cx+sd*vw*.27,pw=54,top=vh*.16;g.fillStyle='#1a1612';g.beginPath();g.moveTo(px-pw/2,fl+36);g.lineTo(px-pw/2,top+18);g.lineTo(px-pw*.2,top);g.lineTo(px+pw*.12,top+30);g.lineTo(px+pw/2,top+10);g.lineTo(px+pw/2,fl+36);g.closePath();g.fill();g.fillStyle='rgba(190,170,130,.07)';g.fillRect(px-pw/2,top+20,pw*.2,fl-top+10);
  const nx=cx+sd*vw*.46,nw=76;g.fillStyle='#120f0c';g.fillRect(nx-nw/2,-10,nw,vh+20);g.fillStyle='rgba(190,170,130,.05)';g.fillRect(nx-nw/2,0,nw*.2,vh)}
 g.fillStyle='#14110d';g.beginPath();g.moveTo(cx-70,fl+60);g.lineTo(cx+70,fl+60);g.lineTo(cx+84,fl+104);g.lineTo(cx-84,fl+104);g.closePath();g.fill();g.fillStyle='#211c16';g.fillRect(cx-84,fl+100,168,14);
 for(const dx of [-44,4,38]){g.fillStyle='#2e2820';g.fillRect(cx+dx-3,fl+44,6,16);g.fillStyle='#050403';g.fillRect(cx+dx-.6,fl+40,1.2,5)}
 smoke(cx+4,fl+40,t,3,[120,110,96],70,.05);
 g.fillStyle='#050403';g.beginPath();g.moveTo(XL,vh+10);g.lineTo(XL,fl+60);g.lineTo(cx-vw*.5+40,fl+120);g.lineTo(cx-vw*.5+160,vh+10);g.fill();g.beginPath();g.moveTo(XR,vh+10);g.lineTo(XR,fl+90);g.lineTo(cx+vw*.5-50,fl+150);g.lineTo(cx+vw*.5-140,vh+10);g.fill();
 fog(fl+80,120,.3,'60,52,42',3,t,3);
 ashFall(t,{n:.7,col:[214,190,140],a:.85,wind:6,size:.9,fall:.45});
 glow(cx,fl+50,200,[220,180,100],.06)}
function sceneE5(t,te,dur){const z=1+te*.002;cam(z,0);
 sky([[0,'#040507'],[.6,'#0c0f12'],[1,'#222829']]);
 glow(cx,hz-4,vw*.5,[150,160,150],.12);
 const tw=hz-40;fog(hz*.5,hz*.4,.3,'46,52,54',2.6,t,1);
 ridge(hz-6,70,'#141a1b',3.1,0,.0045);fog(hz,80,.35,'70,78,78',3,t,2);
 const kx=cx-vw*.22;castle(kx,hz+6,.42,'#0b0f10',{ruin:.5,seed:3,t});g.fillStyle=rgba([255,190,100],.7*(1-sm((te-4)/4)));g.fillRect(kx-3,hz-38,2,4);
 g.fillStyle='#0a0d0e';g.fillRect(XL,hz+8,XR-XL,vh);
 g.fillStyle=g.createLinearGradient(0,hz+8,0,hz+120);{const gg=g.createLinearGradient(0,hz+8,0,hz+130);gg.addColorStop(0,'#1c2323');gg.addColorStop(1,'#0a0d0d');g.fillStyle=gg;g.fillRect(XL,hz+8,XR-XL,vh)}
 ridge(hz+110,70,'#06090a',6,0,.003);
 const fxp=cx+vw*.04,fyp=ridgeY(fxp,hz+110,70,6,0,.003)+6;glow(fxp,fyp-60,120,[140,150,140],.16*(1-sm((te-10)/10)));figure(fxp,fyp,1.9,'#010202',t);
 fog(hz+96,100,.4,'56,62,62',4,t,4,8);
 ashFall(t,{n:.8,col:[170,168,158],a:.8,wind:30,size:1,fall:1});
 fog(vh*.9,vh*.2,.4,'40,44,44',7,t,6,6);
 base();g.fillStyle='rgba(0,0,0,'+(.1+.82*sm(te/dur))+')';g.fillRect(0,0,vw,vh)}

/* ============================ ЗВУК (собственный AudioContext) ============================ */
const AX={c:null,out:null,mus:null,sfx:null,wind:null,fire:null,drone:null,droneF:null,nb:null,next:{pad:0,mel:0,bell:0,drum:0,crk:0},chord:0,tid:0,mood:null,off:false};
const MOODS={menu:{wind:.55,fire:0,drum:0,bell:.5,mel:.55,pad:.55,drone:.5,prog:'calm'},e1:{wind:.15,fire:0,drum:0,bell:.4,mel:.85,pad:.6,drone:.22,prog:'calm'},e2:{wind:.35,fire:.85,drum:1,bell:0,mel:.25,pad:.55,drone:.75,prog:'war'},
 e3:{wind:.8,fire:0,drum:0,bell:.1,mel:.3,pad:.4,drone:.65,prog:'dread'},e4:{wind:.45,fire:0,drum:0,bell:.55,mel:.35,pad:.5,drone:.6,prog:'dread'},e5:{wind:1,fire:0,drum:0,bell:.1,mel:.1,pad:.3,drone:.5,prog:'void'}};
const PROG={calm:[[110,164.81,220,261.63],[87.31,130.81,174.61,220],[130.81,196,261.63,329.63],[98,146.83,196,246.94]],war:[[73.42,110,146.83,174.61],[77.78,116.54,155.56,185],[73.42,110,146.83,174.61],[58.27,87.31,116.54,146.83]],dread:[[110,164.81,246.94],[98,146.83,207.65],[103.83,155.56,220],[110,164.81,246.94]],void:[[55,82.41,123.47],[55,82.41,110]]};
const SCALE={calm:[220,246.94,261.63,329.63,392,440,523.25],war:[146.83,155.56,174.61,220,233.08,293.66],dread:[220,233.08,261.63,311.13,329.63,440],void:[110,123.47,164.81,220]};
const AX_LVL=()=>GMUTE()?0:clamp(cfg.vol,0,1)*.5;
function axInit(){try{if(AX.c){if(AX.c.state==='suspended')AX.c.resume();return}
 const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=AX.c=new C();
 const comp=c.createDynamicsCompressor();AX.out=c.createGain();AX.out.gain.value=0;AX.out.connect(comp);comp.connect(c.destination);
 const n=c.sampleRate*3|0,ir=c.createBuffer(2,n,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}
 const rev=c.createConvolver();rev.buffer=ir;const rg=c.createGain();rg.gain.value=.6;rev.connect(rg);rg.connect(AX.out);
 AX.mus=c.createGain();AX.mus.gain.value=1;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1300;AX.mus.connect(lp);lp.connect(AX.out);lp.connect(rev);
 AX.sfx=c.createGain();AX.sfx.gain.value=1;AX.sfx.connect(AX.out);AX.sfx.connect(rev);
 const nb=AX.nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0);let b0=0;for(let i=0;i<nd.length;i++){const w=Math.random()*2-1;b0=.97*b0+.03*w;nd[i]=(w*.35+b0*3)}
 const loop=()=>{const s=c.createBufferSource();s.buffer=nb;s.loop=true;return s};
 const ws=loop(),wb=c.createBiquadFilter();wb.type='bandpass';wb.frequency.value=480;wb.Q.value=.8;AX.wind=c.createGain();AX.wind.gain.value=0;ws.connect(wb);wb.connect(AX.wind);AX.wind.connect(AX.sfx);
 const lf=c.createOscillator(),lg=c.createGain();lf.frequency.value=.11;lg.gain.value=210;lf.connect(lg);lg.connect(wb.frequency);lf.start();ws.start();
 const fs=loop(),fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=240;AX.fire=c.createGain();AX.fire.gain.value=0;fs.connect(fl);fl.connect(AX.fire);AX.fire.connect(AX.sfx);fs.start();
 AX.drone=c.createGain();AX.drone.gain.value=0;AX.droneF=c.createBiquadFilter();AX.droneF.type='lowpass';AX.droneF.frequency.value=210;AX.droneF.Q.value=2;
 [[55,'sawtooth',0],[55,'sawtooth',9],[82.41,'sine',0],[110.2,'triangle',-6]].forEach(q=>{const o=c.createOscillator();o.type=q[1];o.frequency.value=q[0];o.detune.value=q[2];o.connect(AX.droneF);o.start()});
 AX.droneF.connect(AX.drone);AX.drone.connect(AX.mus);const dl=c.createOscillator(),dg=c.createGain();dl.frequency.value=.07;dg.gain.value=90;dl.connect(dg);dg.connect(AX.droneF.frequency);dl.start();
 AX.tid=setInterval(axTick,200);axMusic('menu');hint.classList.add('ash-gone')}catch(e){console.warn('audio',e)}}
function axMusic(m,k){const c=AX.c;if(!c)return;AX.off=false;AX.mood=MOODS[m]||MOODS.menu;const t=c.currentTime;AX.out.gain.cancelScheduledValues(t);AX.out.gain.setTargetAtTime(AX_LVL(),t,k||.6);AX.next.pad=Math.min(AX.next.pad,t);AX.chord=0}
function axFade(sec){const c=AX.c;if(!c)return;AX.off=true;const t=c.currentTime;AX.out.gain.cancelScheduledValues(t);AX.out.gain.setValueAtTime(AX.out.gain.value,t);AX.out.gain.linearRampToValueAtTime(0,t+sec);
 ['wind','fire','drone'].forEach(k=>{AX[k].gain.cancelScheduledValues(t);AX[k].gain.setTargetAtTime(0,t,sec/4)})}
function axVol(){const c=AX.c;if(!c||AX.off)return;AX.out.gain.setTargetAtTime(AX_LVL(),c.currentTime,.1)}
function pad(f,t0,dur,vol){const c=AX.c;[0,1].forEach(k=>{const o=c.createOscillator(),gn=c.createGain();o.type=k?'sine':'triangle';o.frequency.value=f;o.detune.value=k?7:-5;gn.gain.setValueAtTime(0,t0);gn.gain.linearRampToValueAtTime(vol,t0+dur*.4);gn.gain.linearRampToValueAtTime(0,t0+dur);o.connect(gn);gn.connect(AX.mus);o.start(t0);o.stop(t0+dur+.1)})}
function pluck(f,t0,vol){const c=AX.c;[[1,'triangle',1],[2,'sine',.25]].forEach(q=>{const o=c.createOscillator(),gn=c.createGain();o.type=q[1];o.frequency.value=f*q[0];gn.gain.setValueAtTime(.0001,t0);gn.gain.linearRampToValueAtTime(vol*q[2],t0+.015);gn.gain.exponentialRampToValueAtTime(.0005,t0+3.4);o.connect(gn);gn.connect(AX.mus);o.start(t0);o.stop(t0+3.5)})}
function bell(t0,f,vol){const c=AX.c;[1,2.01,2.76,4.07,5.4].forEach((r,i)=>{const o=c.createOscillator(),gn=c.createGain();o.type='sine';o.frequency.value=f*r;gn.gain.setValueAtTime(vol/(i*.8+1),t0);gn.gain.exponentialRampToValueAtTime(.0004,t0+7/(1+i*.45));o.connect(gn);gn.connect(AX.sfx);o.start(t0);o.stop(t0+7.2)})}
function drum(t0,vol){const c=AX.c,o=c.createOscillator(),gn=c.createGain();o.frequency.setValueAtTime(95,t0);o.frequency.exponentialRampToValueAtTime(42,t0+.28);gn.gain.setValueAtTime(vol,t0);gn.gain.exponentialRampToValueAtTime(.0008,t0+.5);o.connect(gn);gn.connect(AX.sfx);o.start(t0);o.stop(t0+.55)}
function crack(t0){const c=AX.c,s=c.createBufferSource(),gn=c.createGain(),hp=c.createBiquadFilter();s.buffer=AX.nb;hp.type='highpass';hp.frequency.value=1500+Math.random()*2500;gn.gain.setValueAtTime(.05+Math.random()*.08,t0);gn.gain.exponentialRampToValueAtTime(.0005,t0+.012+Math.random()*.03);s.connect(hp);hp.connect(gn);gn.connect(AX.sfx);s.start(t0,Math.random()*1.8,.06)}
function axTick(){const c=AX.c;if(!c||c.state!=='running'||AX.off||!AX.mood)return;const m=AX.mood,now=c.currentTime,n=AX.next;axVol();
 AX.wind.gain.setTargetAtTime(m.wind*.09*(.75+.25*Math.sin(now*.35)),now,.8);AX.fire.gain.setTargetAtTime(m.fire*.12,now,.8);AX.drone.gain.setTargetAtTime(m.drone*.2,now,1.5);
 if(now>n.pad-.3){const ch=PROG[m.prog];const cc=ch[AX.chord++%ch.length];cc.forEach((f,i)=>pad(f,now+.1+i*.12,10,.034*m.pad));n.pad=now+7.8}
 if(now>n.mel){const sc=SCALE[m.prog],f=sc[Math.random()*sc.length|0];if(Math.random()<m.mel+.15){pluck(f,now+.05,.07*m.mel+.02);if(Math.random()<.3)pluck(f*1.5,now+.55,.035*m.mel)}n.mel=now+2.2+Math.random()*4.5}
 if(now>n.bell){if(Math.random()<m.bell)bell(now+.1,m.prog==='war'?150:196,.045);n.bell=now+8+Math.random()*9}
 if(m.drum&&now>n.drum){drum(now+.05,.2);drum(now+.62,.11);n.drum=now+1.7}
 if(m.fire>0){if(n.crk<now)n.crk=now;while(n.crk<now+.4){crack(n.crk);n.crk+=(.03+Math.random()*.14)/Math.max(.25,m.fire)}}else n.crk=now}
document.addEventListener('visibilitychange',()=>{const c=AX.c;if(!c)return;if(document.hidden)c.suspend().catch(()=>{});else if(F.mode!=='hidden'||!AX.off)c.resume().catch(()=>{})});

/* ============================ ТЕКСТ КАТ-СЦЕНЫ ============================ */
function plan(blocks,lead,tail,mid){let t=lead;const B=blocks.map((b,bi)=>{const bl={lines:[],out:0};b.forEach(s=>{bl.lines.push({t,s});t+=1.5+s.length*.055});t+=1.8;bl.out=t;t+=1.2+(bi<blocks.length-1?1.5:0);return bl});return{B,end:t,dur:t+tail,mid:!!mid}}
const EP=[
 Object.assign(plan([['Когда-то Эрдан был землёй великих королевств.','Здесь возвышались города, процветала торговля, а люди возводили храмы в честь богов.','Они верили, что после смерти каждая душа найдёт свой путь.']],1.6,.2),{m:'e1',sc:sceneE1}),
 Object.assign(plan([['Но мир не вечен.','Королевства вступили в войну.','Годы сменяли годы. Земли истощались, города пустели, а люди забывали, ради чего когда-то сражались.']],1.6,.2),{m:'e2',sc:sceneE2}),
 Object.assign(plan([['Затем начали происходить вещи, которым никто не мог найти объяснения.','Люди исчезали без следа.','Некоторые возвращались, не помня собственного имени.','Целые поселения исчезали из памяти тех, кто когда-то в них жил.']],1.6,.2),{m:'e3',sc:sceneE3}),
 Object.assign(plan([['Церковь назвала это божественным наказанием.','Но даже самые преданные верующие начали сомневаться.','Старые боги больше не отвечали.','А некоторые имена исчезли даже из священных книг.']],1.6,.2),{m:'e4',sc:sceneE4}),
 Object.assign(plan([['Люди думали, что забывают прошлое.','Они не понимали, что само прошлое постепенно исчезает.'],['И где-то среди этих земель один человек ещё не знал, что его смерть станет лишь началом.']],2.2,0,true),{m:'e5',sc:sceneE5})];
EP[4].titleAt=EP[4].end+.8;EP[4].dur=EP[4].titleAt+7.2;
let tot=0;EP.forEach(e=>{e.t0=tot;tot+=e.dur});const TOTAL=tot;
let lineEls=[],lastBlockGone=[];
function buildText(e){txt.innerHTML='';txt.className=e.mid?'ash-mid':'';lineEls=[];e.B.forEach((bl,bi)=>bl.lines.forEach(l=>{const p=document.createElement('p');p.className='ash-line';p.textContent=l.s;txt.appendChild(p);lineEls.push({p,t:l.t,out:bl.out,bi})}))}
function updateText(te){for(const l of lineEls){if(te>=l.out)l.p.className='ash-line ash-gone';else if(te>=l.t)l.p.className='ash-line ash-show'}}

/* ============================ ГЛАВНЫЙ ЦИКЛ ============================ */
function frame(now){F.raf=requestAnimationFrame(frame);DT=Math.min(.05,(now-F.last)/1000||.016);F.last=now;F.t+=DT;if(F.mode==='hidden')return;
 base();g.clearRect(0,0,vw,vh);
 if(F.mode==='cut'){F.cutT+=DT;let i=EP.length-1;while(i>0&&F.cutT<EP[i].t0)i--;
  if(i!==F.ep){F.ep=i;buildText(EP[i]);axMusic(EP[i].m,1.2)}
  const e=EP[i],te=F.cutT-e.t0;e.sc(F.t,te,e.dur);base();
  if(i<4){const a=Math.max(1-te/1.4,(te-(e.dur-1.4))/1.4,0);if(a>0){g.fillStyle='rgba(0,0,0,'+clamp(a,0,1)+')';g.fillRect(0,0,vw,vh)}}
  else{const a=Math.max(1-te/1.6,0);if(a>0){g.fillStyle='rgba(0,0,0,'+a+')';g.fillRect(0,0,vw,vh)}
   if(te>=e.titleAt)fin.classList.add('ash-show');
   const ea=sm((te-(e.dur-2.2))/2.2);if(ea>0){g.fillStyle='rgba(0,0,0,'+ea+')';g.fillRect(0,0,vw,vh);}
   if(te>=e.titleAt+3.2&&!F.audioDone){F.audioDone=true;axFade(3.6)}}
  updateText(te);
  if(te>1.8)bSkip.classList.add('ash-on');
  if(F.cutT>=TOTAL&&!F.skipping)launch('new')}
 else{mxs+=(mx-mxs)*Math.min(1,DT*2.2);sceneMenu(F.t);base()}}
function startLoop(){if(!F.raf){F.last=performance.now();F.raf=requestAnimationFrame(frame)}}
function stopLoop(){if(F.raf){cancelAnimationFrame(F.raf);F.raf=0}}

/* ============================ ПОТОК: МЕНЮ -> КАТ-СЦЕНА -> ИГРА ============================ */
function refresh(){bCont.setAttribute('aria-disabled',HS()?'false':'true');bCont.title=HS()?'':'No saved game';resetNewLabel()}
function resetNewLabel(){F.confirm=0;bNew.classList.remove('ash-warn');bNew.firstChild.textContent='New Game'}
function showMenu(){F.mode='menu';F.starting=false;F.skipping=false;F.audioDone=false;F.ep=-1;F.cutT=0;closePanel(true);
 root.style.display='block';root.classList.remove('ash-out','ash-cut','ash-blk','ash-mi');txt.innerHTML='';fin.classList.remove('ash-show');bSkip.classList.remove('ash-on');
 refresh();void root.offsetWidth;root.classList.add('ash-mi');startLoop();
 if(AX.c){AX.c.resume&&AX.c.resume().catch(()=>{});axMusic('menu',1)}
 setTimeout(()=>{if(F.mode==='menu'&&!F.panelOpen)try{bNew.focus({preventScroll:true})}catch(e){}},200)}
function beginCutscene(){if(F.starting)return;F.starting=true;F.mode='cut';F.cutT=0;F.ep=-1;F.skipping=false;F.audioDone=false;closePanel(true);root.classList.add('ash-cut');fin.classList.remove('ash-show');
 try{document.activeElement&&document.activeElement.blur()}catch(e){}axInit();if(AX.c){AX.next.pad=0;AX.next.mel=0}}
function launch(kind){if(F.mode==='hidden')return;const wasCut=F.mode==='cut';F.mode='hidden';F.guard=performance.now()+800;
 if(wasCut&&!F.audioDone)axFade(1.2);else if(kind==='cont')axFade(1.2);
 try{if(kind==='new'){if(typeof newGame==='function')newGame()}else{if(typeof loadGame==='function')loadGame()}}catch(e){console.error(e)}
 try{if(typeof AU==='function')AU()}catch(e){}
 root.classList.remove('ash-blk');root.classList.add('ash-out');
 setTimeout(()=>{if(F.mode==='hidden'){root.style.display='none';stopLoop();root.classList.remove('ash-cut');txt.innerHTML='';fin.classList.remove('ash-show')}},1150)}
function skipCut(){if(F.mode!=='cut'||F.skipping)return;F.skipping=true;root.classList.add('ash-blk');if(!F.audioDone){F.audioDone=true;axFade(.8)}setTimeout(()=>launch('new'),750)}

bNew.addEventListener('click',()=>{axInit();if(F.mode!=='menu')return;
 if(HS()&&!F.confirm){F.confirm=1;bNew.classList.add('ash-warn');bNew.firstChild.textContent='Overwrite save? Tap';clearTimeout(F.ct);F.ct=setTimeout(resetNewLabel,3200);return}
 resetNewLabel();beginCutscene()});
bCont.addEventListener('click',()=>{axInit();if(F.mode!=='menu')return;if(!HS()){bCont.classList.remove('ash-shake');void bCont.offsetWidth;bCont.classList.add('ash-shake');return}F.starting=true;root.classList.add('ash-blk');axFade(.9);setTimeout(()=>launch('cont'),650)});
bSkip.addEventListener('click',skipCut);
bSet.addEventListener('click',()=>{axInit();openPanel('settings')});
bAbout.addEventListener('click',()=>{axInit();openPanel('about')});
$('ash-pc').addEventListener('click',()=>closePanel());
panel.addEventListener('pointerdown',e=>{if(e.target===panel)closePanel()});
function openPanel(k){F.panelOpen=true;$('ash-ph').textContent=k==='about'?'About':'Settings';const b=$('ash-pb');
 if(k==='about'){b.innerHTML='<p><b>ASHES OF THE LAST LIFE</b><br><span class="ash-sm">A Dark Fantasy Tale · «Пепел последней жизни»</span></p><p>Эрдан — мир, где войны, голод и тишина древних богов медленно стирают саму память о прошлом. Люди теряют имена, поселения исчезают, а ответы спрятаны там, откуда не возвращаются.</p><p><b>Управление</b><br>WASD / стрелки — ходьба<br>Пробел / J — меч<br>Shift / L — перекат<br>E — говорить / открыть<br>I — сумка · Q — зелье<br>P — пауза · M — звук<br><span class="ash-sm">На телефоне — стик и кнопки на экране.</span></p><p class="ash-sm">Во время вступления: Esc или SKIP — пропустить.</p>';$('ash-pb').scrollTop=0}
 else{b.innerHTML='<div class="ash-row"><div class="ash-rl">Sound<small>Вся игра: музыка и эффекты</small></div><button class="ash-tgl" id="ash-snd" type="button"></button></div><div class="ash-row"><div class="ash-rl">Volume<small>Меню и вступление</small></div><input id="ash-vol" type="range" min="0" max="100" step="5"></div><div class="ash-row"><div class="ash-rl">Effects<small>Light — меньше частиц и тумана</small></div><button class="ash-tgl" id="ash-fx" type="button"></button></div>';
  const snd=$('ash-snd'),vol=$('ash-vol'),fx=$('ash-fx');const upd=()=>{snd.textContent=GMUTE()?'OFF':'ON';fx.textContent=cfg.low?'LIGHT':'FULL';vol.value=Math.round(cfg.vol*100)};upd();
  snd.addEventListener('click',()=>{try{mute=!mute}catch(e){}axVol();upd()});vol.addEventListener('input',()=>{cfg.vol=vol.value/100;saveCfg();axVol()});fx.addEventListener('click',()=>{cfg.low=!cfg.low;saveCfg();resize();upd()})}
 panel.classList.add('ash-open');setTimeout(()=>{try{$('ash-pc').focus({preventScroll:true})}catch(e){}},50)}
function closePanel(quiet){if(!F.panelOpen&&!quiet)return;F.panelOpen=false;panel.classList.remove('ash-open');if(!quiet&&F.mode==='menu')try{(document.getElementById('ash-set')).focus({preventScroll:true})}catch(e){}}

/* --- клавиатура: пока виден слой, игра её не получает (перехват до обработчиков игры) --- */
addEventListener('keydown',e=>{
 if(F.mode==='hidden'){if(e.repeat&&performance.now()<F.guard){e.stopImmediatePropagation();e.preventDefault()}return}
 e.stopImmediatePropagation();axInit();
 if(e.code==='Escape'){e.preventDefault();if(F.panelOpen)closePanel();else if(F.mode==='cut')skipCut();return}
 if(F.mode==='cut'){if(e.code==='Space'||e.code==='Enter')e.preventDefault();return}
 if(F.panelOpen)return;
 if(e.code==='ArrowDown'||e.code==='ArrowUp'||e.code==='KeyS'||e.code==='KeyW'){e.preventDefault();const bs=[bNew,bCont,bSet,bAbout];let i=bs.indexOf(document.activeElement);const d=(e.code==='ArrowDown'||e.code==='KeyS')?1:-1;i=i<0?0:(i+d+bs.length)%bs.length;bs[i].focus()}
 else if(e.code==='KeyN'&&!e.repeat){bNew.click()}
},true);
addEventListener('keyup',e=>{if(F.mode!=='hidden')e.stopImmediatePropagation()},true);
root.addEventListener('pointerdown',()=>{axInit()},{passive:true});
['contextmenu','dragstart'].forEach(t=>root.addEventListener(t,e=>e.preventDefault()));

/* --- возврат в главное меню из игры (пауза -> ГЛАВНОЕ МЕНЮ, или конец игры) --- */
setInterval(()=>{if(F.mode==='hidden'&&GSTATE()==='title')showMenu()},60);

startLoop();refresh();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{});
})();
