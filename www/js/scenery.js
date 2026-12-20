/* ===== ASHES OF THE LAST LIFE — сценография локаций =====
   Подключается ПЕРЕД game.js. Ничего не знает о боёвке и сюжете — только рисует мир:
   · ground()  — текстуры земли: брусчатка, плиты, колеи, цветы, грибы, камыш, руны, пятна травы
   · obj()     — спрайты деталей: забор f, бочки B, фонарь L, колодец W, рунный камень S, надгробие g, кристалл C, пень Y, стог Z
   · light()   — источники света для деталей (используются в lighting())
   · fx()      — туман, лучи света, искры костров поверх мира
   · sub       — подзаголовки названий локаций
   Все функции зовут глобальные помощники игры (mk, R, behindA, g, tm) только в момент вызова. */
(function(root){
'use strict';
const PROPS='fBLWSgCYZXVJMNQUKDAEO';
const SC={PROPS};
/* ---------- темы по индексу старых карт ---------- */
const OLD=['meadow','dark','village','ruins','camp','arena','road','town'];
const theme=(L,i)=>L.tsh||OLD[i]||'road';
SC.sub=['Тихий край у начала пути','Здесь солнце не доходит до земли','Деревня, что держится на честном слове','Камни помнят тех, кто их строил','Чужой костёр — чужой закон','Здесь лес выбирает, кто уйдёт',
 'Дорога, по которой больше не ходят','Последний огонь перед дорогой','Дорога, по которой больше не ходят','Печать Вальтерна, но не его отряда','Последний привал перед чащей','Следы ведут только в одну сторону',
 'Не сходи с гати','Платят за молчание','Здесь заканчивается дорога живых','Кто остаётся — забывает','Слишком ровная тишина','Тепло, шумно и пахнет элем','Жар горна и звон молота','Свечи горят, а колокол молчит','Травы сушатся, склянки звенят','Здесь пахнет оружейным маслом'];
/* ---------- цвет ---------- */
const hx=h=>[1,3,5].map(k=>parseInt(h.substr(k,2),16));
const rgb=(r,g,b)=>'#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const sh=(h,f)=>{const c=hx(h);return rgb(c[0]*f,c[1]*f,c[2]*f)};
const mix=(a,b,t)=>{const p=hx(a),q=hx(b);return rgb(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t)};
const rng=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
const cache={};
const spr=(k,w,h,f)=>cache[k]||(cache[k]=mk(w,h,f));
const OL='#10130e';

/* ---------- шум значений для пятен травы ---------- */
function vnoise(seed){const r=rng(seed),P=[];for(let i=0;i<256;i++)P.push(r());
 const f=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),
  a=P[(xi*17+yi*31)&255],b=P[((xi+1)*17+yi*31)&255],c=P[(xi*17+(yi+1)*31)&255],d=P[((xi+1)*17+(yi+1)*31)&255];
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};return f}

/* ===================================================== ЗЕМЛЯ ===================================================== */
/* мелкие детали: x — контекст, (a,b) — пиксель внутри клетки */
const D={
 flower(x,a,b,c){R(x,a,b+3,1,2,'#2a5a2a');R(x,a-1,b+1,3,3,c);R(x,a,b+2,1,1,'#f8e060');R(x,a,b,1,1,sh(c,1.1))},
 tuft(x,a,b,c1,c2){R(x,a,b+1,1,3,c1);R(x,a+1,b,1,4,c2);R(x,a+2,b+2,1,2,c1);R(x,a-1,b+2,1,2,c2)},
 fern(x,a,b,c1,c2){for(let k=0;k<4;k++){R(x,a-k,b+k,1,1,k%2?c1:c2);R(x,a+k,b+k,1,1,k%2?c2:c1)}R(x,a,b,1,5,c1)},
 mush(x,a,b,cap,glow){R(x,a,b+2,2,3,'#d8d0b8');R(x,a-1,b,4,2,cap);R(x,a,b-1,2,1,sh(cap,1.2));R(x,a,b,1,1,'#ffffff80');
  if(glow){x.globalAlpha=.22;R(x,a-3,b-2,8,8,glow);x.globalAlpha=1}},
 pebble(x,a,b,c){R(x,a,b+1,3,2,'#0000003a');R(x,a,b,3,2,c);R(x,a,b,2,1,sh(c,1.35))},
 bone(x,a,b){R(x,a,b,5,1,'#d8d0b8');R(x,a-1,b-1,1,3,'#d8d0b8');R(x,a+5,b-1,1,3,'#d8d0b8');R(x,a+1,b+1,4,1,'#0000002a')},
 skull(x,a,b){R(x,a,b+3,5,1,'#00000040');R(x,a,b,5,4,'#d8d0b8');R(x,a+1,b+1,1,1,'#222');R(x,a+3,b+1,1,1,'#222')},
 leaf(x,a,b,c){R(x,a,b,2,1,c);R(x,a+1,b+1,2,1,sh(c,.8))},
 hay(x,a,b){for(let k=0;k<4;k++)R(x,a+k,b+(k&1),4,1,k%2?'#c8a850':'#a88838')},
 plank(x,a,b){R(x,a,b,7,2,'#5a3e24');R(x,a,b,7,1,'#7a5a34');R(x,a+2,b+1,1,1,'#2a1a10')},
 ash(x,cx,cy,r){x.globalAlpha=.5;for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j)*1.3);R(x,cx-w,cy+j,w*2,1,'#1a1612')}x.globalAlpha=.28;R(x,cx-r,cy-1,r*2,2,'#6a6258');x.globalAlpha=1},
 mud(x,cx,cy,rx,ry,c){x.globalAlpha=.55;for(let j=-ry;j<=ry;j++){const w=Math.floor(rx*Math.sqrt(1-j*j/(ry*ry+.01)));R(x,cx-w,cy+j,w*2+1,1,c)}x.globalAlpha=1},
 puddle(x,cx,cy,rx,ry,sky){D.mud(x,cx,cy,rx,ry,'#1c2a30');x.globalAlpha=.6;for(let j=-ry+1;j<=ry-1;j++){const w=Math.floor((rx-1)*Math.sqrt(1-j*j/(ry*ry+.01)));R(x,cx-w,cy+j,w*2+1,1,sky)}x.globalAlpha=1;R(x,cx-rx+2,cy-1,2,1,'#ffffff90')},
 reed(x,a,b){R(x,a,b+2,1,6,'#3a5a2a');R(x,a+2,b,1,8,'#4a6a30');R(x,a+1,b+3,1,5,'#2e4a24');R(x,a+2,b-1,1,3,'#6a4a28');R(x,a,b+1,1,2,'#6a4a28')},
 lily(x,cx,cy,fl){x.globalAlpha=.95;R(x,cx-2,cy,5,3,'#2e6a3a');R(x,cx-1,cy-1,3,1,'#3e8a48');R(x,cx+1,cy+1,2,1,'#1c3a52');R(x,cx-2,cy+1,1,1,'#1c3a52');x.globalAlpha=1;if(fl){R(x,cx,cy-1,2,2,'#f4e8f0');R(x,cx,cy-1,1,1,'#f080a0')}},
 crack(x,a,b,n,c,r){let p=a,q=b;for(let k=0;k<n;k++){R(x,p,q,1,1,c);const d=r();if(d<.4)p++;else if(d<.8)p--;else q++;q+=1}},
 moss(x,cx,cy,r,rr,c1,c2){for(let k=0;k<r*3;k++){const a=cx+(rr()*r*2-r)|0,b=cy+(rr()*r*1.4-r*.7)|0;R(x,a,b,2,1,rr()<.5?c1:c2);if(rr()<.4)R(x,a+1,b-1,1,1,c2)}},
 sword(x,a,b){R(x,a,b+2,8,1,'#00000040');R(x,a,b,8,1,'#b4bac0');R(x,a,b+1,8,1,'#5e646a');R(x,a-1,b-1,1,3,'#3a2a1c');R(x,a-3,b,2,1,'#6a4a2a');R(x,a+7,b,1,1,'#dfe4e8')},
 shield(x,a,b){R(x,a,b+5,7,1,'#00000040');disc(x,a+3,b+2,3,'#3a2a1c');disc(x,a+3,b+2,2,'#8a2a2a');R(x,a+1,b+2,5,1,'#5a1a1a');R(x,a+3,b,1,5,'#c8c0a8');R(x,a+2,b+1,1,1,'#ffffff60')},
 arrow(x,a,b){R(x,a+1,b+5,3,1,'#00000030');R(x,a,b,1,5,'#6a5a3a');R(x,a-1,b,3,1,'#c8c0a8');R(x,a-1,b+1,3,1,'#9a9078');R(x,a,b+5,1,1,'#aab0b6')},
 scorch(x,cx,cy,r,rr){for(let k=0;k<5;k++){x.globalAlpha=.20;const ox=(rr()*r*.8-r*.4)|0,oy=(rr()*r*.5-r*.25)|0,w=(r*(.6+rr()*.5))|0,h=Math.max(2,(w*.55)|0);for(let j=-h;j<=h;j++){const ww=Math.floor(w*Math.sqrt(1-j*j/(h*h+.01)));R(x,cx+ox-ww,cy+oy+j,ww*2+1,1,'#0c0806')}}
  x.globalAlpha=.5;for(let k=0;k<r;k++)R(x,cx+(rr()*r*1.6-r*.8)|0,cy+(rr()*r*.8-r*.4)|0,2,1,'#1a1410');x.globalAlpha=.25;for(let k=0;k<r;k++)R(x,cx+(rr()*r*1.4-r*.7)|0,cy+(rr()*r*.7-r*.35)|0,1,1,'#8a8278');x.globalAlpha=1},
 glyph(x,cx,cy,c,k){x.globalAlpha=.9;const G=[[[0,0,5,1],[0,0,1,5],[4,0,1,5]],[[2,0,1,6],[0,2,5,1],[0,5,5,1]],[[0,0,5,1],[2,0,1,5],[0,4,5,1]],[[1,0,3,1],[0,1,1,3],[4,1,1,3],[1,4,3,1]]][k&3];
  G.forEach(q=>R(x,cx+q[0],cy+q[1],q[2],q[3],c));x.globalAlpha=.25;R(x,cx-2,cy-2,9,9,c);x.globalAlpha=1}
};

/* брусчатка — улицы заставы, брода, разбитые дороги */
function cobble(x,px,py,base,r){
 R(x,px,py,16,16,sh(base,.62));
 const rows=[[0,5],[5,5],[10,6]];let off=r()*3|0;
 rows.forEach((rw,ri)=>{let a=-(ri%2?4:0)-off%2;while(a<16){const w=5+(r()*4|0),c=sh(base,.88+r()*.3),x0=Math.max(0,a),x1=Math.min(16,a+w-1);
   if(x1>x0){R(x,px+x0,py+rw[0],x1-x0,rw[1]-1,c);R(x,px+x0,py+rw[0],x1-x0,1,sh(base,1.28));R(x,px+x0,py+rw[0]+rw[1]-2,x1-x0,1,sh(base,.72));if(r()<.3)R(x,px+x0+1,py+rw[0]+1,1,1,sh(base,.7))}a+=w}});
 if(r()<.16){const a=px+2+r()*10|0,b=py+3+r()*9|0;R(x,a,b,3,1,'#3a6a3a');R(x,a+1,b-1,1,1,'#5a9a4a')}}
/* плиты — святилище, руины, залы */
function flag(x,px,py,base,r,mossy,gl){
 R(x,px,py,16,16,sh(base,.9));
 const v=sh(base,.96+r()*.14);R(x,px+1,py+1,14,14,v);
 R(x,px,py,16,1,sh(base,1.3));R(x,px,py,1,16,sh(base,1.18));R(x,px,py+15,16,1,sh(base,.55));R(x,px+15,py,1,16,sh(base,.6));
 R(x,px+1,py+1,14,1,sh(base,1.1));
 if(r()<.5){D.crack(x,px+2+r()*10|0,py+2+r()*5|0,5+r()*6|0,sh(base,.45),r)}
 if(r()<.3){R(x,px+(r()*12|0)+1,py+(r()*12|0)+1,2,2,sh(base,1.2));R(x,px+(r()*12|0)+1,py+(r()*12|0)+1,1,1,sh(base,.5))}
 if(mossy&&r()<.3)D.moss(x,px+3+r()*10|0,py+4+r()*8|0,3,r,'#2f5a3a','#4a7a4a')}
/* окружность-руна на земле */
function ringRune(x,cx,cy,rad,col,r){
 const px=cx*16,py=cy*16,ry=rad*16*.82;x.globalAlpha=.16;
 for(let a=0;a<360;a+=3){const t=a*Math.PI/180;R(x,px+Math.cos(t)*rad*16-1,py+Math.sin(t)*ry-1,3,3,col)}
 x.globalAlpha=.55;
 for(let a=0;a<360;a+=3){const t=a*Math.PI/180;R(x,Math.round(px+Math.cos(t)*rad*16),Math.round(py+Math.sin(t)*ry),1,1,col)}
 for(let a=0;a<360;a+=3){const t=a*Math.PI/180,k=rad*16-6;if(a%12==0)R(x,Math.round(px+Math.cos(t)*k),Math.round(py+Math.sin(t)*k*.82),1,1,col)}
 for(let k=0;k<8;k++){const t=k*Math.PI/4+.39,e=rad*16+5;x.globalAlpha=.7;D.glyph(x,Math.round(px+Math.cos(t)*e-2),Math.round(py+Math.sin(t)*e*.82-2),col,k)}
 x.globalAlpha=.3;for(let k=0;k<3;k++){const q=rad*16*(.34+k*.14);for(let a=0;a<360;a+=8){const t=a*Math.PI/180;R(x,Math.round(px+Math.cos(t)*q),Math.round(py+Math.sin(t)*q*.82),1,1,col)}}
 x.globalAlpha=1}

/* ---------- главная функция: дорисовать землю ---------- */
SC.ground=function(x,grid,L,i,GW,GH){
 const th=theme(L,i),r=rng((L.seed||7)*131+17),n1=vnoise((L.seed||7)+5),n2=vnoise((L.seed||7)+91),WW=GW*16,HH=GH*16;
 const isP=c=>c=='p'||c=='=',cl=c=>c=='.'||c=='T'||c=='b'||c=='r';
 const stone=th=='post'||th=='town'||th=='village'?'cob':th=='sanct'||th=='in'||th=='deep'||th=='arena'||th=='ruins'?'flag':'cob';
 const lightG=th=='edge'||th=='meadow'||th=='village'||th=='town'||th=='road'||th=='post'||th=='camp';
 /* 1. камень: брусчатка / плиты поверх старой плоской заливки */
 for(let y=0;y<GH;y++)for(let t=0;t<GW;t++){if(grid[y][t]!='=')continue;const px=t*16,py=y*16;
   if(L.warm){R(x,px,py,16,16,L.c.p);for(let k=0;k<2;k++){R(x,px,py+k*8,16,1,'#00000050');R(x,px,py+k*8+1,16,1,'#ffffff12');R(x,px+((t*5+y*3+k*7)%13)+1,py+k*8+1,1,7,'#00000040')}R(x,px+3+(r()*9|0),py+2+(r()*10|0),2,1,'#00000030')}else if(stone=='flag')flag(x,px,py,L.c.s,r,th!='arena',th=='in'||th=='deep'||th=='sanct');else cobble(x,px,py,L.c.s,r);
   const nb=(dx,dy)=>{const q=grid[y+dy];return q&&q[t+dx]!==undefined&&!isP(q[t+dx])};
   for(let k=0;k<16;k++){if(nb(0,-1)){R(x,px+k,py,1,1,r()<.25?L.c.g2:'#00000055')}if(nb(0,1)){R(x,px+k,py+15,1,1,r()<.25?L.c.g2:'#00000055')}if(nb(-1,0)){R(x,px,py+k,1,1,r()<.25?L.c.g2:'#00000055')}if(nb(1,0)){R(x,px+15,py+k,1,1,r()<.25?L.c.g2:'#00000055')}}}
 /* 2. земля-тропа: колеи, камешки, примятая трава по краю */
 for(let y=0;y<GH;y++)for(let t=0;t<GW;t++){if(grid[y][t]!='p')continue;const px=t*16,py=y*16,g_=(dx,dy)=>{const q=grid[y+dy];return q&&q[t+dx]=='p'};
   const hz=g_(-1,0)&&g_(1,0),vt=g_(0,-1)&&g_(0,1);
   if(hz&&!vt&&(th=='road'||th=='post'||th=='edge'||th=='camp'||th=='village'||th=='town')){x.globalAlpha=.2;if(((t*5+y)%7)!=3){R(x,px,py+(g_(0,-1)?11:5),16,1,'#000');R(x,px,py+(g_(0,-1)?12:6),16,1,'#ffffff')}x.globalAlpha=.16;if(((t*3+y)%5)!=1)R(x,px,py+(g_(0,1)?4:10),16,1,'#000');x.globalAlpha=1}
   else if(vt&&!hz){x.globalAlpha=.2;R(x,px+5,py,1,16,'#000');R(x,px+6,py,1,16,'#fff');R(x,px+11,py,1,16,'#000');x.globalAlpha=1}
   if(r()<.5)D.pebble(x,px+1+r()*12|0,py+1+r()*12|0,sh(L.c.p,.8+r()*.5));
   if(r()<.12)D.leaf(x,px+r()*13|0,py+r()*14|0,th=='dark'||th=='marsh'?'#3a5a2a':'#9a6a30')}
 /* 3. вода: блики, кувшинки, камыш, светящаяся рябь */
 for(let y=0;y<GH;y++)for(let t=0;t<GW;t++){if(grid[y][t]!='~')continue;const px=t*16,py=y*16;
   if(th=='marsh'||th=='edge'){if(r()<.22)D.lily(x,px+4+r()*8|0,py+4+r()*7|0,r()<.3);}
   if(th=='sanct'||th=='in'||th=='deep'){x.globalAlpha=.45;R(x,px+3+(r()*8|0),py+3+(r()*8|0),3,1,L.pc);R(x,px+(r()*10|0)+2,py+(r()*10|0)+2,1,1,'#fff');x.globalAlpha=1}
   else if(r()<.3){R(x,px+2+r()*10|0,py+2+r()*10|0,4,1,'#ffffff30')}
   const up=grid[y-1]&&grid[y-1][t]!='~';if(up&&(th=='marsh'||th=='edge'||th=='road')&&r()<.7)D.reed(x,px+(r()*12|0)+1,py-6)}
 /* 4. макро-пятна травы: светлее/темнее — ломают «клеточность» */
 const w=WW,h=HH,id=x.getImageData(0,0,w,h),d=id.data,tint=hx(L.c.g);
 for(let py=0;py<h;py++){const gy=py>>4;for(let px=0;px<w;px++){const gx=px>>4,c=grid[gy][gx];if(!cl(c)&&c!='G'&&c!='F')continue;
   const k=(py*w+px)*4,v=n1(px/28,py/22)*.65+n2(px/9,py/9)*.35,m=(v-.5)*(th=='deep'||th=='in'?.16:.22);
   const dth=(((px&1)+(py&1)*2+((px>>1)&1)*1)&3)*.004;
   d[k]=Math.max(0,Math.min(255,d[k]*(1+m+dth)));d[k+1]=Math.max(0,Math.min(255,d[k+1]*(1+m*1.05+dth)));d[k+2]=Math.max(0,Math.min(255,d[k+2]*(1+m*.9+dth)));
   if(L.burn){const bt=Math.max(0,1-px/(WW*.8))*L.burn*(.45+1.1*n2(px/13+3,py/11)),a=Math.min(.85,bt);d[k]=d[k]*(1-a)+104*a;d[k+1]=d[k+1]*(1-a)+90*a;d[k+2]=d[k+2]*(1-a)+72*a}}}
 x.putImageData(id,0,0);
 /* 5. россыпь деталей по траве */
 const dens={meadow:{f:.16,t:.22},edge:{f:.1,t:.2,l:.04},village:{f:.05,t:.14,h:.03},dark:{m:.1,fe:.12,l:.07,t:.1},marsh:{m:.05,fe:.08,reed:.1,mud:.1,t:.08},
   road:{t:.1,pb:.12,l:.05,b:.012,ash:.05,sw:.006,sh:.005,ar:.012,sk:.03},post:{t:.08,pb:.14,b:.03,ash:.02},camp:{mud:.14,b:.05,h:.05,ash:.04,pb:.1,pl:.01},town:{t:.06,f:.03,pb:.1,h:.02},
   sanct:{pb:.14,m2:.12,gl:.025,t:.06},in:{pb:.1,gl:.04},deep:{m:.12,gl:.04,t:.05,fe:.08},ruins:{pb:.14,m2:.1,gl:.03,t:.05},arena:{pb:.1,gl:.025,ash:.03}}[th]||{t:.1};
 const gc=['#f4f0e0','#f0d050','#e86a8a','#8ab0ff','#c890e8'],sky=th=='marsh'?'#6a9a88':th=='camp'?'#a06a40':'#6a8aa8';
 for(let y=1;y<GH-1;y++)for(let t=1;t<GW-1;t++){const c=grid[y][t];if(c!='.')continue;const px=t*16,py=y*16,ax=()=>px+2+(r()*11|0),ay=()=>py+2+(r()*10|0);
   if(dens.f&&r()<dens.f){const cx=ax(),cy=ay(),col=gc[r()*5|0];for(let k=0,m=1+(r()*3|0);k<m;k++)D.flower(x,cx+(k*3-3),cy+(r()*3|0),col)}
   if(dens.t&&r()<dens.t)D.tuft(x,ax(),ay(),L.c.g2,sh(L.c.g,1.18));
   if(dens.fe&&r()<dens.fe)D.fern(x,ax(),ay(),sh(L.c.g,.8),sh(L.c.g,1.2));
   if(dens.m&&r()<dens.m)D.mush(x,ax(),ay(),r()<.5?'#c8453a':'#4ad0b0',th=='dark'||th=='deep'||th=='marsh'?(r()<.55?L.pc:null):null);
   if(dens.m2&&r()<dens.m2)D.mush(x,ax(),ay(),'#7a8a9a',null);
   if(dens.reed&&r()<dens.reed)D.reed(x,ax(),ay());
   if(dens.mud&&r()<dens.mud){const cx=ax(),cy=ay();if(r()<.5)D.puddle(x,cx,cy,3+(r()*3|0),2,sky);else D.mud(x,cx,cy,4+(r()*4|0),2,sh(L.c.p,.55))}
   if(dens.pb&&r()<dens.pb)D.pebble(x,ax(),ay(),sh(L.c.s,.8+r()*.4));
   if(dens.l&&r()<dens.l){const lf=L.lf||['#6a5a30','#8a6a30','#4a6a2a'];D.leaf(x,ax(),ay(),lf[r()*lf.length|0])};
   if(dens.b&&r()<dens.b)(r()<.5?D.bone:D.skull)(x,ax(),ay());
   if(dens.h&&r()<dens.h)D.hay(x,ax(),ay());
   if(dens.pl&&r()<dens.pl)D.plank(x,ax(),ay());
   if(dens.ash&&r()<dens.ash)D.ash(x,px+8,py+8,4+(r()*3|0));
   if(dens.sw&&r()<dens.sw)D.sword(x,ax(),ay());
   if(dens.sh&&r()<dens.sh)D.shield(x,ax(),ay());
   if(dens.ar&&r()<dens.ar)D.arrow(x,ax(),ay());
   if(dens.sk&&r()<dens.sk)D.scorch(x,px+8,py+8,5+(r()*4|0),r);
   if(dens.gl&&r()<dens.gl)D.glyph(x,ax(),ay(),L.pc,r()*4|0)}
 /* 6. тёплое пятно вокруг каждого костра */
 for(let y=0;y<GH;y++)for(let t=0;t<GW;t++){if(grid[y][t]!='F')continue;D.ash(x,t*16+8,y*16+12,9);D.mud(x,t*16+8,y*16+12,13,5,'#000000')
   for(let k=0;k<7;k++)D.pebble(x,t*16+8+Math.round(Math.cos(k*.9)*10)-1,y*16+13+Math.round(Math.sin(k*.9)*5),'#6a6a68')}
 /* 6b. большие выжженные пятна от пожаров (L.sc = [[клетка x, клетка y, радиус]]) */
 (L.sc||[]).forEach(a=>{const rr=rng(a[0]*97+a[1]*31+7);D.scorch(x,a[0]*16+8,a[1]*16+8,Math.round(a[2]*7),rr);D.ash(x,a[0]*16+8,a[1]*16+10,Math.round(a[2]*4))});
 /* 7. круглая рунная печать, если у локации она есть */
 if(L.ring)ringRune(x,L.ring[0],L.ring[1],L.ring[2],L.pc,r);
 /* 8. размытая мягкая тень у стен и деревьев-границ */
 x.globalAlpha=.18;for(let t=0;t<GW;t++){R(x,t*16,16,16,3,'#000');R(x,t*16,(GH-1)*16-3,16,3,'#000')}for(let y=0;y<GH;y++){R(x,16,y*16,3,16,'#000');R(x,(GW-1)*16-3,y*16,3,16,'#000')}x.globalAlpha=1;
};

/* ================================================== ДЕТАЛИ-ОБЪЕКТЫ ================================================== */
const WOOD=['#5a3a22','#7a5430','#9a7444','#c09a64'];
function fenceImg(l,r,u,d,pal){return spr('f'+l+r+u+d+pal,16,20,x=>{
  const dk=OL,[w0,w1,w2,w3]=WOOD;
  x.globalAlpha=.3;R(x,l?0:3,17,r?16:13,2,'#000');x.globalAlpha=1;
  const horiz=l||r||!(u||d);
  if(horiz){const x0=l?0:5,x1=r?16:11;
    for(const ry of [5,10]){R(x,x0,ry-1,x1-x0,4,dk);R(x,x0,ry,x1-x0,2,w2);R(x,x0,ry,x1-x0,1,w3);R(x,x0,ry+1,x1-x0,1,w1)}}
  if(u||d){R(x,6,u?0:3,4,d?19:16,dk);R(x,7,u?0:4,2,d?19:15,w2);R(x,7,u?0:4,1,d?19:15,w3)}
  R(x,5,2,6,16,dk);R(x,6,3,4,14,w2);R(x,6,3,1,14,w3);R(x,9,3,1,14,w1);R(x,6,2,4,1,w3);R(x,5,2,1,1,dk);R(x,10,2,1,1,dk)})}
const fx_=(g_,t,y)=>g_[y]&&g_[y][t]=='f';
function barrelImg(v,pal){return spr('B'+v+pal,16,20,x=>{x.globalAlpha=.3;R(x,1,17,14,2,'#000');x.globalAlpha=1;
  const [w0,w1,w2,w3]=WOOD;
  if(v==0){for(let j=0;j<13;j++){const wd=Math.round(11-Math.pow(Math.abs(j-6),2)/7);R(x,8-wd/2-1,4+j,wd+2,1,OL)}
   for(let j=0;j<12;j++){const wd=Math.round(11-Math.pow(Math.abs(j-5.5),2)/7),x0=Math.round(8-wd/2);R(x,x0,5+j,wd,1,w1);R(x,x0,5+j,2,1,w2);R(x,x0+wd-2,5+j,2,1,w0)}
   R(x,3,8,10,1,'#3a3a44');R(x,3,13,10,1,'#3a3a44');R(x,4,4,8,2,w3);R(x,5,4,6,1,'#e0c088')}
  else if(v==1){R(x,1,5,14,13,OL);R(x,2,6,12,11,w1);R(x,2,6,12,2,w3);R(x,2,8,12,1,w0);R(x,2,16,12,1,w0);
   for(let k=0;k<11;k++){R(x,2+k,7+Math.round(k*9/11),2,1,w0);R(x,13-k,7+Math.round(k*9/11),2,1,w0)}R(x,2,6,1,11,w0);R(x,13,6,1,11,w0)}
  else{R(x,1,9,14,9,OL);R(x,2,10,12,7,w1);R(x,2,10,12,1,w3);R(x,7,10,1,7,w0);R(x,3,5,9,5,OL);R(x,4,6,7,3,w2);R(x,4,6,7,1,w3);R(x,4,8,7,1,w0)}})}
function lampImg(pal,pc){return spr('L'+pal,16,36,x=>{x.globalAlpha=.3;R(x,3,33,10,2,'#000');x.globalAlpha=1;
  R(x,6,10,4,24,OL);R(x,7,11,2,22,WOOD[1]);R(x,7,11,1,22,WOOD[2]);R(x,5,31,6,3,OL);R(x,6,31,4,2,'#6a6a68');
  R(x,3,6,10,2,OL);R(x,4,5,8,1,'#3a3a44');R(x,3,7,10,1,'#3a3a44');
  R(x,4,8,8,8,OL);R(x,5,9,6,6,mix('#e8a040',pc,.15));R(x,6,10,4,4,'#fff0b0');R(x,7,8,2,1,'#3a3a44');R(x,7,15,2,1,'#3a3a44');R(x,5,16,6,1,OL);R(x,6,4,4,1,OL);R(x,7,3,2,1,'#3a3a44')})}
function wellImg(pal,s){return spr('W'+pal,16,28,x=>{x.globalAlpha=.3;R(x,0,25,16,3,'#000');x.globalAlpha=1;
  R(x,0,15,16,11,OL);R(x,1,16,14,9,sh(s,1.02));R(x,1,16,14,2,sh(s,1.3));R(x,1,24,14,1,sh(s,.55));
  for(let k=0;k<4;k++){R(x,2+k*4,18+(k&1)*3,3,1,sh(s,.6));R(x,2+k*4,19+(k&1)*3,1,3,sh(s,.6))}
  R(x,2,13,12,4,OL);R(x,3,14,10,2,'#1c3a50');R(x,4,14,5,1,'#4a7a9a');
  R(x,1,3,3,18,OL);R(x,12,3,3,18,OL);R(x,2,4,1,16,WOOD[2]);R(x,13,4,1,16,WOOD[2]);R(x,2,4,2,15,WOOD[1]);R(x,12,4,2,15,WOOD[1]);
  R(x,0,2,16,3,OL);R(x,1,3,14,1,WOOD[3]);R(x,1,4,14,1,WOOD[1]);R(x,2,0,12,3,OL);R(x,3,1,10,2,WOOD[0]);R(x,3,1,10,1,WOOD[1]);R(x,7,5,1,8,'#c8b080');R(x,6,12,3,3,OL);R(x,7,12,1,2,WOOD[2])})}
function stoneImg(pal,s){return spr('S'+pal,16,38,x=>{x.globalAlpha=.32;R(x,1,35,14,3,'#000');x.globalAlpha=1;
  const w=[3,5,6,7,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,11,11,11,11];
  w.forEach((wd,j)=>{const y=2+j,x0=Math.round(8-wd/2+Math.sin(j*.5)*.8);R(x,x0-1,y,wd+2,1,OL);R(x,x0,y,wd,1,sh(s,.94));R(x,x0,y,2,1,sh(s,1.3));R(x,x0+wd-2,y,2,1,sh(s,.65))});
  for(let k=0;k<6;k++)R(x,3+(k*5)%9,6+k*5,2,1,sh(s,.55));R(x,3,32,2,2,'#3a6a3a');R(x,10,33,3,1,'#4a7a4a');R(x,5,33,5,1,'#2f5a30')})}
function graveImg(v,pal,s){return spr('g'+v+pal,16,22,x=>{x.globalAlpha=.3;R(x,2,19,12,2,'#000');x.globalAlpha=1;
  if(v==0){R(x,6,3,4,18,OL);R(x,2,7,12,4,OL);R(x,7,4,2,16,sh(s,1.1));R(x,3,8,10,2,sh(s,1.1));R(x,7,4,1,16,sh(s,1.4));R(x,3,8,10,1,sh(s,1.4))}
  else{R(x,3,6,10,14,OL);R(x,4,5,8,1,OL);R(x,5,4,6,1,OL);R(x,4,6,8,13,sh(s,1.0));R(x,5,5,6,1,sh(s,1.0));R(x,4,6,2,13,sh(s,1.3));R(x,7,9,2,5,sh(s,.6));R(x,6,10,4,1,sh(s,.6))}
  R(x,2,19,12,2,'#2a4a2a');R(x,3,18,3,1,'#3a6a3a');R(x,10,19,3,1,'#4a7a4a')})}
function crystalImg(pal,pc){return spr('C'+pal,16,30,x=>{x.globalAlpha=.3;R(x,1,27,14,3,'#000');x.globalAlpha=1;
  const sh1=(cx,top,bot,wd)=>{for(let j=top;j<=bot;j++){const t=(j-top)/(bot-top),w=Math.max(1,Math.round(wd*(t<.35?t/.35:1-(t-.35)*.35)));R(x,cx-w/2-1,j,w+2,1,OL);}
    for(let j=top;j<=bot;j++){const t=(j-top)/(bot-top),w=Math.max(1,Math.round(wd*(t<.35?t/.35:1-(t-.35)*.35))),x0=Math.round(cx-w/2);R(x,x0,j,w,1,sh(pc,.7+t*.3));R(x,x0,j,Math.max(1,w>>1),1,sh(pc,1.15+t*.2))}};
  sh1(5,8,27,5);sh1(11,5,27,6);sh1(8,0,26,7);R(x,7,3,1,8,'#ffffffa0');R(x,3,6,1,5,'#ffffff60');R(x,3,27,10,1,'#1a1a2a')})}
function stumpImg(v,pal){return spr('Y'+v+pal,16,16,x=>{x.globalAlpha=.3;R(x,1,13,14,2,'#000');x.globalAlpha=1;const [w0,w1,w2,w3]=WOOD;
  if(v==0){R(x,3,3,10,11,OL);R(x,4,6,8,7,w1);R(x,4,6,2,7,w2);R(x,10,6,2,7,w0);R(x,3,2,10,3,OL);R(x,4,3,8,2,w3);R(x,6,3,4,1,w1);R(x,2,12,3,2,OL);R(x,11,12,3,2,OL);R(x,3,12,2,1,w1)}
  else{R(x,0,6,16,8,OL);R(x,1,7,14,6,w1);R(x,1,7,14,2,w2);R(x,1,12,14,1,w0);R(x,0,6,2,8,OL);R(x,1,7,2,6,w3);R(x,2,9,1,2,w0);R(x,2,8,1,1,'#e0c088');R(x,6,10,6,1,'#3a6a3a')}})}
function hayImg(pal){return spr('Z'+pal,16,18,x=>{x.globalAlpha=.3;R(x,0,15,16,3,'#000');x.globalAlpha=1;
  for(let j=0;j<14;j++){const wd=Math.round(16-Math.pow(13-j,2)/13),x0=8-(wd>>1);R(x,x0-1,3+j,wd+2,1,OL)}
  for(let j=0;j<13;j++){const wd=Math.round(16-Math.pow(13-j,2)/13),x0=8-(wd>>1);R(x,x0,3+j,wd,1,j&1?'#c8a850':'#d8b860');R(x,x0,3+j,2,1,'#e8c870');R(x,x0+wd-2,3+j,2,1,'#a88838')}
  R(x,3,8,10,1,'#8a6a28');R(x,2,12,12,1,'#8a6a28');R(x,7,2,2,2,'#e8c870')})}


function wagonImg(v,pal){return spr('X'+v+pal,34,32,x=>{x.globalAlpha=.32;R(x,1,28,32,3,'#000');x.globalAlpha=1;
  const [w0,w1,w2,w3]=WOOD,CH='#241a14',CH2='#3a2e26';
  const wheel=(cx,cy,rad,broken)=>{disc(x,cx,cy,rad+1,OL);disc(x,cx,cy,rad,sh(w1,.9));disc(x,cx,cy,rad-2,OL);R(x,cx-rad+1,cy,rad*2-1,1,w2);R(x,cx,cy-rad+1,1,rad*2-1,w2);R(x,cx-2,cy-2,5,5,w0);R(x,cx-1,cy-1,3,3,OL);R(x,cx,cy,1,1,'#8a8e94');
    if(broken){x.globalCompositeOperation='destination-out';x.fillRect(cx-rad-1,cy-rad-1,rad+1,rad-1);x.fillRect(cx+1,cy-rad-1,rad+1,3);x.globalCompositeOperation='source-over'}};
  if(v==0){/* повозка с обгоревшим тентом */
    R(x,2,12,29,9,OL);R(x,3,13,27,7,w1);R(x,3,13,27,1,w3);R(x,3,16,27,1,w0);R(x,3,19,27,1,w0);for(let k=0;k<5;k++)R(x,5+k*6,13,1,7,w0);
    R(x,29,19,5,2,OL);R(x,29,19,4,1,w2);
    for(let k=0;k<4;k++){const rx=6+k*7;R(x,rx,3,2,10,OL);R(x,rx,3,1,10,CH2)}R(x,5,2,23,2,OL);R(x,6,2,21,1,CH2);
    R(x,8,4,6,8,'#6a5a46');R(x,9,5,3,4,'#0c0806');R(x,8,4,6,1,'#8a7a62');R(x,21,6,5,6,'#5a4a38');R(x,22,7,2,3,'#0c0806');
    wheel(9,23,6,0);wheel(25,23,6,1);R(x,13,10,5,3,w2);R(x,14,10,3,1,w3)}
  else if(v==1){/* накренилась: переднее колесо сорвано, кузов лёг на ось */
    R(x,1,14,30,9,OL);R(x,2,15,28,7,w1);R(x,2,15,28,1,w3);R(x,2,19,28,1,w0);R(x,2,22,28,1,CH);for(let k=0;k<5;k++)R(x,4+k*6,15,1,7,w0);
    R(x,29,22,5,2,OL);R(x,29,22,4,1,w2);
    wheel(8,24,6,0);R(x,19,24,12,3,OL);R(x,20,25,10,1,CH2);
    R(x,12,10,6,5,OL);R(x,13,11,4,3,w2);R(x,13,11,4,1,w3);R(x,21,11,5,4,OL);R(x,22,12,3,2,w1);
    R(x,26,26,4,1,w0);R(x,3,26,3,2,OL);R(x,4,26,2,1,w2)}
  else{/* перевёрнута: колёса кверху */
    R(x,1,15,30,9,OL);R(x,2,16,28,7,sh(w1,.85));R(x,2,16,28,1,w2);R(x,2,22,28,1,CH);for(let k=0;k<5;k++)R(x,4+k*6,16,1,7,w0);
    wheel(9,10,6,0);wheel(24,12,6,1);R(x,3,24,26,2,OL);R(x,5,24,6,1,'#6a5a46');R(x,20,25,9,1,'#6a5a46');
    R(x,29,18,5,2,OL);R(x,29,18,4,1,w2);R(x,1,26,5,2,OL);R(x,2,26,3,1,w1)}
  for(let k=0;k<6;k++){x.globalAlpha=.55;R(x,3+((k*13)%26),((k*7)%5)+13,2,1,CH);x.globalAlpha=1}})}
function standardImg(v,pal){return spr('V'+v+pal,16,38,x=>{x.globalAlpha=.3;R(x,3,35,10,2,'#000');x.globalAlpha=1;
  R(x,6,3,4,33,OL);R(x,7,4,2,31,WOOD[1]);R(x,7,4,1,31,WOOD[2]);R(x,4,33,8,3,OL);R(x,5,33,6,2,'#5a564e');R(x,9,33,2,1,'#3a6a3a');
  if(v==2){R(x,4,0,8,6,OL);R(x,5,1,6,4,'#8a8e94');R(x,5,1,6,1,'#c8ccd0');R(x,6,4,4,1,'#2a2e34');R(x,7,5,2,1,OL)}
  else{R(x,6,0,4,6,OL);R(x,7,0,2,5,'#aab0b6');R(x,7,0,1,5,'#e0e4e8');R(x,5,6,6,1,OL);R(x,6,6,4,1,'#6a4a2a')}})}
function logImg(v,pal){return spr('J'+v+pal,16,18,x=>{x.globalAlpha=.3;R(x,0,14,16,3,'#000');x.globalAlpha=1;const CH='#241a14',CH2='#3a2e26',CH3='#4e4036';
  if(v==0){R(x,0,6,16,9,OL);R(x,1,7,14,7,CH);R(x,1,7,14,2,CH2);R(x,1,7,14,1,CH3);R(x,0,6,3,9,OL);R(x,1,7,2,7,CH3);R(x,2,9,1,3,'#0c0806');
    R(x,6,8,1,1,'#d8581c');R(x,11,11,1,1,'#a83a10');R(x,9,12,1,1,'#d8581c');R(x,4,5,3,2,OL);R(x,5,4,1,2,CH2)}
  else{R(x,0,9,16,6,OL);R(x,1,10,14,4,CH);R(x,1,10,14,1,CH2);R(x,2,3,11,7,OL);R(x,3,4,9,5,CH);R(x,3,4,9,1,CH2);R(x,10,5,1,1,'#d8581c');R(x,5,11,1,1,'#a83a10');R(x,2,8,3,3,OL);R(x,2,9,2,1,CH3)}})}


/* ---------- мебель интерьеров ---------- */
function furnImg(c){return spr('F'+c,16,24,x=>{const W1='#3a2614',W2='#6a4a2a',W3='#8a6234',W4='#a47a44',W5='#c49a5a';
 if(c=='M'){R(x,2,12,12,1,'#0004');R(x,2,10,12,5,W4);R(x,2,10,12,1,W5);R(x,3,15,2,7,W1);R(x,11,15,2,7,W1);R(x,6,7,3,3,'#d8d0b8');R(x,6,7,3,1,'#fff')}
 else if(c=='E'){R(x,1,13,14,4,W2);R(x,1,13,14,1,W3);R(x,2,17,2,5,W1);R(x,12,17,2,5,W1);R(x,1,8,14,4,W1);R(x,1,8,14,1,W2)}
 else if(c=='N'){R(x,0,11,16,13,W2);R(x,0,9,16,3,W4);R(x,0,9,16,1,W5);for(let i=0;i<4;i++)R(x,i*4+1,13,2,9,W3);R(x,0,22,16,2,W1);R(x,10,5,3,4,'#d8d0b8');R(x,3,6,2,3,'#8a5a2a')}
 else if(c=='K'){R(x,1,0,14,24,W1);R(x,2,1,12,22,W2);for(let k=0;k<3;k++){R(x,2,7+k*7,12,1,W4);R(x,3,2+k*7,2,5,['#7a2e3a','#3a6a4a','#c0a040'][k]);R(x,6,3+k*7,2,4,'#5a7a9a');R(x,9,2+k*7,3,5,'#8a6234');R(x,12,4+k*7,1,3,'#d8d0b8')}}
 else if(c=='Q'){R(x,0,0,16,24,'#5a5a62');for(let j=0;j<5;j++)R(x,0,j*5,16,1,'#44444c');R(x,2,8,12,16,'#1a1210');R(x,3,9,10,15,'#0a0606');R(x,3,21,10,3,W1);R(x,4,20,8,2,'#5a3a1e')}
 else if(c=='U'){R(x,3,14,10,10,W1);R(x,4,14,8,10,W2);R(x,2,10,12,5,'#4a4a54');R(x,2,10,12,1,'#8a8a94');R(x,12,11,4,2,'#4a4a54');R(x,1,24-2,14,2,'#0004')}
 else if(c=='D'){R(x,0,10,16,13,W2);R(x,0,8,16,3,W4);R(x,1,11,14,9,'#7a2e3a');R(x,1,11,14,2,'#9a4a52');R(x,1,9,5,4,'#e8e0d0');R(x,0,21,2,3,W1);R(x,14,21,2,3,W1)}
 else if(c=='A'){R(x,0,8,16,16,'#7a7a84');R(x,0,8,16,2,'#a0a0aa');R(x,1,10,14,4,'#8a2c34');R(x,1,10,14,1,'#b04a52');R(x,3,3,2,5,'#f0e8c8');R(x,11,3,2,5,'#f0e8c8');R(x,6,12,4,4,'#d8b858')}
 else if(c=='O'){R(x,1,0,14,24,W1);R(x,2,1,12,22,'#4a3a22');R(x,2,10,12,1,W4);for(let k=0;k<3;k++){R(x,3+k*4,2,3,8,['#4a7a3a','#7a5a8a','#6a8a3a'][k]);R(x,3+k*4,2,3,1,'#2a4a2a')}R(x,3,12,3,5,'#8ab0c0');R(x,7,13,3,4,'#c08a4a');R(x,11,12,2,5,'#7a9a5a')}})}

/* вернуть объект для сортировки по глубине; t,y — клетка */
SC.obj=function(c,t,y,i,grid,L){
 const by=y*16+16,px=t*16,pal=i+'_',s=L.c.s,pc=L.pc||'#8ad0ff',th=theme(L,i),rnd_=(t*7+y*13+i)%9;
 const alpha=(o,dx,dy,w,h,fn)=>{const a=behindA(o,dx,dy,w,h,by);if(a<.99)g.globalAlpha=a;fn();g.globalAlpha=1};
 let o={y:by-2};
 if(c=='f'){const l=fx_(grid,t-1,y),r=fx_(grid,t+1,y),u=fx_(grid,t,y-1),d=fx_(grid,t,y+1),im=fenceImg(l,r,u,d,i);o.f=()=>g.drawImage(im,px,by-18)}
 else if(c=='B'){const im=barrelImg(rnd_%3,pal);o.y=by-3;o.f=()=>g.drawImage(im,px,by-18)}
 else if(c=='L'){const im=lampImg(pal,pc),warm=th=='dark'||th=='marsh'||th=='deep'||th=='sanct'||(th=='in'&&!L.warm)?'#b8f0d0':'#ffb850';
   o.y=by-2;o.f=()=>alpha(o,px,by-34,16,34,()=>{g.drawImage(im,px,by-34);const fl=.5+.5*Math.sin(tm*9+t*3+y),gl=.12+.05*fl;
    g.globalAlpha=Math.min(1,gl+.05);R(g,px+1,by-30,14,14,warm);g.globalAlpha=gl*.7;R(g,px-3,by-34,22,22,warm);g.globalAlpha=1;R(g,px+6,by-26,4,3,'#fff8d0');R(g,px+7,by-27+(fl>.6?0:1),2,1,'#ffe090')})}
 else if(c=='W'){const im=wellImg(pal,s);o.y=by-4;o.f=()=>alpha(o,px,by-26,16,26,()=>g.drawImage(im,px,by-26))}
 else if(c=='S'){const im=stoneImg(pal,s);o.y=by-2;o.f=()=>alpha(o,px,by-36,16,36,()=>{g.drawImage(im,px,by-36);const p=.5+.5*Math.sin(tm*1.6+t+y*2);
    const gc=th=='sanct'||th=='in'||th=='deep'||th=='dark'||th=='marsh';if(gc){g.globalAlpha=.25+.55*p;D.glyph(g,px+5,by-26,pc,t+y);g.globalAlpha=1}})}
 else if(c=='g'){const im=graveImg(rnd_%2,pal,s);o.y=by-3;o.f=()=>g.drawImage(im,px,by-20)}
 else if(c=='C'){const im=crystalImg(pal,pc);o.y=by-2;o.f=()=>alpha(o,px,by-28,16,28,()=>{g.drawImage(im,px,by-28);const p=.5+.5*Math.sin(tm*2.2+t*1.7+y);
    g.globalAlpha=.1+.12*p;R(g,px-4,by-30,24,28,pc);g.globalAlpha=.55+.4*p;R(g,px+7,by-24,2,3,'#fff');g.globalAlpha=1})}
 else if(c=='Y'){const im=stumpImg(rnd_%2,pal);o.y=by-3;o.f=()=>g.drawImage(im,px,by-14)}
 else if(c=='Z'){const im=hayImg(pal);o.y=by-3;o.f=()=>g.drawImage(im,px,by-16)}

 else if('MNQUKDAEO'.includes(c)){const im=furnImg(c);o.y=by-3;o.f=()=>{g.drawImage(im,px,by-24);
   if(c=='Q'||c=='U'){const q=.5+.5*Math.sin(tm*11+t),fr=c=='Q'?[px+6,by-12]:[px+10,by-14];g.globalAlpha=.2+.12*q;R(g,fr[0]-8,fr[1]-8,22,22,'#ff7a20');g.globalAlpha=.8;if(c=='Q'){R(g,px+5,by-7-q*3,6,5+q*3,'#ff9a30');R(g,px+7,by-6-q*2,3,4+q*2,'#ffe080')}else R(g,px+12,by-12-q*2,2,2,'#ffe080');g.globalAlpha=1}
   if(c=='A'){const q=.5+.5*Math.sin(tm*8+t);R(g,px+3,by-23-(q>.6?1:0),2,2,'#ffe080');R(g,px+11,by-23-(q>.4?1:0),2,2,'#ffe080')}}}
 else if(c=='X'){const wl=grid[y]&&grid[y][t-1]=='X',wr=grid[y]&&grid[y][t+1]=='X';
   if(wl){o.y=by-3;o.f=()=>{}}
   else{const im=wagonImg(rnd_%3,pal);o.y=by-3;o.f=()=>alpha(o,px,by-30,wr?34:17,30,()=>g.drawImage(im,wr?0:0,0,wr?34:17,32,px,by-30,wr?34:17,32))}}
 else if(c=='V'){const v=rnd_%3,im=standardImg(v,pal);o.y=by-2;o.f=()=>alpha(o,px,by-36,16,36,()=>{g.drawImage(im,px,by-36);
    if(v==1){for(let k=0;k<9;k++){const w=Math.sin(tm*3.2+k*.55+t)*1.3;R(g,px+10+k,by-34+Math.round(w)+(k>>2),1,8-(k>>1),k<6?'#8a2a2a':'#4a1414');if(k<4)R(g,px+10+k,by-34+Math.round(w)+(k>>2),1,1,'#b04a3a')}R(g,px+10,by-27,3,1,OL)}})}
 else if(c=='J'){const im=logImg(rnd_%2,pal);o.y=by-3;o.f=()=>{g.drawImage(im,px,by-16);if(((tm*.8+t*.37+y*.21)%1)<.35){g.globalAlpha=.55;R(g,px+5+((t*5+y)%6),by-13-Math.round(((tm*.8+t*.37+y*.21)%1)*6),1,1,'#e86a24');g.globalAlpha=1}}}
 return o};

/* источники света для lighting(): [x,y,радиус] в мировых координатах */
SC.light=function(L,i){const o=[];(L.x||[]).forEach(a=>{const c=a[2],cx=a[0]*16+8,cy=a[1]*16+8;
  if(c=='L')o.push([cx,cy-12,74]);else if(c=='C')o.push([cx,cy-8,46]);else if(c=='S'&&['sanct','in','deep','dark','marsh'].includes(theme(L,i)))o.push([cx,cy-10,28])});return o};

/* ================================================== ПОВЕРХ МИРА ================================================== */
let fogI=null,fogK='',crowL=null,crowS=[],crowT=0;
function fogImg(col){if(fogK==col&&fogI)return fogI;fogK=col;const c=hx(col);fogI=mk(256,56,x=>{const r=rng(3);for(let k=0;k<26;k++){const cx=r()*256,cy=10+r()*36,rr=14+r()*22;for(let q=rr;q>2;q-=3){x.globalAlpha=.055;x.fillStyle=col;x.beginPath();x.ellipse(cx,cy,q*1.9,q*.62,0,0,6.283);x.fill()}}x.globalAlpha=1});return fogI}
SC.fx=function(L,i,camX,camY,W,H){
 const th=theme(L,i),fog={marsh:'#a8e0c8',deep:'#b898f0',dark:'#9ac8b0',sanct:'#a0c8ff',in:'#90b0e0',ruins:'#a0c0e0',arena:'#a888d8'}[th];
 if(fog){const im=fogImg(fog),k=th=='marsh'||th=='deep'?1:.7;g.globalAlpha=.5*k;
  for(let n=0;n<3;n++){const sp=5+n*3.4,xx=((tm*sp+n*140)%(W+256))-256,yy=H*.35+n*H*.22+Math.sin(tm*.3+n)*8;g.drawImage(im,Math.round(xx),Math.round(yy),256,56);g.drawImage(im,Math.round(xx-W-256),Math.round(yy+20),256,56)}g.globalAlpha=1}
 else if(['edge','meadow','village','town','road','post'].includes(th)){const a=.05+.018*Math.sin(tm*.5);g.fillStyle='#fff4c8';
  for(let n=0;n<3;n++){g.globalAlpha=a*(n==1?1.4:1);const x0=30+n*110+Math.sin(tm*.2+n)*6;g.beginPath();g.moveTo(x0,0);g.lineTo(x0+34,0);g.lineTo(x0+34-70,H);g.lineTo(x0-26-70,H);g.closePath();g.fill()}g.globalAlpha=1}
 /* искры над кострами и жаровнями */
 (L.x||[]).forEach(a=>{if(a[2]!='F')return;const wx=a[0]*16+8-camX,wy=a[1]*16+6-camY;if(wx<-20||wx>W+20||wy<-40||wy>H+20)return;
  for(let k=0;k<5;k++){const ph=((tm*.55+k*.21+a[0]*.13)%1),sx=wx+Math.sin(tm*2+k*2.1+a[1])*5*ph,sy=wy-4-ph*38;g.globalAlpha=(1-ph)*.9;R(g,Math.round(sx),Math.round(sy),1,ph<.5?2:1,k%2?'#ffb040':'#ff7020')}g.globalAlpha=1});

 /* дорога войны: ветер гонит пепел, на обломках сидят вороны и взлетают, когда подходишь */
 if(th=='road'){
  for(let k=0;k<46;k++){const sp=11+(k%6)*3.2,xx=((k*53+tm*sp)%(W+30))-15,yy=((k*37+tm*(2.5+k%4)+Math.sin(tm*.7+k)*7)%(H+10))-5;
   g.globalAlpha=.26+.34*((k*7)%5)/5;R(g,Math.round(xx),Math.round(yy),k%5==0?2:1,1,k%3?'#a49c90':'#2a2420')}
  for(let k=0;k<3;k++){const xx=((tm*34+k*130)%(W+90))-60,yy=H*(.25+.25*k)+Math.sin(tm*.6+k*2)*10;g.globalAlpha=.07;R(g,Math.round(xx),Math.round(yy),44,1,'#cfc6b8')}
  g.globalAlpha=1;
  if(L!==crowL){crowL=L;crowT=tm;crowS=(L.crows||[]).map((a,k)=>({x:a[0]*16+8,y:a[1]*16+(a[2]==null?13:a[2]),k,st:0,vx:0,vy:0,h:0}))}
  const dt_=Math.min(.1,Math.max(0,tm-crowT));crowT=tm;
  crowS.forEach(c=>{if(c.st==2)return;
   if(c.st==0&&typeof P!=='undefined'&&P&&Math.hypot(P.x-c.x,(P.y-c.y)*1.3)<46){c.st=1;c.vx=(c.x>P.x?1:-1)*(30+(c.k%3)*9);c.vy=-(26+(c.k%4)*6);try{sfx(250+c.k*23,.14,'sawtooth',.02)}catch(e){}}
   if(c.st==1){c.x+=c.vx*dt_;c.y+=c.vy*dt_;c.vy-=6*dt_;if(c.y<camY-30||c.x<camX-40||c.x>camX+W+40){c.st=2;return}}
   const sx=Math.round(c.x-camX),sy=Math.round(c.y-camY);if(sx<-10||sx>W+10||sy<-12||sy>H+10)return;
   const C='#14110f';
   if(c.st==0){const peck=((tm*.45+c.k*.37)%1)<.12?1:0;g.globalAlpha=.3;R(g,sx-3,sy,7,1,'#000');g.globalAlpha=1;R(g,sx-2,sy-4,5,3,C);R(g,sx-4,sy-3,2,1,C);R(g,sx+2,sy-5+peck,2,2,C);R(g,sx+4,sy-4+peck,1,1,'#6a5a3a');R(g,sx-1,sy-1,1,1,'#2a2420');R(g,sx+1,sy-1,1,1,'#2a2420');R(g,sx+3,sy-5+peck,1,1,'#7a7a70')}
   else{const up=Math.sin(tm*22+c.k)>0;R(g,sx-1,sy-2,3,2,C);R(g,sx+2,sy-2,2,1,C);R(g,sx+4,sy-2,1,1,'#6a5a3a');if(up){R(g,sx-3,sy-4,3,1,C);R(g,sx-4,sy-5,1,1,C);R(g,sx+1,sy-4,3,1,C)}else{R(g,sx-3,sy-1,3,1,C);R(g,sx-4,sy,1,1,C);R(g,sx+1,sy-1,3,1,C)}}})
 }
 /* светляки у тёмных тем */
 if(th=='dark'||th=='deep'||th=='marsh'){for(let k=0;k<9;k++){const ph=k*1.7,xx=(k*37+Math.sin(tm*.4+ph)*22+tm*3*(k%2?1:-1)+W*4)%W,yy=(k*53%H)+Math.cos(tm*.5+ph)*10,a=.35+.65*Math.abs(Math.sin(tm*1.3+ph));g.globalAlpha=a*.35;R(g,Math.round(xx)-2,Math.round(yy)-2,5,5,L.pc);g.globalAlpha=a;R(g,Math.round(xx),Math.round(yy),1,1,'#fff');g.globalAlpha=1}}
};
root.SCN=SC;
})(typeof window!=='undefined'?window:globalThis);
