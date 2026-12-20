// Проверка карт ACT I: достижимость, пересечения, переходы. Запуск: node tools/validate-world.js
const {W2,makeGrid,regWorld,SOLID}=require('../www/js/world.js');
const LOC=[];for(let i=0;i<8;i++)LOC.push({n:'legacy'+i,gw:20,gh:12});
const id=regWorld(LOC),names=Object.keys(id);let errs=0,warns=0;
const E=(m)=>{errs++;console.log('  ОШИБКА:',m)},Wn=(m)=>{warns++;console.log('  предупр.:',m)};
for(const nm of names){
 const L=W2[nm],GW=L.gw,GH=L.gh,g=makeGrid(L);console.log('['+nm+'] '+L.n+' '+GW+'x'+GH);
 const solid=(x,y)=>x<0||y<0||x>=GW||y>=GH||SOLID.includes(g[y][x]);
 // арендные точки
 const root=L._poi[0],seen=new Set([root[1]*GW+root[0]]),q=[root];
 if(solid(...root))E('точка входа в стене '+root);
 while(q.length){const[x,y]=q.pop();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy;if(solid(a,b))continue;const k=b*GW+a;if(seen.has(k))continue;seen.add(k);q.push([a,b])}}
 const ok=(x,y)=>seen.has(y*GW+x),chk=(t,x,y)=>{if(solid(x,y))E(t+' внутри препятствия ('+x+','+y+')');else if(!ok(x,y))E(t+' недостижим ('+x+','+y+')')};
 L.npc.forEach(n=>chk('NPC '+n.id,n.x,n.y));L.ch.forEach(c=>chk('сундук '+c.id,c.x,c.y));L.en.forEach(e=>chk('враг '+e[0],e[1],e[2]));
 L.rd.forEach((r,i)=>chk('читаемое #'+i,r.x,r.y));L.o.forEach((o,i)=>chk('вход здания #'+i,o.x+(o.w>>1),o.y+o.h));
 L._poi.forEach(p=>chk('точка прибытия',p[0],p[1]));
 L.lk.forEach((k,i)=>{for(let y=k.y;y<k.y+k.h;y++)for(let x=k.x;x<k.x+k.w;x++)chk('переход #'+i,x,y);
   if(typeof k.to!=='number'||k.to<0||(k.to>=8&&!LOC[k.to]))E('переход #'+i+' ведёт в никуда');
   else if(k.to>=8){const D=LOC[k.to],DG=makeGrid(D);const dsol=DG[k.ty]&&SOLID.includes(DG[k.ty][k.tx]);if(dsol||!DG[k.ty])E('прибытие #'+i+' в '+D.n+' внутри стены');
     if((D.lk||[]).some(z=>k.tx>=z.x&&k.tx<z.x+z.w&&k.ty>=z.y&&k.ty<z.y+z.h))E('прибытие #'+i+' попадает в переход (зацикливание)');
     if(!(D.lk||[]).some(z=>z.to===id[nm]))Wn('нет обратного перехода из '+D.n);}});
 // пересечения
 const keys=new Set(),dup=(t,x,y)=>{const k=x+','+y;if(keys.has(k))E('два объекта на одной клетке: '+t+' ('+x+','+y+')');keys.add(k)};
 L.npc.forEach(n=>dup('npc',n.x,n.y));L.ch.forEach(c=>dup('сундук',c.x,c.y));L.en.forEach(e=>dup('враг',e[1],e[2]));L.rd.forEach(r=>dup('читаемое',r.x,r.y));
 for(let i=0;i<L.o.length;i++)for(let j=i+1;j<L.o.length;j++){const a=L.o[i],b=L.o[j];if(a.x<b.x+b.w+1&&b.x<a.x+a.w+1&&a.y<b.y+b.h+1&&b.y<a.y+a.h+1)E('здания слишком близко '+i+'/'+j)}
 // доля свободного пространства и недостижимые карманы
 let open=0,unreach=0;for(let y=1;y<GH-1;y++)for(let x=1;x<GW-1;x++)if(!solid(x,y)){open++;if(!ok(x,y))unreach++}
 console.log('  проходимых клеток: '+open+', изолированных карманов: '+unreach+' ('+Math.round(unreach/Math.max(1,open)*100)+'%)');
 // самый большой пустой прямоугольник из травы
 let best=0,bw=0,bh=0;for(let y=1;y<GH-1;y++)for(let x=1;x<GW-1;x++)for(let h=1;y+h<GH-1&&g[y+h-1][x]=='.';h++){let w=0;while(x+w<GW-1&&(()=>{for(let j=0;j<h;j++)if(g[y+j][x+w]!='.')return false;return true})())w++;if(w*h>best){best=w*h;bw=w;bh=h}}
 console.log('  крупнейшая пустая поляна: '+bw+'x'+bh);
 if(bw*bh>110&&!L.in)Wn('слишком большая пустая поляна '+bw+'x'+bh);
}
console.log(errs?('\nИТОГО: ошибок '+errs+', предупреждений '+warns):('\nОК: ошибок нет, предупреждений '+warns));process.exit(errs?1:0);
