'use strict';
const tcv=document.getElementById('tx'),tg=tcv.getContext('2d'),cv=document.getElementById('c'),g=cv.getContext('2d'),W=320,H=192,T=16;
cv.width=W;cv.height=H;
const K={},PR={};
addEventListener('keydown',e=>{if(!K[e.code])PR[e.code]=1;K[e.code]=1;AU();if(e.code.startsWith('Arrow')||e.code=='Space')e.preventDefault()});
addEventListener('keyup',e=>K[e.code]=0);
document.querySelectorAll('.b').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();K[k]=1;PR[k]=1;AU()});['pointerup','pointerleave','pointercancel'].forEach(t=>b.addEventListener(t,()=>K[k]=0))});

(function(){
const M={Space:['.....###','....####','...####.','..####..','#.###...','.###....','.##.....','##.#....'],
ShiftLeft:['........','##..##..','.##..##.','..##..##','..##..##','.##..##.','##..##..','........'],
KeyE:['########','#......#','#.#.#..#','#......#','########','..##....','.##.....','.#......'],
KeyI:['..####..','.#....#.','..####..','.######.','########','########','########','.######.'],
KeyP:['........','.##..##.','.##..##.','.##..##.','.##..##.','.##..##.','.##..##.','........'],
KeyQ:['...##...','...##...','..####..','.######.','########','########','########','.######.']};
function px(m,c){return '<svg viewBox="0 0 8 8" shape-rendering="crispEdges" fill="'+(c||'#fff')+'">'+m.map((r,y)=>[...r].map((ch,x)=>ch=='#'?'<rect x="'+x+'" y="'+y+'" width="1" height="1"/>':'').join('')).join('')+'</svg>'}
document.querySelectorAll('.b').forEach(b=>{b.querySelector('.f').innerHTML=px(M[b.dataset.k],'#fff');
const on=()=>b.classList.add('on'),off=()=>b.classList.remove('on');b.addEventListener('pointerdown',on);['pointerup','pointerleave','pointercancel'].forEach(t=>b.addEventListener(t,off))});
const up=['...##...','..####..','.######.','########','........','........','........','........'];
const rot={u:0,r:90,d:180,l:270};
document.querySelectorAll('.ar').forEach(a=>{a.innerHTML=px(up,'#c9d3a8');a.firstChild.style.transform='rotate('+rot[a.dataset.a]+'deg)'});
const js=document.getElementById('js'),kn=document.getElementById('kn'),R=40;let jid=null;
function sk(k,v){if(v&&!K[k])PR[k]=1;K[k]=v?1:0}
function jm(e){const r=js.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,m=Math.min(d,R);
kn.style.transform='translate('+Math.round(dx/d*m/4)*4+'px,'+Math.round(dy/d*m/4)*4+'px)';
const on=d>R*.35,nx=dx/d,ny=dy/d;sk('ArrowRight',on&&nx>.38);sk('ArrowLeft',on&&nx<-.38);sk('ArrowDown',on&&ny>.38);sk('ArrowUp',on&&ny<-.38)}
function jr(){jid=null;kn.style.transform='';['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].forEach(k=>K[k]=0)}
js.addEventListener('pointerdown',e=>{e.preventDefault();if(jid!==null)return;jid=e.pointerId;try{js.setPointerCapture(jid)}catch(_){}AU();jm(e)});
js.addEventListener('pointermove',e=>{if(e.pointerId===jid)jm(e)});
['pointerup','pointercancel','lostpointercapture'].forEach(t=>js.addEventListener(t,e=>{if(e.pointerId===jid)jr()}));
window.jsReset=jr;
})();
let ht=6,htl=0,rbdT=0,rbdN=0,rbdPend=0,rbdBuf=null;
let AC;function AU(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();ldRBD()}catch(e){}}else if(AC.state=='suspended')AC.resume()}
function ldRBD(){try{const b=atob(RBD64),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);AC.decodeAudioData(u.buffer,x=>{rbdBuf=x},()=>{})}catch(e){}}
function rbdSnd(){if(mute||!AC||!rbdBuf)return;try{if(AC.state=='suspended')AC.resume();const s=AC.createBufferSource(),gn=AC.createGain();s.buffer=rbdBuf;gn.gain.value=.85;s.connect(gn);gn.connect(AC.destination);s.start();nt=AC.currentTime+rbdBuf.duration+.3}catch(e){}}
function sfx(f,d,t,vv){if(!AC||mute)return;try{const o=AC.createOscillator(),v=AC.createGain();o.type=t||'square';o.frequency.value=f;v.gain.value=vv||.05;v.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(v);v.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
/* фоновая музыка: процедурный эмбиент, зависит от локации */
let nt=0;function music(){if(!AC||AC.currentTime<nt)return;const boss=loc==5&&S!='title',dk=LOC[loc].dk,sc=boss?[110,123,131,165,147]:[220,247,262,330,392,440,523],f=sc[Math.random()*sc.length|0]*(dk>.3&&!boss?.5:1);sfx(f,boss?1:2.4,'sine',boss?.05:.03);if(!boss&&Math.random()<.4)sfx(f*1.5,2,'triangle',.015);nt=AC.currentTime+(boss?.5:1+Math.random()*1.3)}
const rnd=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return c};
const R=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h)};
const disc=(x,cx,cy,r,c)=>{x.fillStyle=c;for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j+r*.6));x.fillRect(cx-w,cy+j,w*2+1,1)}};
/* ---------- данные ---------- */
const LOC=[
{n:'Лесная поляна',seed:11,d:[.07,.05,.02],c:{g:'#4f8f3c',g2:'#448234',p:'#b09260',s:'#8a8e84',tl:['#2d5e2a','#3f8038','#6cb552']},dk:.05,pc:'#e8f08a',tint:'10,30,60',ex:{E:1,W:7},
 pa:[[0,5,20,2],[16,8,2,1,'~'],[15,9,4,1,'~'],[16,10,2,1,'~']],x:[[9,1,'f'],[9,2,'f'],[9,3,'f'],[9,4,'f'],[7,3,'B'],[10,7,'L'],[3,7,'L'],[11,10,'Y'],[18,2,'Y'],[5,9,'Y']],o:[{k:'hut',x:2,y:2,w:5,h:3}],npc:[{id:'miren',x:8,y:4,c:'#7a4a8a'}],en:[['slime',12,3],['slime',14,8],['slime',9,9]],ch:[]},
{n:'Тёмный лес',seed:23,d:[.36,.08,.03],c:{g:'#2f6a30',g2:'#285c2a',p:'#6e5a3c',s:'#6a6e66',tl:['#143a22','#1f5530','#3a8040']},dk:.42,pc:'#9fffc0',tint:'0,15,30',ex:{W:0,E:2,S:4},
 pa:[[0,5,20,2],[9,7,2,5]],o:[],npc:[{id:'plaque',tk:'cart',x:3,y:3,c:'#9aa0a0'}],en:[['wolf',6,2],['wolf',14,9],['slime',12,3],['slime',4,9]],ch:[{id:'s1',x:16,y:2,gi:{potion:1,coin:25}}],
 x:[[15,1,'b'],[16,1,'b'],[17,1,'b'],[15,2,'b'],[17,2,'b'],[15,3,'b'],[17,3,'b'],[8,8,'S'],[11,8,'S'],[8,4,'L'],[11,4,'L'],[5,10,'Y'],[13,5,'Y'],[2,6,'Y']]},
{n:'Корневая Ограда',seed:37,d:[.12,.04,.04],c:{g:'#5a7e44',g2:'#4e7239',p:'#9a8a68',s:'#7e8478',tl:['#2a4e2a','#3d6e36','#6a9a50']},dk:.28,pc:'#d0e8ff',tint:'20,30,40',ex:{W:1,N:3},
 pa:[[0,5,19,2],[9,0,2,6]],o:[{k:'ruin',x:2,y:2,w:5,h:3},{k:'ruin',x:13,y:2,w:5,h:3},{k:'forge',x:13,y:6,w:5,h:3}],
 npc:[{id:'tobi',x:7,y:3,c:'#c8a040'},{id:'helga',x:15,y:9,c:'#a04030'}],en:[['wolf',5,9],['wisp',17,5]],ch:[{id:'v1',x:3,y:9,gi:{potion:1,coin:40}}],
x:[[7,8,'W'],[2,10,'f'],[3,10,'f'],[4,10,'f'],[5,10,'f'],[6,10,'f'],[13,10,'f'],[14,10,'f'],[15,10,'f'],[16,10,'f'],[17,10,'f'],[18,7,'B'],[18,8,'B'],[8,4,'L'],[11,4,'L'],[4,7,'Z'],[5,7,'Z']]},
{n:'Древние руины',seed:41,d:[.02,.02,.04],c:{g:'#4a6a4a',g2:'#42604a',p:'#7e8478',s:'#7e8a8a',tl:['#1a3a30','#2a5a46','#4a8a68']},dk:.4,pc:'#8ad0ff',tint:'10,20,50',ex:{S:2,E:5},
 pa:[[0,5,20,2,'='],[9,0,2,12,'='],[2,2,16,8,'=']],o:[],npc:[{id:'plaque',x:7,y:3,c:'#9aa0a0'}],en:[['wisp',7,8],['wisp',13,8],['wisp',10,3]],ch:[{id:'r1',x:3,y:3,gi:{amulet:1}}],
 ring:[10,6,3.7],x:[[5,3,'P'],[5,8,'P'],[14,3,'P'],[14,8,'P'],[8,2,'#'],[12,2,'#'],[2,9,'#'],[3,9,'#'],[16,10,'#'],[17,10,'#'],[17,2,'C'],[17,9,'C'],[2,2,'C'],[7,4,'S'],[12,7,'S']]},
{n:'Лагерь бандитов',seed:53,d:[.24,.05,.04],c:{g:'#556a38',g2:'#4a5e30',p:'#8a7048',s:'#7a7a70',tl:['#243e22','#385a2c','#5c8a40']},dk:.35,pc:'#ffb050',tint:'40,20,10',ex:{N:1},
 pa:[[9,0,2,3],[5,3,10,6]],o:[{k:'tent',x:3,y:2,w:5,h:3},{k:'tent',x:12,y:2,w:5,h:3}],npc:[],en:[['bandit',7,6],['bandit',13,7],['bandit',9,8],['captain',10,4]],ch:[{id:'k1',x:16,y:9,gi:{potion:2,coin:60}}],x:[[10,6,'F'],[3,6,'B'],[4,6,'B'],[4,5,'L'],[15,5,'L'],[12,6,'Y'],[17,6,'Z'],[17,7,'Z'],[8,8,'Y']]},
{n:'Место Стража',seed:61,d:[.2,0,.03],c:{g:'#3a4a44',g2:'#33433e',p:'#6a6e6a',s:'#6e7a7a',tl:['#10282a','#1c4040','#2e6a64']},dk:.5,pc:'#c090ff',tint:'20,0,40',ex:{W:3},
 pa:[[2,2,16,8,'='],[0,5,3,2,'=']],o:[],ring:[10,5.5,4.4],npc:[],en:[['boss',10,5]],ch:[],x:[[4,3,'P'],[15,3,'P'],[4,8,'P'],[15,8,'P'],[7,2,'F'],[12,2,'F'],[7,9,'F'],[12,9,'F'],[2,2,'C'],[17,2,'C'],[2,9,'C'],[17,9,'C']]},
{n:'Старая дорога',seed:71,d:[.14,.06,.05],c:{g:'#4e6a3a',g2:'#445e32',p:'#8a7a58',s:'#7a7a70',tl:['#1e3a22','#2e5430','#4c7a3c']},dk:.3,pc:'#c8d0c0',tint:'30,30,40',gw:40,gh:14,ex:{E:7},
 pa:[[0,6,40,2],[26,8,2,6]],o:[{k:'ruin',x:2,y:1,w:5,h:3,t:'Разрушенный дом. Следы пожара, на стенах — копоть.'},{k:'tent',x:12,y:9,w:5,h:3,t:'Брошенный лагерь солдат. Котелок давно остыл.'},{k:'ruin',x:19,y:2,w:5,h:3,t:'Часовня у дороги. Свечи погасли давно, на полу — следы сапог.'},{k:'ruin',x:31,y:2,w:5,h:3,t:'Сгоревшая застава. Над воротами ещё висит выцветший флаг.'},{k:'tent',x:32,y:9,w:5,h:3,t:'Палатка с оборванным пологом. Внутри пусто, только жёлтые бумаги.'}],
 npc:[{id:'trav',tk:'trav',x:9,y:4,c:'#6a4a4a'}],en:[['slime',8,11],['wolf',15,3],['slime',24,11],['wolf',29,4]],ch:[{id:'cartA',x:6,y:9,gi:{coin:8,potion:1}},{id:'cartB',x:37,y:12,gi:{coin:14}}]},
{n:'Серый Брод',seed:83,gw:44,gh:26,d:[.06,.03,.02],c:{g:'#5c6e48',g2:'#506240',p:'#7a7466',s:'#8a8c86',tl:['#26402a','#38583a','#587e48']},dk:.18,pc:'#ffd890',tint:'30,30,50',ex:{W:6,E:0},
 pa:[[0,12,44,2,'='],[21,3,2,9,'='],[21,14,2,8,'='],[17,10,10,6,'='],[3,20,38,1,'=']],o:[{k:'tentb',x:2,y:8,w:5,h:3,t:'Казарма городской стражи. На стене карта окрестностей, в углу — стойка с копьями.'},{k:'hut',x:9,y:8,w:5,h:3,t:'Таверна «Старый фонарь». Тёплые окна, смех и запах жареного лука.'},{k:'forge',x:15,y:8,w:5,h:3,t:'Кузница Томаса. Горн пышет жаром, на стенах — мечи и щиты.'},{k:'tent',x:25,y:8,w:5,h:3,t:'Рынок. Навесы, корзины с овощами и торговцы, зазывающие прохожих.'},{k:'tent',x:31,y:8,w:5,h:3,t:'Лавка тканей и припасов. Цены кусаются.'},{k:'hut',x:37,y:8,w:5,h:3,t:'Жилой дом. На верёвке сушится бельё.'},{k:'ruin',x:18,y:1,w:5,h:3,t:'Церковь Серого Брода. Колокол молчит, внутри горят свечи.'},{k:'hut',x:11,y:1,w:5,h:3,t:'Дом священника. Ставни наполовину закрыты.'},{k:'hut',x:3,y:16,w:5,h:3,t:'Дом Элизы, травницы. Под крышей сушатся пучки трав.'},{k:'hut',x:9,y:16,w:5,h:3,t:'Жилой дом. Из трубы идёт дым.'},{k:'hut',x:15,y:16,w:5,h:3,t:'Жилой дом. За забором — огород.'},{k:'tentb',x:25,y:16,w:5,h:3,t:'Склад. Дверь заперта на тяжёлый замок.'},{k:'hut',x:31,y:16,w:5,h:3,t:'Жилой дом. Дети оставили игрушки у порога.'},{k:'burnt',x:37,y:16,w:5,h:3,t:'Сгоревший дом. Стены чёрные, в золе — детская кукла.'},{k:'ruin',x:6,y:21,w:5,h:3,t:'Заброшенный дом. На столе лежит дневник исчезнувшей семьи.'},{k:'ruin',x:32,y:21,w:5,h:3,t:'Старые постройки на задворках. Отсюда начинается дорога к лесу.'}],
 npc:[{id:'rolf',tk:'rolf',x:3,y:11,c:'#4a5a70'},{id:'olga',tk:'olga',x:13,y:11,c:'#7a2e3a'},{id:'guard',tk:'guard',x:5,y:13,c:'#4a5a70',pat:[5,18],v:0.9},{id:'lina',tk:'lina',x:28,y:14,c:'#4a7a5a',pat:[25,31],v:0.5},{id:'ansel',tk:'ansel',x:24,y:5,c:'#d8d0c0',pat:[20,30],v:0.4},{id:'berne',tk:'berne',x:14,y:11,c:'#8a5a2a'},{id:'harlan',tk:'harlan',x:8,y:11,c:'#5a5a3a'},{id:'dock',tk:'dock',x:15,y:14,c:'#5a4a3a',pat:[14,19],v:0.7},{id:'torg1',tk:'torg1',x:27,y:11,c:'#b07a3c'},{id:'torg2',tk:'torg2',x:33,y:11,c:'#6a8a5a'},{id:'kid1',tk:'kid1',x:30,y:15,c:'#c8a050',pat:[28,33],v:0.8},{id:'kid2',tk:'kid2',x:10,y:14,c:'#a05a5a',pat:[8,13],v:0.7},{id:'granny',tk:'granny',x:13,y:15,c:'#8a8a9a'},{id:'courier',tk:'courier',x:3,y:12,c:'#5a8a8a',pat:[3,20],v:1.2},{id:'work1',tk:'work1',x:36,y:14,c:'#7a6a4a',pat:[34,40],v:0.6},{id:'work2',tk:'work2',x:40,y:11,c:'#6a5a4a'},{id:'guard2',tk:'guard2',x:2,y:13,c:'#4a5a70'},{id:'eliza',tk:'eliza',x:6,y:20,c:'#5a8a4a'},{id:'shady',tk:'shady',x:28,y:20,c:'#3a3a4a'},{id:'cit1',tk:'cit1',x:12,y:20,c:'#9a5a6a'},{id:'cit2',tk:'cit2',x:13,y:20,c:'#5a6a9a'}],en:[],ch:[{id:'tw1',x:13,y:22,gi:{coin:15}},{id:'tw2',x:40,y:23,gi:{potion:1,coin:10}}],
x:[[6,11,'L'],[12,11,'L'],[19,11,'L'],[30,11,'L'],[36,11,'L'],[6,14,'L'],[13,14,'L'],[20,14,'L'],[27,14,'L'],[34,14,'L'],[23,3,'L'],[23,6,'L'],[25,11,'B'],[29,11,'B'],[35,11,'B'],[26,14,'B'],[29,14,'B'],[8,20,'B'],[24,19,'B'],[24,10,'W'],[42,11,'X'],[40,12,'B'],[27,6,'f'],[28,6,'f'],[29,6,'f'],[30,6,'f'],[31,6,'f'],[32,6,'f'],[33,6,'f'],[34,6,'f'],[35,6,'f'],[36,6,'f'],[37,6,'f'],[38,6,'f'],[39,6,'f'],[40,6,'f'],[41,6,'f'],[29,3,'S'],[32,2,'S'],[35,4,'S'],[38,3,'S'],[41,2,'S'],[3,23,'Y'],[10,24,'Y'],[14,23,'Y'],[22,24,'Y'],[40,22,'Y'],[41,19,'Y'],[2,4,'Y'],[6,5,'Y'],[41,5,'Y'],[27,22,'Y'],[36,24,'Y'],[16,2,'Y'],[26,3,'Y'],[13,19,'g'],[19,19,'g'],[7,15,'g'],[14,15,'g'],[30,19,'g']]}];
const MID=regWorld(LOC);LOC[7].ex={W:MID.road};
LOC[7].lk=[[MID.barracks,4,11,8,9],[MID.tavern,10,11,10,11],[MID.smithy,16,11,8,9],[MID.church,19,4,9,11],[MID.herbal,4,19,7,8]].map(a=>({x:a[1],y:a[2],w:2,h:1,to:a[0],tx:a[3],ty:a[4]}));

LOC[7].rd=[
{k:'sign',x:3,y:14,t:['Подсказка|ПРОПАЛ: Леон, дровосек, 19 лет. Ушёл к лесной тропе пять дней назад. Знающих — просьба сообщить в таверну.','Подсказка|ПРОПАЛА: Мара, торговка шерстью. Вышла на дорогу на закате. Обоз вернулся без неё.','Эйдан#serious|Бумага свежая, края обтрёпаны. Эти листы перечитывали много раз.','Подсказка|Под всеми листами — приписка чужой рукой: «Не ищите. Всё равно не вспомните».']},
{k:'sign',x:23,y:11,t:['Подсказка|Караван из столицы задерживается. Хлеб дорожает. Кузнец покупает железо.','Эйдан|Среди бумаг пять листов о пропавших. У одного оторван угол: имени не разобрать.']},
{k:'rune',x:24,y:11,t:['Подсказка|На каменном ободе колодца вырезан круг с тремя чертами. Скол по краям свежий.','Эйдан#serious|Тот же знак, что на повозке Леона. Кто-то был здесь недавно.']},
{k:'note',x:9,y:24,t:['Подсказка|«Сегодня Анна спросила, кто такой Пётр. Мы не смогли вспомнить.»','Подсказка|«Вечером дверь осталась открытой. Мы не помним, кто вышел.»','Эйдан#sad|Последняя запись обрывается на середине слова.']},
{k:'grave',x:31,y:4,t:['Подсказка|Камень выглядит новым. Имя стёрто почти полностью, остались две буквы.','Эйдан#serious|Стёрто не временем. Камень не успел бы состариться.']}];
LOC[MID.sout].rd.push({k:'axe',x:36,y:15,fn:()=>{const first=!fl.leon;if(first){fl.leon=1;addXp(15);Q('Следы Леона ведут в Сердце чащи')}
 say(first?['Подсказка|Топор дровосека. На рукояти вырезана буква «Л». Лезвие чистое: им давно не рубили.','Эйдан#serious|Леон не терял его. Он оставил его так, как оставляют вещь, прежде чем уйти насовсем.','Подсказка|На камне рядом следы босых ног. Они ведут на восток, в Сердце чащи.']:['Эйдан|Топор Леона. Следы ведут на восток, в Сердце чащи.'],sv)}});
LOC[MID.sin].rd.push({k:'tome',x:11,y:3,fn:()=>{
 if(!fl.ast){say(['Подсказка|Раскрытая книга на каменной подставке. Знаки в ней незнакомы, читать их ты не можешь.','Эйдан|Нужен тот, кто знает этот язык.']);return}
 if(fl.rec){say(['Астера|Записи мы уже прочли. Нам пора.']);return}
 say(['Астера#serious|Это не книга. Это счёт. Здесь записаны имена.','Эйдан|Чьи?','Астера|Тех, кто пришёл на песню и остался. Первая запись сделана за сотни лет до Вальтерна.','Эйдан#surprised|До войны? Значит, война тут ни при чём.','Астера#sad|Война была лишь шумом. Исчезновения не вспыхнули, они всё это время росли.','Эйдан#serious|А Леон? Он среди имён?','Астера#sad|Его имя здесь самое свежее. И уже стёрто.','Эйдан|Ольховка. Серый Брод. Это не одно святилище.','Астера#serious|Нет. Святилище — всего лишь дверь. Кто держит её с той стороны, здесь не написано.','Эйдан#angry|Тогда выясним.','Астера#smile|Выясним. Тебе всё равно некуда деваться, Эйдан. Ты уже умирал.'],()=>{fl.rec=1;addXp(40);Q('Конец первой части. Продолжение следует');sv();setTimeout(()=>{S='end';tn=0},1000)})}});

let deadT=0;
const ITEM={potion:'Зелье',key:'Рунный ключ',amulet:'Амулет Стража',coin:'Монеты'};
/* ---------- состояние ---------- */
let GW=20,GH=12,WW=320,HH=192,camX=0,camY=0,TXO=[0,0],chapCard=0,introSay=null;const AST_GATE=true;
const CHAP={1:{n:'I',t:'Последний привал',e:'THE LAST HALT'}};
let ah=[],chm=null,rbdSay=null,S='title',loc=0,grid,stat=[],gcv,en=[],dr=[],pj=[],pt=[],dlg=null,toast='',tt=0,ban=0,shake=0,had=0,swing=0,tm=0;
let P,inv,fl,kills,tr,bu,rk,wl,pl,gt,hs={},tn,xp=0,lv=1,pf=[],ft=[];
const sv=()=>{try{localStorage.setItem('lk1',JSON.stringify({v:2,loc,x:P.x,y:P.y,hp:P.hp,mhp:P.mhp,dmg:P.dmg,inv,fl,kills,xp,lv}))}catch(e){}};
const hasSave=()=>{try{const d=JSON.parse(localStorage.getItem('lk1'));return !!(d&&d.v===2)}catch(e){return false}};
function newGame(){P={x:150,y:100,d:0,hp:6,mhp:6,dmg:1,atk:0,cd:0,iv:0,t:0,mv:0,kx:0,ky:0,kb:0,rl:0,rd:[0,1]};inv={potion:1,key:0,amulet:0,coin:0};fl={};kills={slime:0,wolf:0};xp=0;lv=1;enter(MID.road,3*T+8,13*T+14,1);fl.chap=1;fl.cp=mkCP(MID.road,3*T+8,13*T+14);S='play';dlg=null;introSay=['Эйдан#serious|Когда-то по этой дороге ходили торговцы. Теперь здесь даже вороны не задерживаются.','Эйдан#n|До Серого Брода две лиги. Крыша, горячий суп и, если повезёт, никто не станет в меня стрелять.','Подсказка|E — осмотреть находку или поговорить. Shift — перекат: во время него ты неуязвим. На дороге есть письма, записки солдат и тайники. Монеты с врагов можно потратить у кузнеца.'];chapCard=6.2;sv()}
function loadGame(){try{const d=JSON.parse(localStorage.getItem('lk1'));if(!d||d.v!==2)throw 0;P={x:d.x,y:d.y,d:0,hp:d.hp,mhp:d.mhp,dmg:d.dmg,atk:0,cd:0,iv:0,t:0,mv:0,kx:0,ky:0,kb:0,rl:0,rd:[0,1]};inv=d.inv;fl=d.fl;kills=d.kills;xp=d.xp||0;lv=d.lv||1;if(d.loc<7)enter(7,60,200,1);else enter(d.loc,d.x,d.y,1);S='play'}catch(e){newGame()}}
/* ---------- эффекты и прокачка ---------- */
function burst(x,y,c,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=30+Math.random()*60;pf.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,l:.35+Math.random()*.3,c})}}
function fnum(x,y,s,c){ft.push({x,y,s,c,l:.9})}
function addXp(n){xp+=n;const need=lv*12;if(xp>=need){xp-=need;lv++;P.mhp+=2;P.hp=P.mhp;const d=(lv==4||lv==7);if(d)P.dmg++;toast='Уровень '+lv+'! Макс. здоровье +2'+(d?', урон +1':'');tt=3;sfx(880,.4,'triangle');burst(P.x,P.y-10,'#ffe070',26)}}
/* ---------- спрайты ---------- */
/* деревья: kind 0 — дуб, 1 — дуб с ягодами, 2 — ель */
function tree(lf,seed,kind){const r=rnd(seed);return mk(32,40,x=>{const O='#0a180e',dk='#00000045';
 R(x,6,35,20,3,'#0004');R(x,9,34,14,1,'#0003');
 R(x,12,21,8,15,O);R(x,13,21,6,14,'#5a3c24');R(x,13,21,2,14,'#80583a');R(x,17,23,1,12,'#33200f');R(x,11,34,3,2,O);R(x,18,34,3,2,O);R(x,12,34,8,1,'#4a3020');R(x,14,28,1,2,'#33200f');
 if(kind==2){[[14,12,9],[9,11,8],[4,10,6],[0,8,4]].forEach(a=>{const y0=a[0],h=a[1],mx=a[2];for(let j=0;j<h;j++){const hw=Math.round((j+1)*mx/h);R(x,16-hw-1,y0+j,hw*2+3,1,O);R(x,16-hw,y0+j,hw*2+1,1,lf[0]);R(x,16-hw,y0+j,Math.max(2,hw>>1),1,lf[1]);R(x,16+hw-1,y0+j,2,1,dk);if(j%3==2)R(x,16-hw+1+(j*3+(r()*3|0))%5,y0+j,2,1,lf[2])}R(x,16-mx,y0+h-1,mx*2+1,1,'#00000060')});R(x,15,0,2,1,lf[2])}
 else{const bl=[[16,14,11],[9,17,8],[23,17,8],[16,8,8]];bl.forEach(b=>{b[0]+=(r()*2-1)|0;b[1]+=(r()*2-1)|0});
  bl.forEach(b=>disc(x,b[0],b[1],b[2]+1,O));bl.forEach(b=>disc(x,b[0],b[1],b[2],lf[0]));bl.forEach(b=>disc(x,b[0]-2,b[1]-2,b[2]-3,lf[1]));
  disc(x,12,9,4,lf[2]);disc(x,17,7,3,lf[2]);if(kind==1)disc(x,22,12,3,lf[2]);
  for(let i=0;i<46;i++){const a=r()*6.28,d=r()*12,px=16+Math.cos(a)*d,py=14+Math.sin(a)*d*.9;R(x,px,py,2,1,(px+py<30)?lf[2]:'#0003')}
  for(let i=0;i<20;i++){const a=.2+i*.13,px=16+Math.cos(a)*11,py=14+Math.sin(a)*10;R(x,px,py,3,2,'#0003')}
  if(kind==1)for(let i=0;i<5;i++)R(x,8+r()*16,7+r()*13,1,1,'#e8506a')}})}
function treeOld(lf,seed){const r=rnd(seed);return mk(32,40,x=>{R(x,10,36,13,2,'#0004');R(x,13,24,6,13,'#4a3020');R(x,13,24,2,13,'#6a4a30');R(x,18,27,1,10,'#33200f');disc(x,16,15,13,lf[0]);disc(x,12,12,9,lf[1]);disc(x,20,13,8,lf[1]);disc(x,12,9,5,lf[2]);for(let i=0;i<34;i++){const a=r()*6.28,d=r()*11;R(x,16+Math.cos(a)*d,14+Math.sin(a)*d*.9,2,1,r()<.5?lf[2]:lf[0])}})}
const bush=lf=>mk(16,14,x=>{R(x,1,11,14,2,'#0004');disc(x,8,8,6,lf[0]);disc(x,6,7,4,lf[1]);disc(x,5,5,2,lf[2]);R(x,10,6,1,1,'#e8506a');R(x,4,9,1,1,'#f0e060')});
const rock=s=>mk(16,14,x=>{R(x,1,11,14,2,'#0004');disc(x,8,8,6,s);disc(x,6,6,4,'#ffffff30');R(x,9,10,5,2,'#0003');R(x,4,4,3,1,'#ffffff50')});
const wall=s=>mk(16,22,x=>{R(x,0,19,16,3,'#0004');R(x,0,6,16,14,s);for(let j=0;j<4;j++){R(x,0,6+j*4,16,1,'#0003');R(x,(j%2)*6+3,7+j*4,1,3,'#0003')}R(x,0,6,16,2,'#ffffff30');R(x,0,3,5,4,s);R(x,9,1,5,6,s);R(x,2,6,2,6,'#3a6a3a')});
const pillar=s=>mk(16,38,x=>{R(x,1,34,14,3,'#0004');R(x,2,30,12,5,s);R(x,4,8,8,23,s);R(x,4,8,2,23,'#ffffff30');R(x,10,8,2,23,'#0003');for(let j=0;j<4;j++)R(x,4,12+j*6,8,1,'#0002');R(x,3,4,10,5,s);R(x,5,1,4,4,s);R(x,5,18,2,6,'#3a6a3a')});
const gate=s=>mk(16,24,x=>{R(x,0,4,16,20,'#5a6666');R(x,1,5,14,18,s);R(x,0,4,16,2,'#ffffff30');disc(x,8,14,4,'#802030');disc(x,8,14,2,'#ff6070')});
/* ---------- дома: пиксель-арт 56x52 ---------- */
function house(k){return mk(80,72,x=>{
 const O='#1c1410',p=(a,b,w,h,c)=>R(x,a,b,w,h,c),f=k=='forge',bn=k=='burnt',ru=k=='ruin'||bn,hut=k=='hut';
 p(4,66,74,5,'#0004');p(8,70,66,1,'#0003');
 if(k=='tent'||k=='tentb'){const tb=k=='tentb',cl=tb?['#5a4a3e','#7a6a58']:['#c0443a','#ecdcb4'],sh=tb?['#3a2e26','#54463a']:['#86282a','#b4a078'];
  for(let j=0;j<62;j++){const w=Math.round(j*1.15)+4,x0=Math.round(40-w/2);p(x0-1,4+j,w+2,1,O);for(let i=0;i<w;i++)p(x0+i,4+j,1,1,(i>w*.74?sh:cl)[Math.floor(i/w*10)%2]);p(x0,4+j,1,1,'#fff6');if(j%12==11)p(x0,4+j,w,1,'#0003')}
  for(let j=0;j<30;j++){const w=8+Math.round(j*.55),x0=Math.round(40-w/2);p(x0,35+j,w,1,'#140a06');p(x0,35+j,1,1,'#f4e8c8');p(x0+w-1,35+j,1,1,'#8a7a58')}
  p(24,24,8,7,O);p(25,25,6,5,'#d85a4a');p(25,27,6,1,'#a8382e');p(50,44,7,6,O);p(51,45,5,4,'#e8dcb8');p(51,47,5,1,'#b4a078');
  p(39,0,2,8,'#5a3a22');p(38,0,4,1,'#d8b040');
  for(let j=0;j<18;j++){p(Math.round(12-j*.6),46+j,1,1,'#8a7a58');p(Math.round(67+j*.6),46+j,1,1,'#8a7a58')}
  p(1,62,3,5,'#5a3a22');p(76,62,3,5,'#5a3a22');
  p(60,56,11,10,O);p(61,57,9,8,'#8a6a3a');p(61,57,9,1,'#b08a4a');p(65,57,1,8,'#5a4220');p(61,61,9,1,'#5a4220');
  p(7,56,9,10,O);p(8,57,7,8,'#6a4a2a');p(8,59,7,1,'#3a2a1a');p(8,63,7,1,'#3a2a1a');p(8,57,2,8,'#8a6a3a');if(tb){x.globalCompositeOperation='destination-out';x.fillRect(31,12,9,10);x.fillRect(48,30,8,9);x.fillRect(22,38,6,8);x.globalCompositeOperation='source-over';p(30,22,12,2,'#0c0806');p(47,39,10,1,'#0c0806');p(37,10,4,1,'#0c0806');p(24,46,5,2,'#0c0806')}return}
 const wl=bn?['#3c342e','#2a2420']:ru?['#8c8e86','#6a6c64']:f?['#8e9092','#6e7072']:['#d6bd90','#b39a6e'],rc=bn?['#2a211c','#1c1612','#3e342c']:ru?['#4c5e48','#3c4c38','#5e7258']:f?['#4c525c','#3c424c','#6a7280']:['#b0482e','#8a3624','#cc5e3c'];
 for(let j=0;j<34;j++){const w=10+j*2,x0=40-w/2,b=(j>>2)&1,y=4+j;p(x0-1,y,w+2,1,O);p(x0,y,w,1,rc[b]);p(x0,y,2,1,rc[2]);p(x0+w-3,y,3,1,'#0004');for(let t=x0+b*3;t<x0+w-3;t+=6)p(t,y,1,1,'#0003');if(j%4==3)p(x0,y,w,1,'#0003')}
 p(35,3,10,1,O);p(35,4,10,1,rc[2]);p(1,37,78,2,O);p(2,37,76,1,rc[2]);
 if(hut){p(32,19,16,13,O);p(33,20,14,12,wl[0]);p(33,20,14,2,'#0005');p(36,22,8,7,O);p(37,23,6,5,'#fff0a0');p(37,26,6,2,'#e8b858');p(39,23,1,5,'#4a2c14');p(37,25,6,1,'#4a2c14');p(35,30,10,2,'#8a8478');
  for(let jj=0;jj<7;jj++){const w=12+jj*2,x0=40-w/2;p(x0-1,12+jj,w+2,1,O);p(x0,12+jj,w,1,rc[(jj>>2)&1]);p(x0,12+jj,2,1,rc[2])}}
 if(ru){x.globalCompositeOperation='destination-out';x.fillRect(42,0,40,38);x.fillRect(34,0,9,16);x.fillRect(38,16,6,12);x.globalCompositeOperation='source-over';[[42,14,14],[42,22,18],[42,30,22],[38,11,5]].forEach(a=>p(a[0],a[1],a[2],2,'#4a3a28'))}
 p(4,38,72,29,O);p(5,39,70,28,wl[0]);p(5,39,70,3,'#0005');p(67,41,8,26,'#0002');
 if(hut){for(let i=0;i<30;i++)p(6+(i*37)%62,42+(i*17)%16,1,1,'#0002');p(5,39,3,28,'#5a3a22');p(72,39,3,28,'#5a3a22');p(5,53,70,3,'#5a3a22');p(5,53,70,1,'#7a5a3a');p(26,42,2,11,'#5a3a22');p(52,42,2,11,'#5a3a22')}
 else for(let r=0;r<6;r++){const y=41+r*4;p(5,y+3,70,1,'#0003');for(let xx=5+(r%2)*5;xx<75;xx+=10)p(xx,y,1,3,'#0003');if(r%2==0)p(7+r*9,y+1,4,1,'#ffffff30')}
 p(4,60,72,6,'#6e6a62');p(4,60,72,1,'#9a968c');p(4,64,72,1,'#4a4844');for(let xx=4;xx<76;xx+=6){p(xx+((xx>>1)%2)*2,60,1,3,'#4a4844');p(xx+3,63,1,3,'#4a4844')}
 const win=(a,b,sh,g1)=>{p(a-1,b-1,13,14,O);p(a,b,11,6,g1[0]);p(a,b+6,11,6,g1[1]);p(a+5,b,1,12,'#4a2c14');p(a,b+5,11,1,'#4a2c14');p(a,b,3,1,'#fffbe0');p(a-2,b+13,15,2,'#8a8478');
  if(sh){p(a-5,b-1,4,14,O);p(a-4,b,2,12,sh[0]);p(a-2,b,1,12,sh[1]);p(a+12,b-1,4,14,O);p(a+12,b,1,12,sh[1]);p(a+13,b,2,12,sh[0])}
  if(hut){p(a-1,b+15,13,2,'#6a4424');for(let i=0;i<6;i++)p(a+i*2,b+14,1,1,i%2?'#e86a8a':'#f4e060');p(a,b+15,11,1,'#4a8a3a')}};
 const gl=ru?['#0c100a','#080a06']:f?['#ffd070','#ff8a30']:['#fff0a0','#e8b858'],shc=hut?['#5a8a52','#3a6a3a']:0;
 win(14,43,shc,gl);win(55,43,shc,gl);
 p(31,45,18,22,O);p(30,44,20,2,'#8a8478');p(30,44,20,1,'#b4b0a4');
 if(f||ru){p(33,47,14,19,ru?'#0c0a08':'#140c08');if(f){p(36,62,8,3,'#a03018');p(38,61,4,1,'#ff8a30')}}
 else{p(33,47,14,19,'#6a4424');p(33,47,14,1,'#8a5a34');p(37,48,1,18,'#4a2c14');p(43,48,1,18,'#4a2c14');p(33,52,14,1,'#2a2622');p(33,60,14,1,'#2a2622');p(44,57,2,3,'#e8c860');p(34,48,2,1,'#a87a4a')}
 p(29,66,22,2,'#9a968c');
 if(hut||(ru&&!bn)){const bc=ru?'#3a6a3a':'#4a8a3a';[[1,59],[70,59]].forEach(a=>{p(a[0],a[1],9,7,bc);p(a[0]+1,a[1]-2,7,3,'#6ab04a');p(a[0]+2,a[1]+1,1,1,'#e86a8a');p(a[0]+6,a[1]+3,1,1,'#f4e060');p(a[0]+4,a[1]-1,1,1,'#f4e060')})}
 if(f){p(8,64,12,2,'#2a2a30');p(6,61,16,3,'#4a4a52');p(20,59,6,3,'#4a4a52');p(10,66,8,1,'#2a2a30');p(58,56,12,10,O);p(59,57,10,8,'#7a5230');p(59,60,10,1,'#3a3a3a');p(59,57,10,1,'#9a7240');p(59,63,10,1,'#3a3a3a')}
 if(hut||f){const cx=f?57:56,cw=f?10:8,top=f?0:2,hh=f?26:22;p(cx,top,cw,hh,O);p(cx+1,top+1,cw-2,hh-2,f?'#6a6660':'#7e7a72');for(let r=0;r<hh/2-1;r++)p(cx+1,top+3+r*2,cw-2,1,'#0003');p(cx+1,top+1,2,hh-2,'#ffffff28');p(cx-1,top,cw+2,3,O);p(cx,top+1,cw,1,f?'#3a3632':'#5a564e')}
 if(ru){x.globalCompositeOperation='destination-out';x.fillRect(56,38,20,6);x.fillRect(66,44,10,8);x.fillRect(5,38,6,3);x.fillRect(44,38,4,3);x.globalCompositeOperation='source-over';
  [[20,39,16],[21,41,10],[58,46,18],[59,49,10],[12,40,6]].forEach(a=>{p(a[0],a[1],1,a[2],bn?'#14100c':'#3a6a3a');p(a[0]+1,a[1]+2,1,a[2]>>1,bn?'#3a2e26':'#5a9a4a')});if(bn){[[14,44,7],[44,50,9],[26,41,5],[62,55,8]].forEach(a=>{p(a[0],a[1],3,a[2],'#0c0806');p(a[0]+3,a[1]+2,1,a[2]-3,'#2a211c')});p(24,60,10,2,'#0c0806');p(52,62,12,2,'#0c0806')};p(66,64,8,4,'#8a8c84');p(61,66,5,3,'#6a6c64');p(8,66,6,3,'#7a7c74')}
})}
function houseFx(k,sx,sy){
 if(k=='burnt'){for(let i=0;i<6;i++){const t=(tm*.32+i*.17)%1,r=2+t*5|0;g.globalAlpha=(1-t)*.45;R(g,Math.round(sx+50+Math.sin(t*5+i)*5-(r>>1)),Math.round(sy+14-t*38),r,r,'#4a4540')}
  const q=.5+.5*Math.sin(tm*3+sx*.1);g.globalAlpha=.09+.06*q;disc(g,sx+20,sy+49,9,'#ff6a20');disc(g,sx+61,sy+49,9,'#ff6a20');disc(g,sx+40,sy+60,8,'#ff5a18');g.globalAlpha=.45+.35*q;R(g,sx+17,sy+46,3,2,'#e8581c');R(g,sx+60,sy+48,2,2,'#e8581c');R(g,sx+38,sy+62,3,1,'#e8581c');g.globalAlpha=1}
 if(k=='tentb'){for(let i=0;i<3;i++){const t=(tm*.3+i*.31)%1,r=2+t*4|0;g.globalAlpha=(1-t)*.35;R(g,Math.round(sx+35+Math.sin(t*4+i)*3-(r>>1)),Math.round(sy+16-t*26),r,r,'#5a5550')}g.globalAlpha=1}
 if(k=='hut'||k=='forge'){const cx=sx+(k=='forge'?62:60),cy=sy+(k=='forge'?0:2);for(let i=0;i<5;i++){const t=(tm*.45+i*.2)%1,r=2+t*3|0;g.globalAlpha=(1-t)*.5;R(g,cx+Math.sin(t*6+i)*3-(r>>1),cy-t*22,r,r,k=='forge'?'#6a6a70':'#e4e8ec')}g.globalAlpha=1}
 if(k=='hut'){g.globalAlpha=.12;disc(g,sx+20,sy+49,11,'#ffe080');disc(g,sx+61,sy+49,11,'#ffe080');disc(g,sx+40,sy+26,6,'#ffe080');g.globalAlpha=1}
 if(k=='forge'){const q=.5+.5*Math.sin(tm*11);g.globalAlpha=.16+.1*q;disc(g,sx+40,sy+56,20,'#ff7a20');disc(g,sx+20,sy+49,9,'#ff9a30');disc(g,sx+61,sy+49,9,'#ff9a30');g.globalAlpha=.6+.4*q;R(g,sx+37,sy+61,6,2,'#ff7a20');R(g,sx+39,sy+60,2,1,'#ffe080');g.globalAlpha=1;if(Math.random()<.05)burst(sx+40,sy+56,'#ffb040',1)}
 if(k=='tent'){for(let i=0;i<10;i++)R(g,sx+41+i,sy+1+Math.round(Math.sin(tm*6-i*.7)*1.2),1,6-(i*.6|0),'#e8c040');g.globalAlpha=.1+.04*Math.sin(tm*5);disc(g,sx+40,sy+58,14,'#ffb050');g.globalAlpha=1}}
function houseOld(k){return mk(56,52,x=>{const ru=k=='ruin',ms=k=='tent';R(x,2,46,52,5,'#0004');
 if(k=='tent'){for(let j=0;j<34;j++){const w=Math.round(j*1.4)+4,x0=28-w/2;R(x,x0,6+j,w,1,(Math.floor(x0+j/3)%12<6)?'#b8423a':'#e0d0a8')}R(x,25,2,6,5,'#6a4a30');R(x,22,28,12,18,'#2a1810');R(x,24,30,8,16,'#140a06');return}
 const wc=ru?'#6a6458':'#8a6a44',rc=bn?['#2a211c','#1c1612','#3e342c']:ru?['#4a5a48','#3a4a3a']:k=='forge'?['#6a3a34','#7e4a40']:['#7a3a2c','#964a38'];
 R(x,4,24,48,24,wc);for(let j=0;j<6;j++)R(x,4,24+j*4,48,1,'#0003');R(x,4,24,3,24,'#4a3020');R(x,49,24,3,24,'#4a3020');R(x,26,24,3,24,'#4a3020');
 for(let j=0;j<22;j++){const x0=Math.round((21-j)*1.1);R(x,x0,3+j,56-x0*2,1,(j%4<2)?rc[0]:rc[1])}R(x,24,1,8,3,rc[1]);R(x,0,24,56,2,'#0004');
 if(ru){R(x,10,8,9,7,'#10160f');R(x,30,12,8,6,'#10160f');R(x,18,20,14,3,'#3a6a3a');R(x,40,30,6,6,'#3a6a3a');R(x,22,36,10,12,'#140e08')}
 else{R(x,22,34,10,14,'#2a1810');R(x,23,33,8,2,'#2a1810');R(x,29,41,1,1,'#e0c060');const gl=k=='forge'?'#ff9a30':'#f0d070';R(x,9,32,9,9,'#3a2410');R(x,10,33,7,7,gl);R(x,13,33,1,7,'#3a2410');R(x,38,32,9,9,'#3a2410');R(x,39,33,7,7,gl);R(x,42,33,1,7,'#3a2410');if(k=='forge'){R(x,44,6,6,10,'#555');R(x,45,3,4,3,'#999')}}})}
/* ---------- уровень ---------- */
/* ---------- лес: деревья разных видов и размеров ---------- */
/* kind: 0 дуб, 1 дуб с ягодами, 2 ель, 3 высокая ель, 4 берёза; sc — размер (рисуется нативно, без растяжения) */
const KS=[[0,1,4,10,7,11,8,0],[2,3,9,6,2,3,6,10],[0,1,2,4,9,7,5,10],[0,6,2,4,6,10,9,0],[0,5,2,5,9,6,1,5],[2,3,6,9,3,6,2,10],[0,5,2,9,6,1,5,0],[0,6,2,4,6,0,9,0]];
for(let i=KS.length;i<LOC.length;i++)KS.push(KS[i%6]);
KS[MID.road]=[12,12,13,12,6,2,12,13];/* Старая дорога: выжженный лес */
const shd=(h,f)=>'#'+[1,3,5].map(k=>Math.max(0,Math.min(255,Math.round(parseInt(h.substr(k,2),16)*f))).toString(16).padStart(2,'0')).join('');
const dark=im=>mk(im.width,im.height,c=>{c.drawImage(im,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(2,14,8,.2)';c.fillRect(0,0,im.width,im.height)});
const adj=(h,a,b,d)=>'#'+[1,3,5].map((k,j)=>Math.max(0,Math.min(255,parseInt(h.substr(k,2),16)+[a,b,d][j])).toString(16).padStart(2,'0')).join('');
/* виды: 0 дуб, 1 дуб с ягодами, 2 ель, 3 высокая ель, 4 берёза, 5 клён осенний, 6 сухое, 7 тополь, 8 ива, 9 сосна, 10 старый дуб, 11 молодое деревце */
const TD={0:[34,42],1:[34,42],2:[30,42],3:[24,50],4:[28,44],5:[34,40],6:[30,44],7:[24,48],8:[38,44],9:[34,50],10:[46,52],11:[22,28],12:[38,48],13:[24,18]};
function ftree(lf,seed,kind,sc){const r=rnd(seed),q=v=>Math.max(1,Math.round(v*sc)),Wd=q(TD[kind][0]),Hd=q(TD[kind][1]),cx=Wd>>1,fj=.88+r()*.28,tv=[[0,0,0],[18,8,-12],[-12,4,12]][r()*3|0];
 let pal=kind==4?[lf[1],lf[2],'#d4ec8c']:kind==5?['#b8501e','#e08a2a','#f2c24a']:kind==8?['#5e8e3c','#8cbc56','#bfe07c']:lf;
 pal=pal.map(h=>kind==5?shd(h,fj):adj(shd(h,fj),tv[0],tv[1],tv[2]));
 return mk(Wd,Hd,c=>{const O='#0c2014',by=Hd-q(3);
  const trunk=(tw,th,col,lt,flare)=>{const x0=cx-(tw>>1);R(c,x0-1,by-th,tw+2,th+1,'#24160e');R(c,x0,by-th,tw,th,col);R(c,x0,by-th,Math.max(1,tw>>2),th,lt);R(c,x0+tw-1,by-th,1,th,'#00000066');for(let k=0;k<th/3;k++)R(c,x0+1+(r()*(tw-2)|0),by-th+(r()*th|0),1,2,'#0000004d');
   if(flare){R(c,x0-3,by-1,4,2,col);R(c,x0-2,by-3,2,2,col);R(c,x0+tw-1,by-1,4,2,col);R(c,x0+tw,by-3,2,2,col);R(c,x0-3,by+1,tw+6,1,'#0003')}return x0};
  const br=(x0,y0,dx,len,w)=>{for(let k=0;k<len;k++)R(c,x0+dx*k-1,y0-k-1,w+2,w+2,'#24160e');for(let k=0;k<len;k++){R(c,x0+dx*k,y0-k,w,w,'#5a3c26');R(c,x0+dx*k,y0-k,1,1,'#80583a')}};
  const crown=(x0,y0,rx,ry,n,pl,lump)=>{const L=[[x0,y0,Math.max(3,Math.round(Math.min(rx,ry)*.9))]];for(let k=0;k<n;k++){const a=k/n*6.283+r()*.5,rr=Math.max(2,Math.round(lump*(.8+r()*.5)));L.push([Math.round(x0+Math.cos(a)*(rx-rr*.6)),Math.round(y0+Math.sin(a)*(ry-rr*.6)),rr])}
   L.forEach(a=>disc(c,a[0],a[1],a[2]+1,O));L.forEach(a=>disc(c,a[0],a[1],a[2],pl[0]));L.forEach(a=>disc(c,a[0]-1,a[1]-2,Math.max(1,a[2]-2),pl[1]));L.forEach(a=>{if(a[2]>3)disc(c,a[0]-2,a[1]-3,Math.max(1,a[2]-4),pl[2])});
   L.forEach(a=>{for(let k=0;k<3;k++)R(c,a[0]+(r()*a[2]|0)-1,a[1]+(a[2]>>1)+(r()*(a[2]>>1)|0),2,1,'#00000050')})};
  R(c,cx-q(11),by-1,q(22),q(3),'#0005');R(c,cx-q(8),by+q(1),q(16),1,'#0003');
  if(kind==2||kind==3){const tall=kind==3,th=q(tall?12:14);trunk(q(5),th,'#684428','#92623c',1);
   const n=tall?5:4,bot=by-th+q(5),Hc=bot-1,ht=Math.round(Hc*(tall?.38:.44)),step=(Hc-ht)/(n-1),mw=tall?8:10.5,dc=tall?1.5:2;
   for(let i=0;i<n;i++){const y0=Math.round(1+(n-1-i)*step),mx=Math.max(2,Math.round((mw-i*dc)*sc));
    for(let j=0;j<ht;j++){const hw=Math.max(1,Math.round((j+1)*mx/ht)+(j%3==2?1:0)),yy=y0+j;R(c,cx-hw-1,yy,hw*2+3,1,O);R(c,cx-hw,yy,hw*2+1,1,pal[0]);R(c,cx-hw,yy,Math.max(2,hw>>1),1,pal[1]);R(c,cx+hw-1,yy,2,1,'#00000045');if(j%3==2)R(c,cx-hw+1+(j*3+(r()*3|0))%5,yy,2,1,pal[2])}
    R(c,cx-mx,y0+ht-1,mx*2+1,1,'#00000060')}R(c,cx-1,0,2,1,pal[2])}
  else if(kind==6){trunk(q(6),q(26),'#6e5e4e','#8a7a68',1);br(cx-1,by-q(17),-1,q(11),2);br(cx+1,by-q(20),1,q(12),2);br(cx-1,by-q(25),-1,q(8),2);br(cx,by-q(27),1,q(6),2);br(cx-q(8),by-q(24),1,q(5),1);br(cx+q(9),by-q(28),-1,q(5),1);R(c,cx-1,by-q(9),2,3,'#120a06')}
  else if(kind==4){const x0=trunk(q(4),q(22),'#dcd6c4','#fffdf0',0);for(let k=0;k<5;k++)R(c,x0+(k&1)*2,by-q(20)+k*q(4),2,1,'#2a2620');crown(cx,q(13),q(10),q(12),7,pal,q(5));for(let k=0;k<6;k++)R(c,cx-q(8)+k*q(3),q(23)+(r()*3|0),1,2+(r()*3|0),pal[1])}
  else if(kind==7){trunk(q(4),q(10),'#684428','#92623c',1);crown(cx,q(20),q(6),q(17),9,pal,q(5))}
  else if(kind==8){trunk(q(7),q(14),'#684428','#92623c',1);crown(cx,q(13),q(15),q(9),8,pal,q(6));for(let k=0;k<16;k++){const x=cx-q(16)+Math.round(k*q(2.1)),len=q(7+r()*9);R(c,x,q(17),1,len,pal[0]);R(c,x,q(17)+(len>>1),1,1,pal[1])}}
  else if(kind==9){trunk(q(6),q(34),'#9a5a3a','#c0784a',1);R(c,cx-q(3),by-q(34),q(6),q(8),'#b0683e');crown(cx,q(9),q(15),q(6),7,pal,q(5));crown(cx+q(8),q(18),q(8),q(4),5,pal,q(4));crown(cx-q(9),q(21),q(7),q(4),4,pal,q(3))}
  else if(kind==10){trunk(q(12),q(22),'#5e3e26','#86593a',1);br(cx-q(4),by-q(20),-1,q(10),3);br(cx+q(2),by-q(20),1,q(10),3);R(c,cx-q(2),by-q(10),q(4),q(6),'#120a06');R(c,cx-q(5),by-q(6),3,3,'#4a7a38');crown(cx,q(21),q(20),q(15),12,pal,q(8));R(c,cx-q(8),q(8),3,2,'#5a8a3a');R(c,cx+q(6),q(12),3,2,'#5a8a3a')}
  else if(kind==11){trunk(q(3),q(10),'#684428','#92623c',0);crown(cx,q(10),q(8),q(8),5,pal,q(4))}
  else if(kind==12){trunk(q(5),q(34),'#2b221c','#41352c',1);
   const cb=(x0,y0,dx,len,w)=>{for(let k=0;k<len;k++)R(c,x0+dx*k-1,y0-k-1,w+2,w+2,'#0e0a08');for(let k=0;k<len;k++){R(c,x0+dx*k,y0-k,w,w,'#231a15');R(c,x0+dx*k,y0-k,1,1,'#3e3128')}};
   cb(cx-1,by-q(21),-1,q(11),2);cb(cx+1,by-q(26),1,q(12),2);cb(cx-1,by-q(30),-1,q(7),2);cb(cx,by-q(33),1,q(8),1);cb(cx-q(4),by-q(14),-1,q(6),1);
   R(c,cx-2,by-q(34),2,2,'#0e0a08');R(c,cx+1,by-q(35),1,2,'#0e0a08');R(c,cx-1,by-q(9),1,1,'#d8581c');R(c,cx+1,by-q(19),1,1,'#a83a10');R(c,cx,by-q(26),1,1,'#d8581c');R(c,cx-1,by-q(5),2,3,'#0a0604')}
  else if(kind==13){trunk(q(7),q(11),'#2b221c','#41352c',1);R(c,cx-q(3),by-q(11)-1,q(6),1,'#120d0a');R(c,cx-1,by-q(11),2,1,'#d8581c');R(c,cx+q(2),by-q(6),1,1,'#a83a10');R(c,cx-q(4),by-q(3),2,1,'#0a0604')}
  else{trunk(q(8),q(16),'#684428','#92623c',1);R(c,cx-1,by-q(8),2,2,'#2a1810');R(c,cx-q(4),by-4,2,2,'#4a7a38');crown(cx,q(15),q(kind==5?12:13),q(11),kind==5?7:9,pal,q(kind==5?7:6));
   if(kind==1)for(let i=0;i<6;i++)R(c,cx-q(10)+(r()*q(20)|0),q(6)+(r()*q(15)|0),1,1,'#e8506a')}})}
let bcv,borderFront=[],FS=[];
/* плавная прозрачность дерева, когда игрок стоит за ним */
function behindA(o,x,y,w,h,by){let t=1;
 if(S!='title'&&S!='dead'&&P.y<by){const ix=w*.04;if(P.x+10>x+ix&&P.x-10<x+w-ix&&P.y+4>y&&P.y-30<y+h)t=.12}
 const d=Math.min(.1,Math.abs(tm-(o.lt==null?tm:o.lt)));o.lt=tm;o.a=o.a==null?t:o.a+(t-o.a)*Math.min(1,d*10+.04);return o.a}
const put=(c,o)=>{const im=o.im,w=im.width,h=im.height;if(o.top){const sh=Math.round(h*.7);c.drawImage(im,0,0,w,sh,o.x-(w>>1),o.y-sh,w,sh)}else c.drawImage(im,o.x-(w>>1),o.y-(h-(w==16?2:3)))};
function buildBorder(i){const rr=rnd(LOC[i].seed+77),F=FS[i],B=[],M=[],opn=(x,y)=>{const a=Math.min(GW-1,Math.max(0,x>>4)),b=Math.min(GH-1,Math.max(0,y>>4));return grid[b][a]!='T'},pk=a=>a[Math.floor(rr()*a.length)];
 const add=(L,set,x,y,top)=>{const cy=top?4:y-4;if(opn(x,cy)||opn(x-6,cy)||opn(x+6,cy))return;if((LOC[i].o||[]).some(o=>x>o.x*16-8&&x<(o.x+o.w)*16+8&&y>o.y*16&&y-64<(o.y+o.h)*16))return;L.push({im:Array.isArray(set)?pk(set):set,x:Math.round(x),y:Math.round(y),top})};
 for(let s=-10;s<WW+10;s+=6+rr()*8)add(B,F.s,s,6+rr()*8,1);
 for(let s=-8;s<WW+8;s+=9+rr()*10)add(M,F.m,s,11+rr()*8,1);
 for(let s=0;s<WW;s+=26+rr()*26)add(M,F.b,s,15+rr()*7,1);
 for(let s=-10;s<WW+10;s+=6+rr()*8)add(B,F.s,s,HH-12+rr()*8);
 for(let s=-8;s<WW+8;s+=9+rr()*10)add(M,F.m,s,HH-8+rr()*18);
 for(let s=0;s<WW;s+=34+rr()*30)add(M,F.b,s,HH+3+rr()*5);
 for(let s=-6;s<HH+10;s+=6+rr()*8){add(B,F.s,-2+rr()*8,s);add(B,F.s,WW+2-rr()*8,s)}
 for(let s=-4;s<HH+10;s+=9+rr()*10){add(M,F.m,2+rr()*8,s);add(M,F.m,WW-2-rr()*8,s)}
 for(let s=0;s<HH;s+=30+rr()*30){add(M,F.b,4+rr()*8,s);add(M,F.b,WW-4-rr()*8,s)}
 for(let s=2;s<WW;s+=12+rr()*16){add(M,bu[i],s,13+rr()*6);add(M,bu[i],s+5,HH-8+rr()*6)}
 for(let s=6;s<HH;s+=14+rr()*16){add(M,bu[i],8+rr()*6,s);add(M,bu[i],WW-8-rr()*6,s)}
 bcv=mk(WW,HH,x=>{
  B.sort((a,b)=>a.y-b.y).forEach(o=>put(x,o))});
 borderFront=M.map(o=>{const w=o.im.width,h=o.im.height,ob={y:o.y};ob.f=()=>{if(w==16){put(g,o);return}const sh=o.top?Math.round(h*.7):h,rx=o.x-(w>>1),ry=o.top?o.y-sh:o.y-(h-3),a=behindA(ob,rx,ry,w,sh,o.y);if(a<.99)g.globalAlpha=a;put(g,o);g.globalAlpha=1};return ob})}
function build(i){const L=LOC[i],r=rnd(L.seed);GW=L.gw||20;GH=L.gh||12;WW=GW*T;HH=GH*T;grid=makeGrid(L);
 if(i==3&&!fl.gate)grid[5][19]=grid[6][19]='G';
 const rr=rnd(L.seed+9),isP=c=>c=='p'||c=='=';gcv=mk(WW,HH,x=>{
 for(let y=0;y<GH;y++)for(let t=0;t<GW;t++){const c=grid[y][t],px=t*T,py=y*T,pa=c=='p',st=c=='=';
  R(x,px,py,T,T,pa?L.c.p:st?L.c.s:c=='~'?'#2c5272':L.c.g);
  if(pa){for(let k=0;k<4;k++){const a=px+rr()*13|0,b=py+rr()*13|0;R(x,a,b,2,1,'#0000002a');R(x,a+1,b+1,1,1,'#ffffff30')}}
  else if(st){R(x,px,py,T,1,'#ffffff30');R(x,px,py,1,T,'#ffffff1a');R(x,px,py+T-1,T,1,'#0000004a');R(x,px+T-1,py,1,T,'#0000004a');for(let k=0;k<2;k++){const a=px+3+rr()*9|0,b=py+3+rr()*9|0;R(x,a,b,3,1,'#0000003a');R(x,a+2,b+1,1,2,'#0000003a')}if(rr()<.25){const a=px+rr()*12|0,b=py+3+rr()*9|0;R(x,a,b,3,2,'#3a6a3a');R(x,a+1,b-1,1,1,'#5a9a4a')}}
    else if(c=='~'){for(let k=0;k<3;k++){const a=px+rr()*12|0,b=py+rr()*13|0;R(x,a,b,3,1,'#5a8aa8');R(x,a+1,b+1,2,1,'#1c3a52')}if(rr()<.2)R(x,px+rr()*13|0,py+rr()*13|0,2,2,'#8ab8d0');{const nw=(dx,dy)=>{const q=grid[y+dy];return q&&q[t+dx]=='~'};if(!nw(0,-1))R(x,px,py,T,2,'#16303f');if(!nw(0,1))R(x,px,py+T-2,T,2,'#7aa0b0');if(!nw(-1,0))R(x,px,py,2,T,'#1c3a50');if(!nw(1,0))R(x,px+T-2,py,2,T,'#1c3a50')}}
    else{for(let k=0;k<3;k++){const a=px+1+(rr()*12|0),b=py+1+(rr()*12|0);R(x,a,b+1,1,1,L.c.g2);R(x,a+1,b,1,2,L.c.g2);R(x,a+2,b+1,1,1,L.c.g2)}
   for(let k=0;k<2;k++)R(x,px+rr()*15|0,py+rr()*15|0,1,1,'#ffffff26');
   if(c=='.'&&L.tsh!='road'&&rr()<.07*(i<2?2:1)){const fc=['#f4f0e0','#f0d050','#e86a8a','#8ab0ff'][rr()*4|0],fx=px+2+rr()*11|0,fy=py+2+rr()*10|0;R(x,fx,fy,2,2,fc);R(x,fx,fy+2,1,1,'#2a5a2a')}}}
 for(let y=0;y<GH;y++)for(let t=0;t<GW;t++){if(!isP(grid[y][t]))continue;const px=t*T,py=y*T,nb=(dx,dy)=>{const r=grid[y+dy];return r&&r[t+dx]!==undefined&&!isP(r[t+dx])};
  for(let i=0;i<T;i++){if(nb(0,-1)){R(x,px+i,py,1,1,rr()<.2?L.c.g2:'#00000045');if(rr()<.5)R(x,px+i,py+1,1,1,'#00000028')}
   if(nb(0,1)){R(x,px+i,py+T-1,1,1,rr()<.2?L.c.g2:'#00000045');if(rr()<.5)R(x,px+i,py+T-2,1,1,'#00000028')}
   if(nb(-1,0)){R(x,px,py+i,1,1,rr()<.2?L.c.g2:'#00000045');if(rr()<.5)R(x,px+1,py+i,1,1,'#00000028')}
   if(nb(1,0)){R(x,px+T-1,py+i,1,1,rr()<.2?L.c.g2:'#00000045');if(rr()<.5)R(x,px+T-2,py+i,1,1,'#00000028')}}}
 if(window.SCN)SCN.ground(x,grid,L,i,GW,GH);
});
 stat=[];const lf=L.c.tl;
 for(let y=0;y<GH;y++)for(let t=0;t<GW;t++){const c=grid[y][t],by=y*T+T;
  if(c=='T'){if(!(t==0||t==GW-1||y==0||y==GH-1)){const o={y:by};o.f=()=>{const im=tr[i][(t*7+y*3)%tr[i].length],dx=t*T+8-(im.width>>1),dy=by-(im.height-3),a=behindA(o,dx,dy,im.width,im.height,by);if(a<.99)g.globalAlpha=a;g.drawImage(im,dx,dy);g.globalAlpha=1};stat.push(o)}}
  else if(c=='b')stat.push({y:by-4,f:()=>g.drawImage(bu[i],t*T,by-12)});
  else if(c=='r')stat.push({y:by-4,f:()=>g.drawImage(rk[i],t*T,by-12)});
  else if(c=='#')stat.push({y:by-4,f:()=>g.drawImage(wl[i],t*T,by-20)});
  else if(c=='P')stat.push({y:by-2,f:()=>g.drawImage(pl[i],t*T,by-36)});
  else if(c=='G')stat.push({y:by,f:()=>g.drawImage(gt[i],t*T,by-22)});
  else if(c=='F')stat.push({y:by,f:()=>{R(g,t*T+2,by-4,12,3,'#3a2a20');R(g,t*T+4,by-6,8,2,'#5a3a20');const fh=6+Math.sin(tm*14)*2;R(g,t*T+5,by-6-fh,6,fh,'#e86020');R(g,t*T+6,by-6-fh+2,4,fh-2,'#ffb030');R(g,t*T+7,by-8,2,3,'#fff0a0')}})
  else if(window.SCN&&SCN.PROPS.includes(c))stat.push(SCN.obj(c,t,y,i,grid,L))}
 L.o.forEach(o=>{const ob={y:(o.y+o.h)*T};ob.f=()=>{const sx=o.x*T,by=(o.y+o.h)*T,sy=by-72,a=behindA(ob,sx+4,sy,72,60,by);if(a<.99)g.globalAlpha=a;g.drawImage(hs[o.k],sx,sy);houseFx(o.k,sx,sy);g.globalAlpha=1};stat.push(ob)});
 if(L.in){bcv=mk(WW,HH,()=>{});borderFront=[]}else buildBorder(i);en=[];dr=[];pj=[];pt=[];pf=[];ft=[];for(let k=0;k<26;k++)pt.push({x:Math.random()*W,y:Math.random()*H,ph:Math.random()*6,s:.3+Math.random()});
 if(!fl['clr'+i]&&!(i==5&&fl.win))L.en.forEach(e=>en.push(spawn(e[0],e[1],e[2])));had=en.length}
let mute=false,fd=0,hst=0,dstT=0,bfl=[],lfs=[];
function initAmb(i){bfl=[];lfs=[];const R_=Math.random;
 if(i==0||i==2)for(let k=0;k<(i?4:7);k++)bfl.push({x:20+R_()*280,y:30+R_()*120,a:R_()*6.28,ph:R_()*6,c:['#f4f0e0','#f0d050','#e86a8a','#8ab0ff'][k%4]});
 const lc=LOC[i].lf||(i==2?['#b8501e','#e08a2a','#f2c24a']:i==1?['#2f6a30','#4a8a3a','#6a5030']:i==4?['#6a7a30','#8a6a30','#4a6a2a']:null);
 if(lc)for(let k=0;k<(i==2?12:8);k++)lfs.push({x:R_()*W,y:R_()*H,ph:R_()*6,c:lc[k%lc.length]})}
function enter(i,x,y,first){loc=i;ah=[];if(!first&&fl&&P)fl.cp=mkCP(i,Math.round(x),Math.round(y));for(let k=0;k<14;k++)ah.push({x,y});P.x=x;P.y=y;build(i);ban=2.6;fd=.7;initAmb(i);if(!first)sv()}
function spawn(t,tx,ty){const d={slime:[2,22,6],wolf:[3,26,7],bandit:[3,34,6],captain:[10,38,8],wisp:[2,20,6],boss:[26,22,14]}[t];return{t,x:tx*T+8,y:ty*T+14,hp:d[0],mhp:d[0],sp:d[1],r:d[2],tm:1+Math.random(),st:0,kb:0,vx:0,vy:0,fl:0,f:1,dx:0,dy:0,hid:-1,sm:3}}
/* ---------- коллизии ---------- */
const SOL='TbrHP#GF~'+(window.SCN?SCN.PROPS:'');
const sol=(x,y)=>{const a=x>>4,b=y>>4;if(a<0||a>=GW||b<0||b>=GH)return false;return SOL.includes(grid[b][a])};
const free=(x,y,h,hh)=>!(sol(x-h,y-hh)||sol(x+h,y-hh)||sol(x-h,y-1)||sol(x+h,y-1));
const blk=(x,y)=>{const L=LOC[loc];for(const r of L.rd||[])if(Math.abs(x-(r.x*T+8))<8&&Math.abs(y-(r.y*T+13))<4)return true;for(const n of L.npc)if(Math.abs(x-(n.x*T+8))<9&&Math.abs(y-(n.y*T+15))<6)return true;for(const c of L.ch)if(Math.abs(x-(c.x*T+8))<9&&Math.abs(y-(c.y*T+14))<5)return true;return false};
function movP(dx,dy){let nx=P.x+dx;if(free(nx,P.y,4,5)&&!blk(nx,P.y))P.x=nx;let ny=P.y+dy;if(free(P.x,ny,4,5)&&!blk(P.x,ny))P.y=ny}
function movE(e,dx,dy){const h=Math.min(e.r,8),hh=e.r>10?9:5;let nx=e.x+dx;if(free(nx,e.y,h,hh)&&nx>8&&nx<WW-8)e.x=nx;let ny=e.y+dy;if(free(e.x,ny,h,hh)&&ny>12&&ny<HH-2)e.y=ny}
/* ---------- речь ---------- */
const say=(L,cb)=>{dlg={L,i:0,c:0,cb};};
function talk(n){const f=fl;let L;if(n.tk&&TK[n.tk]){TK[n.tk](f);return}
 if(n.id=='miren'){if(!f.met){f.met=1;L=['Мирен|Ещё один рыцарь Ветви... Лес шепчет твоё имя, Эйдан, уже три ночи.','Мирен|Тропа на восток ведёт в чащу. Но сперва — три слизня съели мой огород. Прогони их, и я отплачу.']}
  else if(!f.mdone&&kills.slime<3)L=['Мирен|Слизней осталось '+(3-kills.slime)+'. Они у моей хижины и на тропе.'];
  else if(!f.mdone){f.mdone=1;inv.potion+=2;addXp(10);L=['Мирен|Мой огород спасён! Возьми два зелья.','Мирен|И запомни: Страж Леса когда-то был человеком. В Корневой Ограде спроси кузнеца Хельгу.'];toast='Получено: Зелье ×2';tt=3}
  else L=['Мирен|Иди на восток, рыцарь. Не доверяй туману.']}
 if(n.id=='tobi')L=f.s1?['Тоби|Ты нашёл мой тайник?! Тогда ты — настоящий герой!']:['Тоби|Я прячусь здесь с Ночи Теней. Не ходи в лес без меча!','Тоби|А ещё... в тёмном лесу, на севере, за кустами что-то блестит. Вход — с южной стороны!'];
 if(n.id=='helga'){if(!f.h1){f.h1=1;L=['Хельга|Рыцарь Ветви? Я думала, вас больше нет.','Хельга|Бандиты из лагеря (южнее тёмного леса) украли Рунный ключ. Он открывает врата в руины на севере.','Хельга|Принеси его — перекую твой клинок.']}
  else if(inv.key&&!f.upg){f.upg=1;P.dmg++;addXp(15);L=['Хельга|Ключ! Дай-ка клинок... Готово — он режет глубже.','Хельга|(Урон меча +1.) Врата на севере деревни. Там ждёт то, что осталось от Ветви.','Хельга|А ещё я торгую: зелье — 20 монет, просто подойди и поговори.']}
  else if(f.upg){if(inv.coin>=20){inv.coin-=20;inv.potion++;sfx(520,.2,'triangle');toast='Куплено: Зелье (−20◎)';tt=3;L=['Хельга|Держи зелье. Береги себя, Эйдан.']}else L=['Хельга|Зелье стоит 20 монет — их роняют враги. Врата — на севере.']}
  else L=['Хельга|Лагерь — на юг от тёмного леса. Капитан носит ключ на шее.']}
 if(n.id=='plaque')L=['Плита|«Тот, кто хранил лес, стал его тенью. Он ждёт за вратами востока.»','Плита|«Лишь тот, кто помнит его имя, вернёт ему покой. Имя — Олвин.»'].concat(f.p?[]:['Эйдан#surprised|Олвин... Это имя мне знакомо. Откуда?']);if(n.id=='plaque')f.p=1;
 say(L,sv)}
function chest(c){const k='c'+c.id;if(fl[k])return;fl[k]=1;let t=[];for(const a in c.gi){inv[a]=(inv[a]||0)+c.gi[a];t.push(ITEM[a]+(c.gi[a]>1?' ×'+c.gi[a]:''))}if(c.gi.amulet){P.mhp+=2;P.hp=P.mhp;t.push('макс. здоровье +2')}if(c.id=='s1')fl.s1=1;burst(c.x*T+8,c.y*T+4,'#ffe080',14);addXp(5);toast='Сундук: '+t.join(', ');tt=3;sfx(660,.25,'triangle');sv()}
function interact(){const L=LOC[loc];const fx=P.x+[0,0,-1,1][P.d]*10,fy=P.y-4+[1,-1,0,0][P.d]*10;
 for(const n of L.npc)if(!n.hid&&Math.hypot(n.x*T+8-fx,n.y*T+11-fy)<17){talk(n);return}
 for(const c of L.ch)if(Math.hypot(c.x*T+8-fx,c.y*T+10-fy)<17){chest(c);return}
 for(let k=0;k<(L.rd||[]).length;k++){const q=L.rd[k];if(Math.hypot(q.x*T+8-fx,q.y*T+10-fy)<17){readRd(q,k);return}}
 if(fl.ast&&ah[0]&&Math.hypot(ah[0].x-P.x,ah[0].y-P.y)<30){chm={s:0};return}
 for(const o of L.o){const dx=o.x*T+40,dy=(o.y+o.h)*T-6;if(Math.hypot(fx-dx,fy-dy)<22){toast=o.t||({hut:'Дом Мирен. Из трубы тянет травяным чаем.',forge:'Горн Хельги. От двери веет жаром.',ruin:'Двери давно сгнили. Внутри — лишь эхо.',tent:'Палатка бандитов. Пахнет дымом и элем.'})[o.k];tt=2.5;return}}
 const tx=fx>>4,ty=fy>>4;if(grid[ty]&&grid[ty][tx]=='G'){if(inv.key){inv.key=0;fl.gate=1;grid[5][19]=grid[6][19]='p';build(3);toast='Врата открыты!';tt=3;sfx(120,.6,'sawtooth');sv()}else{toast='Врата заперты. Нужен Рунный ключ.';tt=2.5}}}
/* ---------- бой ---------- */
function hurt(n,fx,fy){if(P.iv>0)return;P.hp-=n;P.iv=1.1;burst(P.x,P.y-10,'#e83a4a',9);fnum(P.x,P.y-26,'-'+n,'#ff6070');shake=.25;sfx(120,.2,'sawtooth');const d=Math.hypot(P.x-fx,P.y-fy)||1;P.kx=(P.x-fx)/d*130;P.ky=(P.y-fy)/d*130;P.kb=.15;if(P.hp<=0){P.hp=0;if(fl.sd)rbdPend=1;else{S='dead';P.dd=tm;dlg=null;chm=null;deadT=0;sfx(70,.9,'sawtooth',.06)}}}
function kill(e){sfx(200,.2,'triangle');const i=en.indexOf(e);en.splice(i,1);
 burst(e.x,e.y-8,e.t=='wisp'?'#90d8ff':e.t=='slime'?'#6ae080':'#ff8a4a',16);
 const xv={slime:3,wolf:5,bandit:6,captain:20,wisp:4,boss:0}[e.t]||0,cn=1+(Math.random()*(e.t=='captain'?20:4)|0);
 if(e.t!='boss'){inv.coin+=cn;fnum(e.x,e.y-22,'+'+cn+'◎','#f0d060');addXp(xv)}
 if(e.t=='slime')kills.slime++;if(e.t=='wolf')kills.wolf++;
 if(Math.random()<.35||e.t=='captain')dr.push({x:e.x,y:e.y,t:'h'});
 if(e.t=='captain'){fl.key=1;inv.key=1;say(['Капитан|Проклятый... ключ... теперь он твой.','Получен Рунный ключ. Хельга в Корневой Ограде знает, что с ним делать.'],sv)}
 if(e.t=='boss'){fl.win=1;en.length=0;pj.length=0;burst(e.x,e.y-14,'#c090ff',50);sv();setTimeout(()=>{S='end';tn=0},1500)}
 if(had>0&&!en.length&&loc!=5){fl['clr'+loc]=1;sv()}}
function upE(e,dt){const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d;e.tm-=dt;if(e.fl>0)e.fl-=dt;if(Math.abs(dx)>2)e.f=dx>0?1:-1;
 if(e.kb>0){e.kb-=dt;movE(e,e.vx*dt,e.vy*dt);return}
 let vx=0,vy=0,t=e.t;
 if(t=='slime'){if(e.st==0){if(e.tm<0){e.st=1;e.tm=.45}}else{vx=ux*e.sp*2.4;vy=uy*e.sp*2.4;if(e.tm<0){e.st=0;e.tm=.9+Math.random()}}}
 else if(t=='wisp'){const s=Math.sin(tm*2+e.hid);const px=-uy,py=ux;vx=(ux*(d>70?1:-.5)+px*s)*e.sp;vy=(uy*(d>70?1:-.5)+py*s)*e.sp;if(e.tm<0&&d<150){e.tm=2.2;pj.push({x:e.x,y:e.y-8,vx:ux*70,vy:uy*70,l:3})}}
 else{const dash=t=='wolf'||t=='captain'||t=='boss';
  if(e.st==0){vx=ux*e.sp*(t=='wolf'&&d>110?.5:1);vy=uy*e.sp*(t=='wolf'&&d>110?.5:1);if(dash&&e.tm<0&&d<(t=='boss'?200:100)){e.st=1;e.tm=t=='boss'?.6:.5;e.dx=ux;e.dy=uy}
   if(t=='boss'){e.rg=(e.rg||4)-dt;if(e.rg<0){const p2=e.hp<e.mhp/2,n=p2?12:8;e.rg=p2?3.5:5.5;for(let a=0;a<n;a++){const an=a/n*6.28+tm;pj.push({x:e.x,y:e.y-12,vx:Math.cos(an)*60,vy:Math.sin(an)*60,l:3.5})}sfx(70,.5,'sawtooth');shake=.2}
    e.sm-=dt;if(e.sm<0){e.sm=6;if(en.length<5){en.push(spawn('slime',Math.floor(e.x/T)+(Math.random()<.5?-2:2),Math.floor(e.y/T)));sfx(90,.4,'sawtooth')}}}}
  else if(e.st==1){if(e.tm<0){e.st=2;e.tm=t=='boss'?.6:.45}}
  else if(e.st==2){const sp=t=='boss'?(e.hp<e.mhp/2?190:150):150;vx=e.dx*sp;vy=e.dy*sp;if(e.tm<0){e.st=0;e.tm=(t=='boss'?2.4:1.3)+Math.random()}}}
 if(t=='boss'&&e.st==0&&e.hp<e.mhp/2){vx*=1.5;vy*=1.5}
 movE(e,vx*dt,vy*dt);
 if(d<e.r+5&&P.iv<=0&&!(e.st==1)){hurt(t=='boss'||t=='captain'?3:2,e.x,e.y)}}
/* ---------- рисование существ ---------- */
/* ---------- рыцарь: анимации ---------- */
function kBlade(cx,cy,a){const ca=Math.cos(a),sa=Math.sin(a),px=r=>cx+ca*r,py=r=>cy+sa*r*.8;
 for(let r=0;r<=16;r++)R(g,px(r)-1,py(r)-1,4,4,EO);
 for(let k=-1;k<=1;k+=2)R(g,px(4)-sa*k*3-1,py(4)+ca*k*2.4-1,4,4,EO);
 for(let r=0;r<=3;r++)R(g,px(r),py(r),2,2,'#aab6c8');
 for(let r=4;r<=16;r++)R(g,px(r),py(r),2,2,r>14?'#fff':r%4?'#e8eef6':'#c4ceda');
 for(let k=-1;k<=1;k+=2)R(g,px(4)-sa*k*2.2,py(4)+ca*k*1.8,2,2,'#c0a040')}

const KPAL={h:'#3a261a',H:'#7a5638',b:'#2a1a12',s:'#d9a883',S:'#b8896a',T:'#8a6a50',r:'#b86a6a',p:'#c88a78',M:'#9a5a50',w:'#fff',V:'#12161e',e:'#4f9a5e',
 g:'#c2c6cc',G:'#9ea2aa',d:'#787c86',D:'#5c606a',L:'#6e6e78',u:'#4a4a54',U:'#32323a',N:'#1e1e24',B:'#4a3a28',y:'#a8884a',
 c:'#4a4044',C:'#302a2e',K:'#6a5438',o:'#44301f',O:'#2e2014'};
const KR=a=>a.map(s=>[...s].reverse().join(''));
const KM={
HF:[".h..hh.h.h.","hhhhHHhhhhh","hhHhhHHhhhh","hhhhhhhHhhh","hhshhhshhsh","hsshsssshsh","hbbbsssbbbh","hrwVeseVwsh","hreVeseVesh","hrsTsSsTsTh","..sTsMsTs.."],
HB:[".h.hh.hh.h.","hhhhHHhhhhh","hhHhhhHhhhh","hhhhhHhhhhh","hhhhHhhhHhh","hhHhhhhhhhh","hhhDhhhhDhh","hhhhhhhhhhh","hhDhhhhhDhh",".hh.hhhh.h.","...ssSss..."],
HS:[".h.hh.hhh.","hhhhHHhhhh","hhhHhhHhhh","hhhhhhhhhh","hhhhhhhhhhh","hhhhhhhsss","hhhhhhsbbb","hhhhhSswVe","hhhhhSseVe","hhhhhhsTsTs",".....sTMs."],
TF:[".GgggggD.","GggLuUgdD","GggLuUgdD","GggLuUgdD","GgdLuUgdD","GggLyUgdD","GggLuUgdD","BBBByBBBB",".GgLuUgD.",".GgLuUdD.","..dLuUdd.."],
TB:[".GuuuuuuuD.","UuLuUuuUuUN","UuLuUuuUuUN","UuLuUuuUuUN","UuLuUuuUuUN","UuLuUuuUuUN","UuLuUuuUuUN","UuLuUuuUuUN","UuLuUuuUuUN","UuLuUuuUuUN","UUUUUUUUUUN",".UUNNUUNNU.","..NN.NN.NN."],
TS:[".GgggD.","GggggdD","GggggdD","GggggdD","GggggdD","GggggdD","BBBBBBy",".GgguuD",".GgguuD","..gguuD"],
AL:[".gggG","gggGd","GGGdD",".ggGD",".GgdD",".cccC",".ccCC",".ccC.","..cc."],
AC:[".Luuu","LuuuU","GuuUD",".ggGD",".GgdD",".cccC",".ccCC",".ccC.","..cc."],
AS:[".gggG","gggGd","GGGdD",".GgdD",".GgdD",".cccC",".ccCC",".ccC.","..cc."],
CR:[".uuuL",".uuuU",".uuUU",".uuUU",".uUUN",".uUUN",".UUNN","..UNN","..UN."],
CS:[".uuuU","uuuuU","uuuUU","uuuUU","uuUUN","uuUUN","uUUNN","uUUNN","UUNNN","UNNN.","NN.N."],
BF:["KKKKK.","ooooo.","ooooo.","oooooo","OOOOOO"],
BS:["KKKKK..","ooooo..","oooooo.","ooooooo","OOOOOOO"]};
KM.AR=KR(KM.AC);
function dK(x,y,d,mv,at){x=Math.round(x);y=Math.round(y);
 const rl=P.rl>0,hf=P.kb>0&&!rl,fl=P.iv>1.0&&!rl,wp=P.wp||0,s=Math.sin(wp),c=Math.cos(wp),WN=.26,dk=tm<(P.dk||0),
 p=at>0?Math.min(1,1-at/.3):0,tt=Math.max(0,(p-WN)/(1-WN)),bs=[Math.PI/2,-Math.PI/2,Math.PI,0][d],dr=swing%2?1:-1,
 bb=at>0?(p<WN?1:0):hf?1:mv?(Math.abs(s)<.45?-1:0):(Math.sin(tm*(P.hp<=2?5:2.2))>.3?1:0),
 l1=mv?Math.max(0,Math.round(c*2.2)):0,l2=mv?Math.max(0,Math.round(-c*2.2)):0,sg=mv?Math.round(s*3.6):0,
 aL=hf?-3:mv?-Math.round(c*2):0,aR=hf?-3:mv?Math.round(c*2):0,
 pl=Math.round(Math.sin(tm*4)+(mv?s:0)),cw=Math.round(Math.sin(tm*3.5)*.8+(mv?Math.sin(wp-1)*2:0)),
 gl=!mv&&!at&&!dk&&Math.floor(tm*2)%11==0,
 St='#9ea2aa',Sd='#787c86',Sl='#c2c6cc',Bl='#4a4a54',Rd='#3a261a',Bt='#4a3020',Gd='#a8884a',Sw='#e8eef6',Vi='#12161e',Ca='#32323a',Bo='#e0e8f0',Lb='#4a3a28';
 ell(x,y-1,rl?5:8,2,'#0006');
 if(rl){const q=Math.hypot(P.rd[0],P.rd[1])||1,ux=P.rd[0]/q,uy=P.rd[1]/q,sn=P.rd[0]?Math.sign(P.rd[0]):(P.rd[1]>0?1:-1),pr=1-P.rl/.28,ga=g.globalAlpha;
  for(let k=3;k>=0;k--){g.globalAlpha=ga*(k?.36-k*.08:1);g.save();g.translate(Math.round(x-ux*k*6),Math.round(y-7-uy*k*5));g.rotate((pr-k*.09)*Math.PI*2*sn);
   PP([[-5,-6,10,12,St],[-6,-5,12,10,St],[-6,0,5,5,Ca],[-1,-7,6,4,Sl],[0,-5,4,1,Vi,0],[3,-10,2,3,Rd],[2,0,4,5,Bl],[-5,-5,2,10,Sd,0]],0);g.restore()}
  g.globalAlpha=ga;return}
 let lx=0,ly=0;if(at>0){const m=p<WN?-1.2*Math.sin(p/WN*Math.PI/2):tt<.45?-1.2+4*Math.sin(tt/.45*Math.PI/2):2.8*(1-(tt-.45)/.55);lx=[0,0,-1,1][d]*m;ly=[1,-1,0,0][d]*m}
 const swordFx=()=>{if(!(at>0))return;
  const e=Math.min(1,tt/.55),ea=1-Math.pow(1-e,3),a0=bs-dr*1.4,aS=a0-dr*.35,a2=bs+dr*1.4,a=p<WN?a0-dr*.35*(p/WN):aS+(a2-aS)*ea,
   cx=x+Math.round(lx),cy=y-14+bb+Math.round(ly),fade=1-Math.max(0,(tt-.55)/.45);
  if(p>=WN){for(let k=0;k<=14;k++){const f=k/14,ak=aS+(a-aS)*f;g.globalAlpha=(.12+.65*f)*fade;R(g,cx+Math.cos(ak)*15,cy+Math.sin(ak)*12,3,3,k>11?'#fff':'#8ad8ff');if(k%2)R(g,cx+Math.cos(ak)*11,cy+Math.sin(ak)*8.8,2,2,'#8ad8ff')}g.globalAlpha=1}
  kBlade(cx,cy,a)};
 const side=d>1,X=side?0:x;
 if(d==1)swordFx();
 g.save();g.translate(Math.round(lx)+(side?x:0),Math.round(ly));if(d==2)g.scale(-1,1);
 const A=[];
 const mp=(ox,oy,rows,dy)=>{rows.forEach((q,j)=>{let i=0;while(i<q.length){const ch=q[i];if(ch=='.'){i++;continue}let k=i;while(k<q.length&&q[k]==ch)k++;A.push([X+ox+i,y-32+oy+j+dy,k-i,1,KPAL[ch]]);i=k}})},
  U=(dx,r,w,h,c,o)=>{const q=[X+dx,y-32+r+bb,w,h,c];if(o===0)q.push(0);A.push(q)},
  Lg=(dx,r,w,h,c,o)=>{const q=[X+dx,y-32+r,w,h,c];if(o===0)q.push(0);A.push(q)};
 const legsF=()=>{Lg(-5,22,5,5-l1,St);Lg(-5,22,2,5-l1,Sl,0);mp(-6,27,KM.BF,-l1);
  Lg(1,22,5,5-l2,Sd);Lg(1,22,2,5-l2,St,0);mp(1,27,KM.BF,-l2)};
 const banner=dx=>{U(dx,3,2,16,'#c8a060');U(dx+2,3,5,6,'#d8405a');U(dx+2,3,5,1,'#f06a7a',0)};
 if(d==0){
  if(!at&&!dk){U(8,6,2,11,Sw);U(8,6,1,11,Sl,0);U(6,17,5,1,Gd);U(8,18,2,3,Lb)}
  if(dk)banner(8);
  mp(5,14,KM.CR,bb+(cw>0?1:0));
  legsF();
  mp(-4,11,KM.TF,bb);
  mp(-9,12,KM.AL,bb+aL);mp(5,12,KM.AR,bb+aR);
  mp(-5,0,KM.HF,bb)}
 else if(d==1){
  legsF();
  mp(-5,11,KM.TB,bb);
  if(!at&&!dk){U(6,12,2,2,Lb);U(4,14,2,2,Lb);U(2,16,2,2,Lb);U(0,18,2,2,Lb);U(-2,20,2,2,Lb);U(6,10,5,1,Gd);U(8,7,2,3,Lb);U(8,6,2,1,Gd,0)}
  if(dk)banner(8);
  mp(-9,12,KM.AL,bb+aL);mp(5,12,KM.AR,bb+aR);
  mp(-5,0,KM.HB,bb)}
 else{
  mp(-8+cw,13,KM.CS,bb);
  Lg(-3-sg,22,5,5-l2,Sd);mp(-4-sg,27,KM.BS,-l2);
  Lg(-3+sg,22,5,5-l1,St);Lg(-3+sg,22,2,5-l1,Sl,0);mp(-4+sg,27,KM.BS,-l1);
  mp(-3,11,KM.TS,bb);
  if(dk)banner(4);
  else if(!at){U(6,6,2,11,Sw);U(6,6,1,11,Sl,0);U(3,17,6,1,Gd);U(5,18,2,3,Lb);U(1,17,5,3,'#58484c');U(1,17,5,1,'#6c5a5e',0)}
  mp(-3,12,KM.AS,bb+aL);
  mp(-5,0,KM.HS,bb)}
 PP(A,fl);
 if(gl&&d!=1){const gx=X+(d==0?9:7),gy=y-26+bb;R(g,gx-2,gy,5,1,'#fff');R(g,gx,gy-2,1,5,'#fff')}
 g.restore();
 if(d!=1)swordFx()}
function dKdead(x,y,f){PP([[x+4,y-5,7,4,'#6c707a'],[x+10,y-4,3,4,'#4a3020'],[x-8,y-7,13,7,'#9ea2aa'],[x-9,y-4,16,4,'#32323a'],[x-8,y-7,13,2,'#c2c6cc',0],[x-14,y-10,8,8,'#d9a883'],[x-14,y-11,9,4,'#3a261a'],[x-13,y-6,4,1,'#12161e',0],[x-3,y-6,5,5,'#4a4a54'],[x-14,y-1,26,2,'#e8eef6']],f)}
function kFall(x,y){const t=tm-(P.dd||0),f=t<.1&&Math.floor(t*40)%2==0;
 if(t<.62){const q=Math.max(0,(t-.12)/.5),ang=(1-Math.min(1,q*q))*Math.PI/2;g.save();g.translate(x+7,y-2);g.rotate(ang);g.translate(-(x+7),-(y-2));dKdead(x,y,f);g.restore();return}
 if(!P.dl){P.dl=1;burst(x,y-2,'#cdbd96',12);sfx(70,.25,'sawtooth',.06)}
 const u=(t-.62)/.18,hop=u<1?-Math.round(2*Math.sin(u*Math.PI)):0;dKdead(x,y+hop,0)}
const EO='#0e0a14';
const PP=(a,f)=>{a.forEach(q=>{if(q[5]!==0)R(g,q[0]-1,q[1]-1,q[2]+2,q[3]+2,f?'#fff':(q[5]||EO))});a.forEach(q=>R(g,q[0],q[1],q[2],q[3],f?'#fff':q[4]))};
const ell=(cx,cy,rx,ry,c)=>{g.fillStyle=c;const n=Math.floor(ry);for(let j=-n;j<=n;j++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(j*j)/(ry*ry+.01))));g.fillRect(Math.round(cx-w),Math.round(cy+j),w*2+1,1)}};
function dSlime(e,x,y,f,ph){const st=e.st,p=st==1?Math.min(1,Math.max(0,1-e.tm/.45)):0,jp=Math.sin(p*Math.PI),lift=Math.round(jp*8),pre=st==0&&e.tm<.35,br=Math.sin(tm*4+ph),c=a=>f?'#fff':a;
 let rx=7+br*.6,ry=5.5-br*.6;if(pre){rx=8.5;ry=4}if(st==1){rx=6;ry=7.5}
 ell(x,y-1,rx-jp*2.5,2,'#0006');const cy=y-Math.floor(ry)-lift-1;
 ell(x,cy+1,rx+1,ry+1,c('#0f3a22'));ell(x,cy,rx,ry,c('#2a9e4a'));
 if(f)return;
 ell(x,cy-1,rx-1.5,ry-1.5,'#47cf68');R(g,x-rx+1,cy+Math.floor(ry)-1,Math.round(rx*2-1),1,'#1a7a38');ell(x+Math.sin(tm*1.5+ph)*2,cy+1,2.5,1.5,'#23904a');
 R(g,x-3+Math.round(Math.sin(tm*2+ph)*2),cy+Math.floor(ry)-3-Math.round((tm*3+ph)%2),1,1,'#b8ffc8');
 ell(x-rx*.45,cy-ry*.5,rx*.28,ry*.2,'#b4fcc4');R(g,x-rx*.45-2,cy-ry*.5-1,1,1,'#fff');
 const ex=e.f>0?1:0,ey=cy-1;
 [-4,1].forEach(o=>{R(g,x+o,ey,3,3,'#fff');R(g,x+o+(ex?2:0),ey+1,1,2,'#101')});
 if(pre||st==1){R(g,x-5,ey-2,3,1,'#0f3a22');R(g,x-3,ey-1,1,1,'#0f3a22');R(g,x+3,ey-2,3,1,'#0f3a22');R(g,x+3,ey-1,1,1,'#0f3a22')}
 if(st==1){R(g,x-1,cy+3,3,2,'#0f3a22');R(g,x,cy+4,1,1,'#f66')}else R(g,x-1,cy+3,3,1,'#14602c')}
function dWolf(e,x,y,f,ph){const st=e.st,dash=st==2,cr=st==1,cyc=tm*(dash?17:9)+ph,sh=cr?(Math.floor(tm*30)%2):0,bob=cr?2:dash?0:Math.round(Math.sin(cyc*2)*.7),hd=cr?2:dash?-1:0,
 lg=o=>({lift:dash?2:Math.max(0,Math.round(Math.sin(cyc+o)*3)),sw:Math.round(Math.cos(cyc+o)*(dash?4:2))}),
 D='#3a3e4c',M='#666a7a',L='#9a9eae',B='#c4c6d2',eye=cr||dash?'#ff3030':'#ffd040',tl=Math.round(Math.sin(tm*(cr?26:7)+ph)*2),
 L1=lg(0),L2=lg(Math.PI),L3=lg(Math.PI*.5),L4=lg(Math.PI*1.5),
 leg=(lx,l,col)=>[[lx+l.sw,-7+bob,3,7-bob-l.lift,col],[lx+l.sw-1,-2-l.lift,5,2,'#2a2e3a']];
 ell(x,y-1,11,2,'#0006');g.save();g.translate(x+sh,y);g.scale(e.f,1);
 const A=[...leg(6,L2,D),...leg(-5,L4,D)];
 if(dash)A.push([-17,-12+bob,6,3,M],[-20,-12+bob,3,3,B]);else A.push([-13,-13+bob+tl,4,4,M],[-16,-16+bob+tl,4,4,M],[-18,-19+bob+tl,3,4,B]);
 A.push([-11,-14+bob,17,9,M],[-11,-14+bob,17,3,D],[-9,-7+bob,13,2,B,0],[-11,-12+bob,6,7,M],[-10,-10+bob,4,1,D,0],[-5,-13+bob,2,1,D,0],[-1,-13+bob,3,1,D,0],
  [4,-16+bob,6,10,L],[7,-18+bob+hd,5,6,M],[10,-19+bob+hd,7,7,M],[16,-16+bob+hd,5,3,L],[20,-16+bob+hd,2,2,'#14141c'],
  [11,-23+bob+hd,3,5,D],[15,-23+bob+hd,3,5,D],[12,-22+bob+hd,1,3,'#c08090',0],[15,-17+bob+hd,2,2,eye,0],[14,-18+bob+hd,4,1,D,0]);
 if(cr||dash)A.push([16,-12+bob+hd,5,3,'#7a1a24']);else A.push([16,-13+bob+hd,5,1,D,0]);
 A.push(...leg(5,L1,M),...leg(-6,L3,M));
 PP(A,f);if(!f&&(cr||dash)){R(g,17,-13+bob+hd,1,2,'#fff');R(g,20,-13+bob+hd,1,2,'#fff')}
 g.restore()}
function dHum(e,x,y,f,ph){const cp=e.t=='captain',st=e.st,cyc=tm*(st==2?16:9)+ph,l1=Math.max(0,Math.round(Math.sin(cyc)*2)),l2=Math.max(0,Math.round(Math.sin(cyc+Math.PI)*2)),bob=Math.round(Math.sin(cyc*2)*.6),sh=st==1?(Math.floor(tm*30)%3-1):0,eye=st?'#ff4040':'#101',A=[],W=[];
 ell(x,y-1,cp?12:8,2,'#0006');g.save();g.translate(x+sh,y);g.scale(e.f,1);
 if(!cp){const sk='#d6a878';
  A.push([-4,-7,3,5-l1,'#4a4034'],[-4,-3-l1,4,3,'#241a12'],[1,-7,3,5-l2,'#4a4034'],[1,-3-l2,4,3,'#241a12'],
   [-9,-17+bob,3,8,'#5a4428'],[-9,-10+bob,3,3,sk],
   [-6,-18+bob,12,12,'#6a5230'],[-6,-18+bob,4,12,'#3a2a1a'],[2,-18+bob,4,12,'#3a2a1a'],[-2,-18+bob,4,12,'#b8a888',0],
   [-6,-9+bob,12,2,'#2a1a10'],[-1,-9+bob,2,2,'#d0b040',0],[-5,-20+bob,10,3,'#8a2a2a'],
   [-4,-27+bob,8,8,sk],[-5,-30+bob,10,5,'#3a3a30'],[-5,-27+bob,2,6,'#3a3a30'],[3,-27+bob,2,6,'#3a3a30'],[-4,-23+bob,8,3,'#8a2a2a',0]);
  if(st==0)W.push([5,-17+bob,3,7,'#5a4428'],[6,-11+bob,3,3,sk],[7,-21+bob,2,10,'#d8dee8'],[5,-12+bob,6,1,'#6a4a20']);
  else if(st==1)W.push([5,-25+bob,3,8,'#5a4428'],[6,-27+bob,3,3,sk],[7,-40+bob,2,13,'#d8dee8'],[5,-27+bob,6,1,'#6a4a20']);
  else W.push([5,-18+bob,6,3,'#5a4428'],[10,-19+bob,3,3,sk],[12,-20+bob,11,2,'#d8dee8'],[11,-21+bob,1,5,'#6a4a20']);
  PP(A,f);PP(W,f);
  if(!f){R(g,-3,-26+bob,2,2,eye);R(g,1,-26+bob,2,2,eye);R(g,-3,-27+bob,6,1,'#2a1a10');
   if(st==0)R(g,7,-21+bob,1,8,'#fff');else if(st==1){R(g,7,-40+bob,1,12,'#fff');g.globalAlpha=.5;R(g,6,-42+bob,1,2,'#ff6060');g.globalAlpha=1}else{R(g,12,-20,10,1,'#fff');g.globalAlpha=.35;R(g,3,-26,18,5,'#fff');g.globalAlpha=1}}}
 else{const sk='#d0a070',cw=Math.round(Math.sin(tm*3+ph)*1.5);
  A.push([-10+cw,-26+bob,20,24,'#7a1a1a'],[-11+cw,-5,22,4,'#5a1212'],
   [-6,-10,4,10-l1,'#3a2a2a'],[-7,-4-l1,6,4,'#4a4e5a'],[2,-10,4,10-l2,'#3a2a2a'],[2,-4-l2,6,4,'#4a4e5a'],
   [-12,-20+bob,4,10,'#3a4050'],[-12,-11+bob,4,3,sk],
   [-8,-25+bob,16,16,'#4a5060'],[-8,-25+bob,16,3,'#6a7080'],[-2,-20+bob,4,5,'#a02a2a',0],[-8,-10+bob,16,3,'#2a1810'],[-2,-10+bob,4,3,'#d0b040',0],[-8,-7+bob,16,4,'#3a4050'],
   [-13,-27+bob,6,6,'#6a7080'],[7,-27+bob,6,6,'#6a7080'],[-13,-27+bob,6,1,'#d0a840',0],[7,-27+bob,6,1,'#d0a840',0],
   [-4,-34+bob,8,8,sk],[-6,-38+bob,12,6,'#5a6070'],[-1,-34+bob,2,5,'#5a6070'],[-4,-28+bob,8,3,'#3a2a20'],
   [-9,-44+bob,3,7,'#e8e0c0'],[-10,-46+bob,2,3,'#e8e0c0'],[6,-44+bob,3,7,'#e8e0c0'],[8,-46+bob,2,3,'#e8e0c0']);
  if(st==0)W.push([7,-18+bob,5,3,'#3a4050'],[11,-19+bob,3,3,sk],[11,-36+bob,3,18,'#d8dee8'],[8,-18+bob,9,2,'#c0a040']);
  else if(st==1)W.push([7,-28+bob,5,3,'#3a4050'],[11,-30+bob,3,3,sk],[11,-52+bob,3,22,'#d8dee8'],[8,-30+bob,9,2,'#c0a040']);
  else W.push([7,-22+bob,6,3,'#3a4050'],[12,-23+bob,3,3,sk],[14,-24+bob,20,3,'#d8dee8'],[13,-27+bob,2,9,'#c0a040']);
  PP(A,f);PP(W,f);
  if(!f){R(g,-3,-32+bob,2,2,eye);R(g,1,-32+bob,2,2,eye);R(g,-3,-33+bob,6,1,'#2a1a10');
   if(st==0)R(g,11,-36+bob,1,16,'#fff');else if(st==1){R(g,11,-52+bob,1,20,'#fff');g.globalAlpha=.4+.3*Math.sin(tm*40);disc(g,0,-34+bob,9,'#ff3030');g.globalAlpha=1}else{R(g,14,-24,18,1,'#fff');g.globalAlpha=.35;R(g,4,-30,30,8,'#ffd0d0');g.globalAlpha=1}}}
 g.restore()}
function dWisp(e,x,y,f,ph){const o=Math.sin(tm*5+ph)*2,chg=e.tm<.45&&e.tm>0,cy=Math.round(y-13+o),pul=.5+.5*Math.sin(tm*9+ph);
 ell(x,y-1,5,2,'#0004');
 g.globalAlpha=.16+(chg?.16:0);disc(g,x,cy,14+(chg?3:0),'#2080ff');g.globalAlpha=.28;disc(g,x,cy,9,'#40a8ff');
 for(let k=1;k<=7;k++){const sw=Math.sin(tm*6-k*.8+ph)*k*.5,r=Math.max(1,5-(k*.65|0));g.globalAlpha=.75-k*.08;ell(x+sw-e.f*k*.6,cy+k*2.2,r,r*.9+.5,k<3?'#7ccaff':'#3a8ae8')}
 g.globalAlpha=1;
 [-3,0,3].forEach((dx,i)=>{const h=4+Math.round(Math.sin(tm*12+i*2+ph)*2)+(dx==0?3:0);R(g,x+dx-1,cy-6-h,2,h+1,'#9ad8ff')});
 ell(x,cy,6,6.5,f?'#fff':'#3a94f0');
 if(!f){ell(x,cy-1,4.5,5,'#8ad8ff');ell(x,cy-1,2.5,3,'#e8faff');
  R(g,x-3,cy-2,2,3,'#0c2a5a');R(g,x+1,cy-2,2,3,'#0c2a5a');R(g,x-3,cy-2,1,1,'#fff');R(g,x+1,cy-2,1,1,'#fff');
  if(chg)R(g,x-1,cy+2,3,3,'#0c2a5a');else R(g,x-1,cy+2,3,1,'#0c2a5a');
  for(let k=0;k<3;k++){const a=tm*2+ph+k*2.1;g.globalAlpha=.4+.6*Math.abs(Math.sin(a*2));R(g,x+Math.cos(a)*11,cy+Math.sin(a*1.3)*7,1,1,'#d8f4ff')}g.globalAlpha=1;
  if(chg){g.globalAlpha=.55;disc(g,x+e.f*8,cy,3+Math.round(pul*2),'#fff');g.globalAlpha=1}}}
function dBoss(e,x,y,f,ph){const st=e.st,en=e.hp<e.mhp/2,b=Math.round(Math.sin(tm*3+ph)),cyc=tm*(st==2?13:4)+ph,sh=st==1?Math.floor(tm*30)%3-1:0,X=x+sh,
 rune=en?'#ff5040':'#c080ff',eyec=st?'#ff3030':en?'#ff7040':'#ffd040',sp=Math.abs(Math.sin(tm*5+ph));
 g.globalAlpha=.2+.08*Math.sin(tm*2);disc(g,X,y-22,28,en?'#a02020':'#6020a0');g.globalAlpha=1;
 ell(X,y-1,24,3,'#0007');g.save();g.translate(X,y);g.scale(e.f,1);
 const lg=(lx,o,col)=>{const l=Math.max(0,Math.round(Math.sin(cyc+o)*(st==2?4:2)));return[[lx,-14,6,14-l,col],[lx-1,-3-l,8,3,'#1a1424']]},
 ant=(ox,col)=>[[ox,-54+b,3,8,col],[ox-1,-60+b,3,7,col],[ox-4,-66+b,3,7,col],[ox+2,-62+b,2,5,col],[ox-7,-64+b,2,5,col],[ox+3,-68+b,2,6,col],[ox-5,-72+b,2,6,col]],
 A=[...lg(-16,Math.PI,'#1f1830'),...lg(14,0,'#1f1830'),...ant(26,'#a89c80'),
  ...lg(-10,0,'#2a2038'),...lg(8,Math.PI,'#2a2038'),
  [-19,-32+b,36,17,'#2a2038'],[-19,-32+b,36,3,'#42345e'],[-17,-17+b,32,2,'#1a1424',0],
  [-16,-29+b,9,7,'#3a2c54'],[-5,-28+b,9,6,'#3a2c54'],[6,-29+b,8,7,'#3a2c54'],[-16,-29+b,9,1,'#5a4a80',0],[-5,-28+b,9,1,'#5a4a80',0],[6,-29+b,8,1,'#5a4a80',0],
  [10,-42+b,10,16,'#2a2038'],
  [17,-48+b,13,11,'#d8d0b0'],[17,-39+b,13,2,'#b0a888',0],[27,-44+b,6,7,'#d8d0b0'],[25,-38+b,8,3,'#c0b898'],
  ...ant(21,'#e8e0c0')];
 for(let k=0;k<6;k++)A.splice(0,0,[-17+k*6,-37+b-(k%2)*2,3,5,'#5a4a80']);
 PP(A,f);
 if(!f){
  R(g,-14,-32+b,5,2,'#2e6a3a');R(g,2,-33+b,6,2,'#3a7a44');R(g,10,-32+b,4,2,'#2e6a3a');
  R(g,12,-27+b,2,7,'#2e6a3a');R(g,15,-26+b,2,5,'#3a7a44');R(g,9,-26+b,2,4,'#2e6a3a');R(g,13,-21+b,1,1,'#6ab04a');
  R(g,22,-45+b,5,4,'#1a1020');R(g,23,-44+b,3,2,eyec);R(g,31,-42+b,1,2,'#1a1020');R(g,21,-48+b,1,4,'#8a8268');
  for(let k=0;k<4;k++)R(g,26+k*2,-37+b,1,2,'#1a1020');
  g.globalAlpha=.5+.5*sp;
  R(g,-13,-24+b,1,5,rune);R(g,-13,-24+b,4,1,rune);R(g,-10,-22+b,3,1,rune);
  R(g,0,-24+b,1,5,rune);R(g,0,-22+b,4,1,rune);R(g,3,-24+b,1,5,rune);
  R(g,9,-24+b,4,1,rune);R(g,11,-24+b,1,5,rune);
  [[21,-54],[20,-60],[17,-66],[23,-62],[14,-64],[24,-68],[16,-72],[26,-54],[25,-60],[22,-66],[28,-62],[19,-64],[29,-68],[21,-72]].forEach(a=>R(g,a[0],a[1]+b,2,2,rune));
  g.globalAlpha=1;
  if(en){R(g,-6,-30+b,1,6,'#ff7040');R(g,-5,-25+b,1,3,'#ff7040');R(g,6,-30+b,1,5,'#ff7040');R(g,5,-26+b,2,1,'#ff7040')}
  for(let k=0;k<5;k++){g.globalAlpha=.8-k*.14;R(g,-22-k*3,-27+b-k*2+Math.round(Math.sin(tm*8+k+ph)*1.5),4-(k>>1),3,k<2?rune:'#6020a0')}
  g.globalAlpha=1;
  for(let k=0;k<4;k++){const a=tm*1.2+k*1.57+ph;g.globalAlpha=.5+.4*Math.sin(a*2);R(g,Math.round(Math.cos(a)*30),-24+Math.round(Math.sin(a*1.4)*14),2,2,rune)}
  g.globalAlpha=1}
 g.restore()}
function dE(e){if(e.ph==null)e.ph=Math.random()*6.28;const x=Math.round(e.x),y=Math.round(e.y),t=e.t,f=e.fl>0,ph=e.ph;
 if(t=='slime')dSlime(e,x,y,f,ph);else if(t=='wolf')dWolf(e,x,y,f,ph);else if(t=='bandit'||t=='captain')dHum(e,x,y,f,ph);else if(t=='wisp')dWisp(e,x,y,f,ph);else if(t=='boss')dBoss(e,x,y,f,ph);
 if(t!='boss'&&e.hp<e.mhp){const w=t=='captain'?20:12,top=({slime:-20,wolf:-28,bandit:-36,captain:-52,wisp:-30})[t]||-26;R(g,x-(w>>1)-1,y+top-1,w+2,4,'#000a');R(g,x-(w>>1),y+top,w,2,'#401018');R(g,x-(w>>1),y+top,Math.max(1,Math.round(w*e.hp/e.mhp)),2,'#e8404c')}}
/* ---------- NPC: пиксельные спрайты 16 px по символам ---------- */
const NP={
miren:{p:{o:'#1c1424',h:'#e6e4dc',H:'#b4b8c0',s:'#f2caa6',S:'#d29e80',c:'#f09a98',e:'#2a1c2a',l:'#7cc65a',L:'#3f7a38',f:'#f6a8c8',r:'#6a4a8c',R:'#4a3068',p:'#8e68b4',t:'#e0c070',b:'#33262c'},r:[
'................','......oooo......','.....ohhhho.....','....ohhhhhho....','...olLlfLlLlo...','...ohssssssho...','...ohsessesho...','...ohscsscsho...','...ohhsSSshho...','....ohhSShho....','....orpttpro....','...orrpppppro...','...orppttppro...','...orRpttpRro...','..orRppppppRro..','..orRppttppRro..','..orRppppppRro..','..orRpptpptRro..','..orRppppppRro..','..orRppppppRro..','..o'+'t'.repeat(10)+'o..','...obbo..obbo...','...obbo..obbo...']},
tobi:{p:{o:'#1a1a14',g:'#6aa65a',G:'#3e7040',s:'#f0c49c',c:'#f09a8a',e:'#241810',t:'#c08a44',T:'#8a5e30',l:'#e2b868',B:'#4a3220',k:'#f0d060',P:'#5a4632',b:'#33261c',f:'#e0584a'},r:[
'................','......oooo...ff.','.....ogggGo.f...','....ogggggGGo...','...ogggGGGGGGo..','...oGssssssGo...','...oGsessesGo...','...oGscsscsGo...','...oGssSSssGo...','....oGGssGGo....','....otlttlto....','...otTtttttTo...','...otTBttttTo...','...otTtBtttTo...','...oBBBkkBBBo...','...otTttttTto...','...o'+'t'.repeat(8)+'o...','...o'+'T'.repeat(8)+'o...','....oPPo.oPPo...','....oPPo.oPPo...','....obbo.obbo...']},
helga:{p:{o:'#1e1614',h:'#c4c8c6',H:'#8c9294',s:'#d8a880',S:'#b0805e',c:'#e0907a',e:'#201412',r:'#b4523c',R:'#7c3628',a:'#7a5240',A:'#533528',k:'#e0b858',b:'#3a2c28'},r:[
'................','......ohho......','.....ohhhho.....','....ohhhhhho....','...ohhhhhhhho...','...ohHssssHho...','...ohsessesho...','...ohscsscsho...','...ohssSSssho...','....ohSSSSho....','..o'+'r'.repeat(10)+'o..','..orRaaaaaaRro..','..osRaAAAAaRso..','..osRaAkkAaRso..','..osSaaaaaaSso..','...oRaaAAaaRo...','...oRaaaaaaRo...','...oRaaaaaaRo...','...o'+'A'.repeat(8)+'o...','....obbo.obbo...','...obbbo.obbbo..']},
plaque:{p:{o:'#1c2422',l:'#aab8ae',s:'#7f8c86',S:'#566560',g:'#a8fbe4',G:'#4fd0b0',m:'#5a9a4c',M:'#3c7040'},r:[
'................','.....oooooo.....','....olllllsso...','...ollsssssSso..','...olsssssssSo..','...olsssGsssSo..','...olssgGgssSo..','...olsgsGsgsSo..','...olssgGgssSo..','...olsssGsssSo..','...olsssssssSo..','...olsssssssSo..','...olssmmsssSo..','...olsssssssSo..','...olmmMmssSSo..','..oolmMMmssSSSo.','..oolssmsssSSSo.','.oSSSsSSSSsSSSo.']}};
function npSpr(id){const d=NP[id];if(!d.c)d.c=mk(16,d.r.length,x=>{d.r.forEach((row,j)=>{row=row.padEnd(16,'.').slice(0,16);for(let i=0;i<16;i++){const k=row[i];if(k!='.'&&d.p[k])R(x,i,j,1,1,d.p[k])}})});return d.c}
/* ---------- NPC v2: крупные спрайты 25x31, собираются из форм + авто-контур ---------- */
function pxs(W,H,od,fn){const b=new Array(W*H).fill(null);
 const p=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<W&&y<H)b[y*W+x]=c};
 const r=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p(x+i,y+j,c)};
 const e=(cx,cy,rx,ry,c)=>{for(let y=Math.floor(cy-ry-1);y<=Math.ceil(cy+ry+1);y++)for(let x=Math.floor(cx-rx-1);x<=Math.ceil(cx+rx+1);x++){const dx=(x-cx)/(rx+.4),dy=(y-cy)/(ry+.4);if(dx*dx+dy*dy<=1)p(x,y,c)}};
 fn(r,e,p);
 const cv2=document.createElement('canvas');cv2.width=W;cv2.height=H;const q=cv2.getContext('2d');
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){let k=b[j*W+i];if(!k){const n=(i>0&&b[j*W+i-1])||(i<W-1&&b[j*W+i+1])||(j>0&&b[(j-1)*W+i])||(j<H-1&&b[(j+1)*W+i]);if(n)k=od}if(k){q.fillStyle=k;q.fillRect(i,j,1,1)}}
 return cv2}
const NPN={
miren:{od:'#1c1424',sp:16,sk:'#f2caa6',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const hair='#ece9e0',hS='#b9bdc6',sk='#f2caa6',sS='#d29e80',eye='#2a1c2a',pL='#a884cc',pM='#8e68b4',pD='#6a4a8c',gd='#e0c070',gD='#b08a40',li='#cbb0ea',lf='#7cc65a',lD='#3f7a38',fl='#f6a8c8',bt='#4a342c',bL='#6a4c40';
 r(8,28,4,2,bt);r(13,28,4,2,bt);r(8,28,2,1,bL);r(13,28,2,1,bL);
 r(5,17,3,6,pM);r(17,17,3,6,pD);r(5,17,1,6,pL);r(5,22,3,1,gd);r(17,22,3,1,gd);
 [[8,16],[7,17],[7,17],[7,17],[7,17],[6,18],[6,18],[6,18],[5,19],[5,19],[5,19],[4,20]].forEach((q,i)=>{const y=16+i;r(q[0],y,q[1]-q[0]+1,1,pM);r(q[0],y,2,1,pL);r(q[1]-1,y,2,1,pD)});
 for(let y=22;y<=26;y++){p(10,y,'#7a58a4');p(14,y,'#7a58a4')}
 r(4,27,17,1,gd);for(let x=4;x<=20;x+=3)p(x,27,gD);
 r(7,20,11,1,gd);p(12,20,'#fff3b0');p(12,21,gD);r(15,21,3,3,gD);r(15,21,3,1,gd);
 p(9,23,gd);p(14,25,gd);p(8,26,gd);p(10,24,'#d8b8f0');
 r(8,16,9,2,li);r(8,17,9,1,'#a98cd0');p(12,17,gd);
 r(5,23,2,2,sk);r(18,23,2,2,sk);p(5,24,sS);p(19,24,sS);
 r(11,15,3,1,sS);
 r(6,10,3,6,hair);r(16,10,3,6,hair);r(18,10,1,6,hS);r(6,15,1,1,hS);
 e(12,10,5.5,4.5,hair);
 e(12,5,3,2.2,hair);p(14,5,hS);p(14,6,hS);p(13,7,hS);p(10,5,'#fff');
 e(12,11.5,3.6,3,sk);r(9,8,7,1,hair);
 for(let i=0;i<9;i++)p(8+i,7,i%2?lD:lf);p(10,6,fl);p(14,6,fl);p(12,6,fl);
 p(10,11,eye);p(14,11,eye);r(9,10,2,1,hS);r(14,10,2,1,hS);
 p(9,12,'#f09a98');p(15,12,'#f09a98');p(12,12,sS);r(11,13,3,1,'#c88070');
}},
tobi:{od:'#1a1a14',sp:16,sk:'#f0c49c',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const hd='#6aa65a',hL='#8bc874',hD='#3e7040',sk='#f0c49c',sS='#cf9c78',eye='#241810',bd='#7a4e28',tn='#c08a44',tL='#e2b868',tD='#8a5e30',bl='#4a3220',gd='#f0d060',tr='#5a4632',bt='#33261c',btL='#5a4332',fe='#e0584a',feL='#f4a090',pc='#8a5e30';
 r(7,28,5,2,bt);r(13,28,5,2,bt);r(7,28,2,1,btL);r(13,28,2,1,btL);
 r(8,26,4,2,tr);r(13,26,4,2,tr);r(8,26,1,2,'#75604a');r(13,26,1,2,'#75604a');
 r(4,17,3,6,tD);r(18,17,3,6,tD);r(4,17,1,6,tn);r(4,22,3,1,bl);r(18,22,3,1,bl);
 r(4,23,3,2,sk);r(18,23,3,2,sk);p(6,24,sS);p(20,24,sS);
 [[7,17],[7,17],[7,17],[6,18],[6,18],[6,18],[6,18],[6,18],[6,18]].forEach((q,i)=>{const y=17+i;r(q[0],y,q[1]-q[0]+1,1,tn);r(q[0],y,2,1,tL);r(q[1]-1,y,2,1,tD)});
 r(6,25,13,1,tD);
 r(6,22,13,2,bl);r(11,22,3,2,gd);p(11,22,'#fff3b0');p(13,23,'#b08a30');
 for(let i=0;i<10;i++){r(7+i,17+Math.floor(i*.62),1,2,bl)}
 r(15,23,4,3,pc);r(15,23,4,1,'#b4803c');p(16,24,gd);
 r(6,15,13,2,hd);r(6,15,2,2,hL);r(17,15,2,2,hD);r(7,16,11,1,hD);
 e(12,9,6,5.5,hd);
 for(let y=6;y<=12;y++){p(6,y,hL);p(18,y,hD);p(17,y-1,hD)}p(7,5,hL);p(8,4,hL);
 e(12,11,3.8,3.2,sk);r(9,8,7,1,sS);
 p(10,11,eye);p(14,11,eye);r(9,10,2,1,bd);r(14,10,2,1,bd);p(12,12,sS);p(9,12,'#f09a8a');p(15,12,'#f09a8a');
 r(9,13,7,1,bd);p(10,13,bd);r(11,14,3,1,'#b86a60');
 p(17,6,fe);p(18,5,feL);p(18,4,fe);p(19,4,fe);p(19,3,feL);p(20,3,fe);
}},
helga:{od:'#1e1614',sp:16,sk:'#d8a880',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const hr='#c8ccca',hS='#8c9294',sk='#d8a880',sS='#b0805e',eye='#201412',rd='#b4523c',rL='#d4725a',rD='#7c3628',ap='#7a5240',aL='#9a6a52',aD='#533528',gd='#e0b858',bt='#3a2c28',btL='#5a463e',sc='#8a4a38',scL='#a85a44';
 r(7,28,5,2,bt);r(13,28,5,2,bt);r(7,28,2,1,btL);r(13,28,2,1,btL);
 [[7,17],[6,18],[6,18],[5,19],[5,19],[5,19]].forEach((q,i)=>{const y=22+i;r(q[0],y,q[1]-q[0]+1,1,sc);r(q[0],y,2,1,scL);r(q[1]-1,y,2,1,rD)});
 r(3,17,4,3,rd);r(3,17,1,3,rL);r(3,19,4,1,rD);r(3,20,4,4,sk);r(3,20,1,4,'#ecc098');r(6,20,1,4,sS);
 r(18,17,4,3,rd);r(21,17,1,3,rD);r(18,19,4,1,rD);r(18,20,4,4,sk);r(18,20,1,4,'#ecc098');r(21,20,1,4,sS);
 r(6,16,13,1,rd);r(7,17,11,5,rd);r(7,16,2,6,rL);r(16,17,2,5,rD);
 r(9,16,1,2,aD);r(15,16,1,2,aD);r(9,18,7,3,ap);r(9,18,1,3,aL);r(15,18,1,3,aD);p(9,19,gd);p(15,19,gd);
 r(8,21,9,2,ap);r(8,21,9,1,aD);p(12,21,gd);
 [[8,16],[7,17],[7,17],[7,17],[7,17]].forEach((q,i)=>{const y=23+i;r(q[0],y,q[1]-q[0]+1,1,ap);r(q[0],y,2,1,aL);r(q[1]-1,y,2,1,aD)});
 r(7,27,11,1,aD);r(10,24,5,2,aD);r(10,24,5,1,'#6a4838');p(12,26,'#3a2a24');p(13,25,'#3a2a24');
 r(11,15,3,1,sS);
 r(6,9,3,6,hr);r(16,9,3,6,hS);
 e(12,9,5.5,4.5,hr);e(12,4.8,2.2,1.4,hr);p(13,5,hS);p(14,5,hS);
 r(7,7,11,1,rd);r(7,7,3,1,rL);r(17,7,2,3,rd);p(18,10,rD);p(17,10,rD);
 e(12,11,3.7,3.1,sk);
 p(10,11,eye);p(14,11,eye);r(9,10,2,1,hS);r(14,10,2,1,hS);p(12,12,sS);p(12,13,sS);r(11,13,3,1,'#8a5040');p(15,12,'#7a6058');p(9,13,'#7a6058');
}}};
/* ---------- NPC v2: остальные жители, каждый со своим силуэтом ---------- */
Object.assign(NPN,{
/* Гаррет — капитан стражи: шлем с красным гребнем, кольчуга, плащ, меч */
rolf:{od:'#14161c',sp:16,sk:'#d8ab86',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const sk='#d8ab86',sS='#b07f5c',eye='#4a7aa0',st='#9aa4ae',sL='#cdd5dc',sD='#66707c',sX='#404852',mail='#8592a2',mL='#a9b4c2',
  bl='#4a5a78',bL='#6a7c9c',bD='#34425e',cp='#8a2c34',cL='#a8424a',cD='#5a1c24',gd='#e0b858',bt='#2c2a2e',bL2='#4a464c',tr='#3a4458',trD='#2a3244',ml='#4a3a30';
 r(3,17,3,11,cp);r(19,17,3,11,cD);r(3,17,1,11,cL);r(3,27,3,1,cD);r(20,27,2,1,cp);
 r(8,25,4,3,tr);r(13,25,4,3,trD);
 r(7,26,5,2,st);r(13,26,5,2,sD);r(7,26,2,2,sL);
 r(7,28,5,2,bt);r(13,28,5,2,bt);r(7,28,2,1,bL2);r(13,28,2,1,bL2);
 r(7,17,11,9,mail);for(let y=17;y<26;y++)for(let x=7;x<18;x++)if((x+y)%2)p(x,y,mL);
 r(7,17,1,9,sD);r(17,17,1,9,sX);
 r(9,17,7,10,bl);r(9,17,2,10,bL);r(14,17,2,10,bD);r(9,26,7,1,gd);r(9,27,7,1,bD);
 r(12,18,1,5,'#e8ecf0');r(10,19,5,1,'#e8ecf0');p(12,18,'#ffffff');p(12,22,'#b8c0c8');
 r(7,23,11,1,'#4a3020');r(11,23,3,1,gd);
 r(4,18,3,5,mail);r(18,18,3,5,mail);for(let y=18;y<23;y++){if(y%2){p(4,y,mL);p(6,y,mL);p(18,y,mL);p(20,y,mL)}else{p(5,y,mL);p(19,y,mL)}}
 r(4,22,3,2,st);r(18,22,3,2,sD);r(4,22,3,1,sL);r(4,24,3,2,sD);r(18,24,3,2,sX);r(4,24,3,1,st);
 e(6,17,2.8,1.8,st);e(18,17,2.8,1.8,sD);p(5,16,sL);p(6,16,sL);p(17,16,st);
 r(9,15,7,2,st);r(9,15,7,1,sL);
 r(18,21,2,1,gd);r(19,22,1,7,'#33261c');r(19,22,1,1,gd);p(19,20,gd);r(19,20,1,2,'#6a4a30');
 e(12,11,3.7,3.1,sk);
 e(12,6.5,5.2,3.6,st);r(7,8,11,2,st);r(7,8,11,1,sL);r(7,9,11,1,sD);
 r(7,10,2,4,st);r(16,10,2,4,sD);r(7,10,1,4,sL);
 r(12,9,1,4,sL);
 r(11,2,3,2,'#b8433c');r(10,3,5,1,'#b8433c');p(12,1,'#d85a4c');p(13,2,'#d85a4c');r(14,3,2,1,'#8a2c34');
 r(9,5,2,1,sL);r(13,5,3,1,sD);p(12,6,sX);
 p(10,11,eye);p(14,11,eye);r(9,10,2,1,ml);r(14,10,2,1,ml);
 r(9,12,7,1,ml);p(9,13,ml);p(15,13,ml);r(11,13,3,1,'#8a5040');p(15,11,'#a56a58');
}},
/* Страж — молодой часовой: шлем-котелок, кожаная куртка, круглый щит; копьё дорисовывается в dN2 */
guard:{od:'#14161c',sp:16,sk:'#dcb08c',eyes:[[10,11],[14,11]],pr:'spear',f:(r,e,p)=>{
 const sk='#dcb08c',sS='#b88a68',eye='#5a4636',st='#9aa4ae',sL='#cdd5dc',sD='#66707c',bl='#4a5a78',bL='#6a7c9c',bD='#34425e',lt='#7a5230',lL='#9a6a40',lD='#523420',bt='#3a2c24',btL='#5a463a',hr='#5a4030',wd='#8a5a2c',wL='#b07a3c',wD='#5a3a1c';
 r(8,25,4,3,bD);r(13,25,4,3,'#2a3652');r(7,28,5,2,bt);r(13,28,5,2,bt);r(7,28,2,1,btL);r(13,28,2,1,btL);
 r(8,26,4,2,lt);r(13,26,4,2,lD);
 r(4,18,3,6,'#8592a2');r(18,18,3,6,'#8592a2');for(let y=18;y<24;y++){p(4+(y%2),y,'#a9b4c2');p(18+(y%2),y,'#a9b4c2')}
 r(4,23,3,2,sk);r(18,23,3,2,sk);p(6,24,'#b88a68');p(20,24,'#b88a68');
 r(7,17,11,9,bl);r(7,17,2,9,bL);r(16,17,2,9,bD);
 r(8,17,9,9,lt);r(8,17,2,9,lL);r(15,17,2,9,lD);r(11,17,3,9,bl);r(11,17,1,9,bL);
 p(9,19,'#e0b858');p(15,19,'#e0b858');p(9,22,'#e0b858');p(15,22,'#e0b858');
 r(7,24,11,1,lD);r(11,24,3,1,'#e0b858');r(7,25,11,1,bD);
 e(4,22,3.2,3.4,wd);e(4,22,2,2.2,wL);e(4,22,1,1,sL);p(3,19,wD);p(4,19,wD);p(2,22,wD);
 r(11,15,3,1,sS);r(9,15,7,1,lt);
 e(12,11,3.7,3.1,sk);
 e(12,6.5,5.4,3.2,st);r(6,9,13,1,sD);r(6,8,13,1,st);r(7,8,3,1,sL);r(9,5,3,1,sL);r(13,5,3,1,sD);p(12,4,sL);
 r(8,9,1,3,hr);r(16,9,1,3,hr);r(9,9,7,1,sD);
 p(10,11,eye);p(14,11,eye);r(9,10,2,1,hr);r(14,10,2,1,hr);p(12,12,sS);p(10,12,'#e8a890');p(14,12,'#e8a890');r(11,13,3,1,'#a05a4c');
}},
/* Марта — хозяйка трактира: рыжие пряди под косынкой, алое платье, фартук, кружка */
olga:{od:'#2a1418',sp:16,sk:'#f8d4b0',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const sk='#f8d4b0',sS='#d8a888',eye='#3a7a58',hr='#c8602e',hL='#e08a58',hD='#8a3a1e',kc='#b8483a',kL='#d86a54',kD='#7e2e28',dr='#8a3040',dL='#b04a5a',dD='#5a1e2c',ap='#f0e4cc',apD='#cdbf9e',bl='#f6eede',blD='#d0c4ac',gd='#e0b858',bt='#4a342c',btL='#6a4c40';
 r(8,28,4,2,bt);r(13,28,4,2,bt);r(8,28,2,1,btL);r(13,28,2,1,btL);
 [[8,16],[8,16],[7,17],[7,17],[6,18],[6,18],[5,19],[5,19],[5,19]].forEach((q,i)=>{const y=19+i;r(q[0],y,q[1]-q[0]+1,1,dr);r(q[0],y,2,1,dL);r(q[1]-1,y,2,1,dD)});
 r(5,27,15,1,dD);r(5,27,15,1,dD);for(let x=5;x<=19;x+=3)p(x,27,gd);
 r(9,22,7,6,ap);r(9,22,2,6,'#fffaf0');r(14,22,2,6,apD);r(9,27,7,1,apD);p(12,25,apD);r(11,24,3,2,apD);r(11,24,3,1,'#fffaf0');
 r(8,16,9,4,dr);r(8,16,2,4,dL);r(15,16,2,4,dD);
 r(10,16,5,1,bl);r(11,17,3,1,bl);p(12,18,gd);p(11,19,gd);p(13,19,gd);r(8,20,9,1,ap);r(8,21,9,1,apD);r(11,20,3,1,'#fffaf0');
 r(5,17,3,3,bl);r(17,17,3,3,bl);r(5,17,1,3,'#fffaf0');r(19,17,1,3,blD);r(5,19,3,1,blD);r(17,19,3,1,blD);
 r(5,20,3,3,sk);r(17,20,3,3,sk);p(5,20,'#fff0dc');p(19,21,sS);p(7,21,sS);r(5,23,3,2,sk);
 r(17,22,3,2,sk);
 r(18,21,5,5,'#9a6a38');r(18,21,5,1,'#c08a4c');r(18,23,5,1,'#5a3a1c');r(18,25,5,1,'#5a3a1c');r(18,20,5,1,'#fffaf0');p(19,19,'#fffaf0');p(21,19,'#fffaf0');r(22,22,2,3,'#7a4a24');p(23,23,'#9a6a38');
 r(11,15,3,1,sS);
 r(7,9,3,6,hr);r(15,9,3,6,hr);p(7,13,hL);p(17,13,hD);
 e(12,9,5.5,4.5,kc);
 e(12,11.5,3.6,3,sk);
 r(9,8,7,1,kc);r(7,8,11,1,kL);r(7,7,1,2,kD);r(17,7,1,2,kD);
 r(8,10,1,2,hr);r(16,10,1,2,hr);p(8,10,hL);
 e(12,5,2.2,1.6,kc);p(11,4,kL);p(16,6,kc);p(17,5,kL);p(18,6,kD);p(17,7,kD);
 p(10,11,eye);p(14,11,eye);r(9,10,2,1,hD);r(14,10,2,1,hD);p(12,12,sS);p(9,12,'#f0948c');p(15,12,'#f0948c');r(11,13,3,1,'#d06868');p(10,13,'#e88a84');p(14,13,'#e88a84');
}},
/* Томас — торговец: круглый, в шапке, борода, мешок и кошель */
berne:{od:'#2c1c10',sp:16,sk:'#e8bc94',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const sk='#e8bc94',sS='#c8946e',eye='#3a2e1a',hr='#7a5230',hL='#a87a4a',hD='#52361c',tn='#c08a44',tL='#e2b868',tD='#8a5e30',vs='#4e3a58',vL='#6e5478',vD='#32253c',gd='#f0d060',bt='#33261c',btL='#5a4332',cp='#8a3a2a',cL='#b0553e',cD='#5a2218',sc='#c8b080',sL2='#e0cc9c',sD2='#9a8458',pu='#7a4a24';
 r(2,10,5,12,sc);r(2,10,2,12,sL2);r(6,11,1,11,sD2);r(3,9,3,2,sD2);p(4,9,sL2);r(2,15,5,1,'#6a4a2c');r(3,19,3,1,sD2);
 r(7,25,5,3,'#5a4632');r(13,25,5,3,'#483626');
 r(6,28,6,2,bt);r(13,28,6,2,bt);r(6,28,2,1,btL);r(13,28,2,1,btL);
 [[6,18],[5,19],[5,19],[5,19],[5,19],[5,19],[5,19],[5,19],[6,18],[6,18]].forEach((q,i)=>{const y=16+i;r(q[0],y,q[1]-q[0]+1,1,tn);r(q[0],y,2,1,tL);r(q[1]-1,y,2,1,tD)});
 r(8,16,9,10,vs);r(8,16,2,10,vL);r(15,16,2,10,vD);r(12,16,1,10,vD);for(let y=18;y<25;y+=2)p(11,y,gd),p(13,y,gd);
 r(6,24,13,2,'#3a2a1c');r(11,24,3,2,gd);p(11,24,'#fff3b0');
 r(3,18,3,6,tD);r(19,18,3,6,tD);r(3,18,1,6,tn);r(3,23,3,1,'#4a3220');r(19,23,3,1,'#4a3220');
 r(3,24,3,2,sk);r(19,24,3,2,sk);p(5,25,sS);p(21,25,sS);
 r(16,23,4,5,pu);r(16,23,4,1,'#9a6a38');r(17,22,2,1,'#c0a060');p(18,25,gd);p(17,26,gd);p(18,24,'#fff3b0');
 r(10,15,5,1,sS);
 e(12,10.8,4.4,3.5,sk);
 e(12,14,3.9,2.5,hr);r(8,12,9,2,hr);r(9,11,1,2,hr);r(15,11,1,2,hr);r(9,15,7,1,hD);r(8,12,1,2,hL);
 r(10,13,5,1,'#8a5a42');r(11,13,3,1,'#d8806c');
 p(9,12,'#f09a8a');p(15,12,'#f09a8a');p(12,12,sS);p(12,11,sS);
 p(10,11,eye);p(14,11,eye);r(9,10,3,1,hD);r(13,10,3,1,hD);p(9,9,hr);p(15,9,hr);
 e(12,7,5.8,2.6,cp);r(6,8,13,1,cL);r(6,9,13,1,cD);r(8,6,3,1,cL);r(14,5,4,1,cD);
 p(16,7,gd);p(17,7,'#fff3b0');p(17,5,'#d04a3c');p(18,4,'#f08070');p(18,3,'#e0584a');p(17,4,'#e0584a');
}},
/* Финн — девочка: две косы с лентами, зелёное платье, букетик цветов */
lina:{od:'#2a2018',sp:20,t0:6,sk:'#fbd8ba',eyes:[[10,15],[14,15]],f:(r,e,p)=>{
 const sk='#fbd8ba',sS='#e0a888',eye='#3a6ab0',hr='#e0b858',hL='#f8dc8a',hD='#b0883a',dr='#4e8460',dL='#6ea67c',dD='#356048',wh='#f4efe0',whD='#d0c8b0',rb='#d8405a',bt='#5a3a2c',btL='#7a5a48';
 r(8,26,4,2,wh);r(13,26,4,2,whD);r(8,26,4,1,'#fff');
 r(7,28,5,2,bt);r(13,28,5,2,bt);r(7,28,2,1,btL);r(13,28,2,1,btL);
 [[8,16],[8,16],[7,17],[7,17],[6,18],[6,18]].forEach((q,i)=>{const y=21+i;r(q[0],y,q[1]-q[0]+1,1,dr);r(q[0],y,2,1,dL);r(q[1]-1,y,2,1,dD)});
 r(6,26,13,1,wh);r(6,26,13,1,wh);for(let x=7;x<18;x+=2)p(x,26,whD);
 r(9,20,7,2,dr);r(9,20,2,2,dL);r(14,20,2,2,dD);r(10,19,5,1,wh);r(11,20,3,1,wh);r(9,19,1,1,wh);r(15,19,1,1,wh);p(12,21,rb);p(12,22,rb);
 r(8,22,9,1,'#e8d8a0');r(8,22,9,1,'#d8c488');
 r(7,21,2,4,dr);r(16,21,2,4,dD);r(7,25,2,1,sk);r(16,25,2,1,sk);
 r(7,24,2,2,sk);r(16,24,2,2,sk);p(8,25,sS);
 r(17,22,1,5,'#4a8a3c');r(18,19,1,4,'#4a8a3c');r(16,19,1,3,'#6aaa50');
 e(17,19,1.2,1.2,'#f08ab0');p(17,19,'#ffd0e0');e(19,18,1.1,1.1,'#fff4a0');p(19,18,'#f0a030');e(16,21,1,1,'#fff');p(16,21,'#f8d060');
 r(11,19,3,1,sS);
 r(7,14,2,6,hr);r(16,14,2,6,hr);
 r(6,16,2,1,hD);r(6,18,2,1,hD);r(6,20,2,1,hD);r(17,16,2,1,hD);r(17,18,2,1,hD);r(17,20,2,1,hD);
 r(6,21,2,2,rb);r(17,21,2,2,rb);p(6,21,'#f08aa0');
 e(12,14.2,5.4,4.4,hr);
 e(12,15.4,3.9,3.3,sk);
 r(8,12,9,2,hr);r(9,13,3,1,hr);r(13,13,3,1,hL);r(9,11,2,1,hL);r(14,11,2,1,hD);
 r(7,13,2,4,hr);r(16,13,2,4,hr);p(7,13,hL);p(17,14,hD);

 p(10,15,eye);p(14,15,eye);p(10,14,'#fff');p(14,14,'#fff');p(9,16,'#f4958c');p(10,16,'#f4958c');p(14,16,'#f4958c');p(15,16,'#f4958c');
 p(12,16,sS);r(11,17,3,1,'#d8706c');p(10,17,'#fbd8ba');
 p(9,14,sS);p(15,14,sS);
}},
/* Отец Ренар — священник: тонзура, длинная белая борода, ряса с золотой каймой, книга */
ansel:{od:'#1e1a26',sp:16,sk:'#ecc8a4',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const sk='#ecc8a4',sS='#c8a07c',eye='#5a7a9a',wh='#f2f2f0',wS='#b4b4bc',wD='#8a8a98',rb='#d8d0c0',rL='#f0eadc',rD='#a8a090',gd='#ecc868',gD='#b08a40',st='#6e3a7a',stL='#8e56a0',stD='#4a2454',bk='#5a3a22',bkL='#7a5232',bt='#3a2c28';
 r(8,28,4,2,bt);r(13,28,4,2,bt);
 [[8,16],[8,16],[7,17],[7,17],[7,17],[6,18],[6,18],[6,18],[6,18],[5,19],[5,19],[5,19]].forEach((q,i)=>{const y=17+i;r(q[0],y,q[1]-q[0]+1,1,rb);r(q[0],y,2,1,rL);r(q[1]-1,y,2,1,rD)});
 r(5,27,15,1,gd);r(5,28,15,1,gD);for(let x=6;x<=18;x+=3)p(x,27,'#fff3b0');
 r(11,17,3,11,st);r(11,17,1,11,stL);r(13,17,1,11,stD);r(10,16,5,2,st);r(10,16,5,1,stL);
 r(11,26,3,2,gd);p(12,24,gd);r(11,22,3,1,gd);p(12,21,gd);p(12,23,gd);
 r(4,18,3,5,rb);r(18,18,3,5,rD);r(4,18,1,5,rL);r(4,22,3,1,gd);r(18,22,3,1,gD);
 r(4,23,2,2,sk);r(19,23,2,2,sk);
 r(8,20,9,5,bk);r(8,20,9,1,bkL);r(8,24,9,1,'#3a2414');r(9,21,1,3,gd);r(15,21,1,3,gD);r(10,22,5,1,gd);p(12,21,'#fff3b0');p(12,23,gd);
 r(7,23,3,2,sk);r(15,23,3,2,sk);p(8,24,sS);p(16,24,sS);
 r(9,16,7,1,rL);
 e(12,9,5.2,4.3,sk);r(7,9,2,5,wh);r(16,9,2,5,wS);r(6,11,1,3,wS);r(18,11,1,3,wD);p(7,8,wh);p(17,8,wS);
 r(9,5,7,1,wh);r(8,6,9,1,wh);
 e(12,10.5,3.7,3.3,sk);
 e(12,15,3.5,3.4,wh);r(8,13,9,2,wh);r(9,17,7,1,wS);r(10,18,5,1,wS);r(11,19,3,1,wD);r(8,13,1,3,wS);r(16,13,1,3,wD);r(10,15,1,3,wS);r(14,15,1,3,wD);
 r(10,12,5,1,wS);r(9,12,1,1,wh);r(15,12,1,1,wh);
 p(10,11,eye);p(14,11,eye);r(9,10,2,1,wS);r(14,10,2,1,wS);p(12,11,sS);p(9,9,sS);p(15,9,sS);r(11,6,3,1,sS);
 r(11,13,3,1,'#b87a70');
}},
/* Харлан — бродяга: растрёпанные седые волосы, красный нос, заплатанный плащ, бутылка и тайная руна */
harlan:{od:'#1c1a14',sp:16,sk:'#e0b080',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const sk='#e0b080',sS='#b88a5a',eye='#3a4a30',hr='#b8b8b0',hL='#eaeae4',hD='#7a7a74',co='#5e5e3e',cL='#7e7e56',cD='#3e3e28',pt='#7a4a3a',pL='#9a6252',rp='#a8884a',tr='#4a4030',bt='#2c2418',btL='#4a3e2e',bo='#4a8a50',boL='#8ad090',rn='#6ad8e8';
 r(8,25,4,3,tr);r(13,25,4,3,'#352f22');r(7,28,5,2,bt);r(13,28,5,2,'#4a3a2a');r(7,28,2,1,btL);r(15,28,2,1,'#6a5440');
 p(10,26,'#7a6a50');p(14,27,'#7a6a50');
 [[7,17],[6,18],[6,18],[6,18],[6,18],[5,19],[5,19],[5,19],[5,19]].forEach((q,i)=>{const y=17+i;r(q[0],y,q[1]-q[0]+1,1,co);r(q[0],y,2,1,cL);r(q[1]-1,y,2,1,cD)});
 [5,7,9,12,14,16,18].forEach((x,i)=>{r(x,26,1,1+(i%2),co);r(x,27,1,1,cD)});p(6,27,co);p(8,26,co);p(11,26,co);p(17,26,co);
 r(9,19,4,3,pt);r(9,19,4,1,pL);p(10,20,'#5a342a');p(12,20,'#5a342a');r(15,22,3,3,'#6a7a58');r(15,22,3,1,'#8a9a74');
 r(7,23,11,1,rp);p(12,23,'#d8b868');r(12,24,1,3,rp);
 r(10,16,5,2,'#8a3a3a');r(10,16,5,1,'#b05050');r(8,16,9,1,'#6a5a46');
 r(4,17,3,6,cD);r(18,17,3,6,cD);r(4,17,1,6,co);r(4,22,3,1,'#2c2c1c');r(18,22,3,1,'#2c2c1c');
 r(4,23,3,2,sk);p(5,24,'#8ad8e8');p(6,23,rn);p(5,23,rn);r(4,25,1,1,sS);
 r(18,19,3,5,cD);r(18,23,3,2,sk);
 r(19,13,3,5,bo);r(19,13,1,5,boL);r(20,10,1,3,bo);r(19,9,3,1,'#c8a060');p(19,13,boL);r(19,16,3,1,'#c0e0c0');
 r(19,17,3,2,sk);
 r(11,15,3,1,sS);
 r(6,9,3,7,hr);r(16,9,3,7,hD);r(6,14,2,2,hr);r(17,14,2,3,hD);p(6,16,hD);p(7,16,hr);
 e(12,9,5.5,4.5,hr);
 p(7,4,hr);p(9,3,hL);p(12,3,hr);p(15,4,hr);p(17,5,hD);p(5,8,hD);p(19,10,hD);p(10,4,hL);p(14,4,hr);
 e(12,11.5,3.6,3,sk);
 r(9,8,7,1,hr);p(8,8,hL);p(11,8,hL);r(14,8,2,1,hD);
 p(14,8,rn);p(15,9,rn);p(14,9,'#8ae8f4');
 p(10,11,eye);p(14,11,eye);r(9,10,2,1,hD);r(14,10,2,1,hD);p(9,11,sS);p(15,11,sS);
 p(12,12,'#d87068');p(11,12,'#d88070');p(13,12,'#d88070');p(9,12,'#e8a088');p(15,12,'#e8a088');
 p(9,13,'#9a9a8c');p(10,14,'#9a9a8c');p(14,14,'#9a9a8c');p(15,13,'#9a9a8c');p(12,14,'#9a9a8c');r(11,13,3,1,'#8a5a4a');
}},
/* Грузчик — широкие плечи, повязка на лбу, ящик на плече и грузовой крюк */
dock:{od:'#1a1410',sp:16,sk:'#cc9c74',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const sk='#cc9c74',sL='#e0b48a',sS='#a8784e',eye='#2a1c10',hr='#2e2a28',hL='#5a5048',tn='#6e5a44',tL='#8e7a60',tD='#4a3c2c',su='#4a3220',rp='#c8a868',hb='#b4503a',hbL='#d6705a',tr='#4a3e32',trD='#382e24',bt='#2c2018',btL='#4a3c2e',cr='#a8743c',cL='#c8924e',cD='#6a4220',cX='#8a2e2a';
 r(8,25,4,3,tr);r(13,25,4,3,trD);r(7,28,5,2,bt);r(13,28,5,2,bt);r(7,28,2,1,btL);r(13,28,2,1,btL);
 r(8,26,4,1,tD);r(13,26,4,1,tD);

 r(6,17,13,9,tn);r(6,17,3,9,tL);r(16,17,3,9,tD);r(9,17,2,9,su);r(14,17,2,9,su);r(9,17,2,1,'#6a4a30');
 r(6,23,13,2,su);r(11,23,3,2,rp);p(11,23,'#e8d098');r(6,25,13,1,tD);
 r(2,16,5,8,sk);r(2,16,2,8,sL);r(5,16,2,8,sS);r(2,22,5,1,sS);p(3,19,sS);p(3,20,sS);
 r(2,23,5,3,su);r(2,23,5,1,'#6a4a30');r(2,24,5,3,sk);r(2,24,2,3,sL);r(2,26,1,1,sS);
 r(18,16,4,5,sk);r(18,16,2,5,sL);r(20,16,2,5,sS);r(19,13,3,4,sk);r(19,13,1,4,sL);r(21,13,1,4,sS);
 r(10,15,5,1,sS);r(9,16,7,1,sk);
 r(7,9,2,6,hr);r(16,9,2,6,hr);
 e(12,9,5.4,4.4,hr);r(8,5,3,1,hL);
 e(12,11,4,3.2,sk);r(10,14,5,1,sk);
 r(7,8,11,2,hb);r(7,8,11,1,hbL);r(17,8,2,3,hb);r(18,10,2,2,'#8a2e22');p(19,12,'#8a2e22');
 r(8,10,1,2,hr);r(16,10,1,2,hr);
 p(10,11,eye);p(14,11,eye);r(9,10,3,1,hr);r(13,10,3,1,hr);p(12,12,sS);p(9,12,sS);
 for(let x=9;x<=15;x++)if((x+1)%2)p(x,13,'#5a4636');
 r(10,13,1,1,'#5a4636');r(11,13,3,1,'#8a5040');p(9,14,'#5a4636');p(15,14,'#5a4636');
 r(17,4,7,9,cr);r(17,4,7,1,cL);r(17,12,7,1,cD);r(17,4,1,9,cL);r(23,4,1,9,cD);r(17,8,7,1,cD);r(20,5,1,3,cD);r(20,9,1,3,cD);r(18,5,2,2,cX);p(18,5,'#c8483a');r(21,10,2,1,cL);
}},
/* Путник — запылённый странник: плащ, повязка на лбу, скатка, посох */
trav:{od:'#1a1618',sp:16,sk:'#dcb08a',eyes:[[10,11],[14,11]],f:(r,e,p)=>{
 const sk='#dcb08a',sS='#b48a66',eye='#4a3a28',hr='#4a3a2a',hL='#7a6a4a',cl='#6e4e4e',cL='#8e6a62',cD='#4a3434',du='#a08a6a',duL='#c0aa88',tn='#8a8068',bd='#e8e0c8',bdS='#bcb298',bl='#b04040',bt='#3a2c24',btL='#5a483c',pw='#7a5a34',pwL='#a07a48',ro='#c0aa78',roL='#dcc898',roD='#8a7448',cn='#6a7a88',cnL='#98aab8';
 r(3,14,19,3,ro);r(3,14,19,1,roL);r(3,16,19,1,roD);r(6,14,1,3,'#6a4a30');r(18,14,1,3,'#6a4a30');
 r(8,26,4,2,'#5a5040');r(13,26,4,2,'#4a4234');r(8,26,4,1,duL);r(13,26,4,1,du);
 r(7,28,5,2,bt);r(13,28,5,2,bt);r(7,28,2,1,btL);r(13,28,2,1,btL);
 r(8,24,4,2,tn);r(13,24,4,2,tn);
 [[7,17],[6,18],[6,18],[6,18],[6,18],[5,19],[5,19],[5,19],[5,19]].forEach((q,i)=>{const y=17+i;r(q[0],y,q[1]-q[0]+1,1,cl);r(q[0],y,2,1,cL);r(q[1]-1,y,2,1,cD)});
 for(let x=5;x<=19;x++){p(x,26,du);if(x%2)p(x,25,du)}for(let x=5;x<=19;x+=2)p(x,24,duL);
 r(11,17,3,8,cD);r(11,17,1,8,'#7a5a54');r(9,17,7,1,cD);
 r(9,19,1,4,tn);r(15,19,1,4,tn);
 r(7,22,11,1,'#4a3020');r(11,22,3,1,'#c8a868');
 r(15,22,4,5,cn);r(15,22,4,1,cnL);r(16,23,1,3,cnL);r(16,21,2,1,'#5a4632');p(15,21,'#7a5a34');
 r(4,18,3,5,cl);r(18,18,3,5,cD);r(4,18,1,5,cL);r(4,22,3,1,du);r(18,22,3,1,du);
 r(4,23,3,2,sk);r(18,23,3,2,sk);p(6,24,sS);p(20,24,sS);r(3,23,1,3,pw);r(3,10,1,19,pw);r(3,10,1,19,pw);r(3,23,1,3,pwL);p(3,10,pwL);
 r(9,15,7,2,'#a89a7a');r(9,15,7,1,duL);r(10,16,5,1,du);r(11,15,3,1,sS);
 r(7,9,3,5,hr);r(16,9,3,5,hr);p(7,13,hL);p(18,13,hr);p(6,12,hr);
 e(12,9,5.5,4.5,hr);
 e(12,11.3,3.7,3.1,sk);
 r(8,6,9,2,bd);r(8,6,9,1,'#fffaf0');r(8,8,9,1,bdS);r(7,7,1,2,bd);r(17,7,1,2,bdS);
 p(15,6,bl);p(15,7,bl);p(14,7,'#d86a6a');
 r(8,9,2,2,hr);r(15,9,2,2,hr);p(11,9,hr);p(13,9,hL);p(9,9,hL);
 p(10,11,eye);p(14,11,eye);r(9,10,2,1,hr);r(14,10,2,1,hr);p(10,12,'#c09474');p(14,12,'#c09474');p(12,12,sS);
 for(let x=9;x<=15;x++)if(x%2)p(x,13,'#6a5a48');else p(x,14,'#6a5a48');
 r(11,13,3,1,'#a0665a');p(8,12,sS);p(16,12,sS);
}}
});
function npProp(d,o){const R_=R,hx=o.cl(21,2),top=o.top,od=d.od;
 if(d.pr=='spear'){const fx=o.dir>0?hx+3:hx-6;
  R_(g,hx-1,top+3,4,28,od);R_(g,hx,top+4,2,26,'#6a4528');R_(g,hx,top+4,1,26,'#8a6038');
  R_(g,hx-1,top-6,4,9,od);R_(g,hx,top-5,2,7,'#aeb6be');R_(g,hx,top-5,1,6,'#f0f4f8');R_(g,hx+1,top-4,1,4,'#6a747e');R_(g,hx-1,top+2,4,2,'#8a6a2c');
  [6,7,6,4,2].forEach((w,j)=>{const x0=o.dir>0?hx+3:hx-w;R_(g,x0-(o.dir>0?0:1),top+j,w+1,1,od)});[5,6,5,3].forEach((w,j)=>{const x0=o.dir>0?hx+3:hx-w;R_(g,x0,top+1+j,w,1,j==0?'#6a7c9c':j==3?'#34425e':'#4a5a78')})}}

function npS(id){const d=NPN[id];if(!d.c)d.c=pxs(25,31,d.od,d.f);return d.c}

/* ---------- генератор жителей: причёска, одежда, предмет — у каждого свои ---------- */
const shd2=(h,f)=>'#'+[1,3,5].map(k=>Math.max(0,Math.min(255,Math.round(parseInt(h.substr(k,2),16)*f))).toString(16).padStart(2,'0')).join('');
const NPG=o=>{const hy=o.kid?3:0,ty=o.kid?21:17,sk=o.sk,sS=shd2(sk,.82),hr=o.hr||'#5a4030',hL=shd2(hr,1.35),hD=shd2(hr,.7),tc=o.tc,tL=shd2(tc,1.25),tD=shd2(tc,.7),pn=o.pn||'#3a3a44',bt='#3a2c24',eye=o.eye||'#4a3a2a',hs=o.hs||'short';
 return{od:'#14110e',sp:o.kid?19:16,sk,eyes:[[10,11+hy],[14,11+hy]],f:(r,e,p)=>{
  if(hs=='long'||hs=='braid')r(7,10+hy,11,11,hr);
  if(hs=='hood'||hs=='veil'){r(6,12+hy,13,12,o.hc||tc)}
  r(8,25,4,3,pn);r(13,25,4,3,shd2(pn,.8));r(7,28,5,2,bt);r(13,28,5,2,bt);r(7,28,2,1,'#5a463a');r(13,28,2,1,'#5a463a');
  if(o.dress){for(let y=ty;y<27;y++){const w=Math.round((y-ty)*(o.kid?.4:.5));r(7-w,y,11+2*w,1,tc);p(7-w,y,tL);p(17+w,y,tD);p(16+w,y,tD)}}
  else{r(7,ty,11,26-ty,tc);r(7,ty,2,26-ty,tL);r(15,ty,3,26-ty,tD);r(7,ty+(o.kid?3:6),11,1,'#4a3020');r(11,ty+(o.kid?3:6),3,1,'#d8b858')}
  if(o.ap){r(9,ty+2,7,26-ty-2,o.ap);r(9,ty+2,7,1,shd2(o.ap,.8));r(10,ty,1,2,o.ap);r(14,ty,1,2,o.ap)}
  r(4,ty+1,3,6,tc);r(18,ty+1,3,6,tD);r(4,ty+6,3,2,sk);r(18,ty+6,3,2,sk);p(4,ty+7,sS);
  const it=o.it;
  if(it=='crate'){r(6,ty+5,13,8,'#9a6a38');r(6,ty+5,13,1,'#c49a5a');r(12,ty+5,1,8,'#5a3a1a');r(6,ty+12,13,1,'#5a3a1a')}
  if(it=='bag'){for(let i=0;i<7;i++)p(8+i,ty+i,'#5a3a1a');r(15,ty+6,6,5,'#8a5a2a');r(15,ty+6,6,1,'#b07a40')}
  if(it=='basket'){r(3,ty+6,8,6,'#a47a44');for(let i=0;i<8;i+=2)r(3+i,ty+7,1,5,'#7a5a30');r(3,ty+6,8,1,'#c49a5a');r(4,ty+4,2,2,'#c04a3a');r(7,ty+4,2,2,'#7a9a3a')}
  if(it=='hammer'){r(20,ty+2,1,10,'#5a3a1c');r(18,ty,5,3,'#7a7a84');r(18,ty,5,1,'#a8a8b4')}
  if(it=='book'){r(17,ty+5,5,6,'#5a3a22');r(17,ty+5,5,1,'#8a5a32');r(18,ty+6,3,1,'#d8b858')}
  if(it=='mug'){r(19,ty+5,4,4,'#d8d0b8');r(19,ty+5,4,1,'#fff');r(22,ty+6,1,2,'#b0a890')}
  if(it=='spear'){r(21,ty-9,1,24,'#6a4a2a');r(20,ty-13,3,5,'#c8ccd4');r(21,ty-14,1,1,'#fff');r(20,ty-9,3,1,'#8a2c34')}
  if(it=='mail'){r(7,ty,11,5,'#8a929c');for(let i=0;i<11;i+=2)p(7+i,ty+1,'#c4cad4');for(let i=1;i<11;i+=2)p(7+i,ty+3,'#5a626c');r(7,ty+5,11,1,'#5a626c')}
  if(it=='jar'){r(18,ty+3,4,5,'#8ab0c0');r(18,ty+3,4,1,'#d0e8f0');r(19,ty+5,2,2,'#4a7a3a')}
  r(11,14+hy,3,3,sS);e(12,11+hy,3.7,3.1,sk);
  if(hs=='short'||hs=='long'||hs=='bun'||hs=='braid'||hs=='cap'){e(12,8+hy,4.4,2.6,hr);r(8,9+hy,9,2,hr);r(8,10+hy,1,3,hD);r(16,10+hy,1,3,hD);r(9,8+hy,2,1,hL)}
  if(hs=='long'){r(7,9+hy,2,11,hr);r(16,9+hy,2,11,hD)}
  if(hs=='bun'){e(12,5+hy,2.2,2,hr);p(11,4+hy,hL)}
  if(hs=='braid'){r(7,10+hy,2,3,hr);r(6,13+hy,2,8,hr);r(17,13+hy,2,8,hD);r(6,20+hy,2,1,o.rb||'#d8405a');r(17,20+hy,2,1,o.rb||'#d8405a')}
  if(hs=='bald'){e(12,8+hy,4,2,shd2(sk,1.06));r(8,10+hy,1,3,hr);r(16,10+hy,1,3,hr)}
  if(hs=='cap'){r(8,6+hy,9,3,o.hc);r(7,9+hy,11,1,shd2(o.hc,.7));r(9,6+hy,3,1,shd2(o.hc,1.3))}
  if(hs=='wide'){r(5,8+hy,15,1,o.hc);r(8,4+hy,9,4,o.hc);r(8,7+hy,9,1,shd2(o.hc,.6));r(9,4+hy,3,1,shd2(o.hc,1.3))}
  if(hs=='kerchief'){e(12,8+hy,5,3.2,o.kc);r(7,9+hy,2,5,o.kc);r(16,9+hy,2,5,o.kc);r(7,9+hy,11,1,shd2(o.kc,1.25));if(o.band)r(9,9+hy,7,1,'#f0ece0')}
  if(hs=='helm'){const st='#8a929c',sL='#c4cad4',sD='#5a626c';e(12,8+hy,5.2,3.6,st);r(7,9+hy,11,3,st);r(7,9+hy,11,1,sD);r(9,6+hy,4,1,sL);r(12,9+hy,1,4,sD);r(7,12+hy,2,3,st);r(16,12+hy,2,3,sD);p(8,13+hy,sL)}
  if(hs=='hood'){e(12,8+hy,5.5,4,o.hc);r(7,9+hy,11,5,o.hc);e(12,12+hy,3.2,2.6,sk);r(8,10+hy,9,1,shd2(o.hc,.55))}
  if(o.bd){r(9,13+hy,7,2,o.bd);e(12,14.5+hy,3.2,1.7,o.bd);r(10,12+hy,5,1,o.bd)}
  p(10,11+hy,eye);p(14,11+hy,eye);p(12,12+hy,sS);if(!o.bd)r(11,13+hy,3,1,'#8a5040');
  if(o.kid||o.dress){p(9,12+hy,'#e8a090');p(15,12+hy,'#e8a090')}
 }}};
Object.assign(NPN,{
torg1:NPG({sk:'#e8b890',hs:'kerchief',kc:'#c8b050',hr:'#7a4a2a',tc:'#a04a3a',dress:1,ap:'#e8e0d0',it:'basket'}),
torg2:NPG({sk:'#d8a880',hs:'cap',hc:'#4a6a4a',hr:'#3a2a20',tc:'#5a7a4a',pn:'#4a3a2a',ap:'#8a6a44',bd:'#3a2a20'}),
kid1:NPG({kid:1,sk:'#e8b890',hs:'short',hr:'#c8903a',tc:'#4a6a9a',pn:'#5a4a3a'}),
kid2:NPG({kid:1,sk:'#f2caa6',hs:'braid',hr:'#5a3a20',tc:'#a04a6a',dress:1}),
granny:NPG({sk:'#e0b898',hs:'bun',hr:'#d8d8d8',tc:'#6a5a7a',dress:1,ap:'#d8d0c0',it:'basket'}),
courier:NPG({sk:'#d0a078',hs:'cap',hc:'#3a5a7a',hr:'#2a2018',tc:'#4a7a8a',pn:'#3a3a4a',it:'bag'}),
work1:NPG({sk:'#d0a078',hs:'short',hr:'#3a2a1a',tc:'#8a7a5a',pn:'#4a3a2a',ap:'#6a4a2a',it:'crate',bd:'#4a3a2a'}),
work2:NPG({sk:'#e0b088',hs:'cap',hc:'#7a5a3a',hr:'#6a4a2a',tc:'#6a6a50',pn:'#4a4034',it:'crate'}),
eliza:NPG({sk:'#f2caa6',hs:'long',hr:'#a05a3a',tc:'#4a7a4a',dress:1,ap:'#e8e0d0',it:'jar'}),
shady:NPG({sk:'#c8a080',hs:'hood',hc:'#2a2a34',tc:'#2a2a34',pn:'#1a1a22',eye:'#c8c040'}),
cit1:NPG({sk:'#e8b890',hs:'bun',hr:'#4a3020',tc:'#9a5a6a',dress:1}),
cit2:NPG({sk:'#d8a880',hs:'short',hr:'#6a5a40',tc:'#5a6a9a',pn:'#4a4a54',bd:'#6a5a40'}),
barm:NPG({sk:'#f0c8a4',hs:'braid',hr:'#8a3a2a',tc:'#8a4a3a',dress:1,ap:'#f0ece0',it:'mug',rb:'#e8c858'}),
pat1:NPG({sk:'#dcae88',hs:'wide',hc:'#4a3a5a',hr:'#3a2a20',tc:'#7a4a4a',pn:'#3a3438',it:'mug',bd:'#3a2a20'}),
pat2:NPG({sk:'#d8a880',hs:'cap',hc:'#5a4a30',hr:'#7a5a3a',tc:'#6a7a4a',pn:'#4a4030',bd:'#7a5a3a'}),
pat3:NPG({sk:'#d8b090',hs:'hood',hc:'#5a6a7a',tc:'#6a7a8a',pn:'#3a3e48'}),
smithx:NPG({sk:'#d09a74',hs:'bald',hr:'#4a2a18',tc:'#8a6a4a',pn:'#3a3038',ap:'#3a3030',it:'hammer',bd:'#5a3a22'}),
herbm:NPG({sk:'#f2caa6',hs:'kerchief',kc:'#7a9a5a',tc:'#6a8a5a',dress:1,ap:'#e8e0d0',it:'jar'}),
nun:NPG({sk:'#f2d0b0',hs:'kerchief',kc:'#2a2a34',band:1,tc:'#2a2a34',dress:1,it:'book'})});
NPN.guard2=NPG({sk:'#d8a880',hs:'helm',hr:'#3a2a20',tc:'#4a5a78',pn:'#3a3e48',it:'spear',bd:'#4a3a2a'});
NPN.barr=NPG({sk:'#e0b088',hs:'helm',hr:'#6a4a2a',tc:'#6a3a40',pn:'#3a3438',ap:'#8a929c',it:'mail'});
NPN.lina=NPG({kid:1,sk:'#fbd8ba',hs:'short',hr:'#8a5a30',tc:'#5a6a8a',pn:'#4a3a2a'});
function dN2(n){
 const d=NPN[n.id],s=npS(n.id),W=25,H=31,x=Math.round(n.x*T+8),y=Math.round(n.y*T+15),dir=P.x<x?-1:1,oy=Math.sin(tm*2+n.x)>.45?-1:0,top=y-H,
  cl=(c,w)=>dir>0?x+c-12:x-c-w+12;
 R(g,x-9,y-2,18,3,'#0005');R(g,x-7,y-3,14,1,'#0003');
 if(n.id=='helga'){const hx=cl(20,2);R(g,hx-1,top+9+oy,4,2,'#0000');R(g,hx,top+12+oy,2,17,'#1e1614');R(g,hx,top+12+oy,2,16,'#6a4528');R(g,cl(20,1),top+12+oy,1,16,'#8a6038');
  const hh=cl(17,8);R(g,hh,top+6+oy,8,8,'#1e1614');R(g,hh+1,top+7+oy,6,6,'#6c7476');R(g,hh+1,top+7+oy,6,1,'#d0d6d6');R(g,hh+1,top+12+oy,6,1,'#40484a');R(g,hh+1,top+9+oy,1,3,'#9aa2a4');
  if(S=='play'&&Math.random()<.05)burst(hh+4,top+14,'#ffb040',1)}
 if(n.id=='miren'){const sx=cl(19,2);R(g,sx-1,top+5+oy,4,25,'#1c1424');R(g,sx,top+6+oy,2,24,'#7a5430');R(g,sx,top+6+oy,1,24,'#a67a48');
  const q=.5+.5*Math.sin(tm*3),ox=sx+1,oyy=top+3+oy;g.globalAlpha=.25+.2*q;disc(g,ox,oyy,8,'#7cf0a0');g.globalAlpha=1;disc(g,ox,oyy,4,'#1c1424');disc(g,ox,oyy,3,'#7cf0a0');disc(g,ox,oyy,2,'#bff7c8');R(g,ox-1,oyy-2,1,1,'#fff');
  for(let k=0;k<3;k++){const a=tm*1.4+k*2.1;g.globalAlpha=.5+.5*Math.sin(a*2);R(g,x+Math.cos(a)*13,y-16+Math.sin(a*1.3)*8+oy,1,1,'#d8ffd0')}g.globalAlpha=1}
 if(d.pr)npProp(d,{cl,top,dir,x,y,oy});
 g.save();g.translate(x,0);g.scale(dir,1);
 g.drawImage(s,0,d.sp-1,W,H-d.sp+1,-12,top+d.sp-1,W,H-d.sp+1);
 g.drawImage(s,0,0,W,d.sp,-12,top+oy,W,d.sp);
 if(((tm+n.x*1.3)%4.3)<.13){g.fillStyle=d.sk;d.eyes.forEach(e=>g.fillRect(e[0]-12,top+e[1]+oy,1,1))}
 g.restore();
 if(Math.hypot(P.x-x,P.y-y)<30){const by=y-H+(d.t0||0)-9+Math.round(Math.sin(tm*5));R(g,x-6,by,12,9,'#2a2420');R(g,x-5,by+1,10,7,'#f8ecc8');R(g,x-1,by+9,2,2,'#2a2420');R(g,x-1,by+8,2,1,'#f8ecc8');R(g,x-3,by+4,2,2,'#6c5b3b');R(g,x,by+4,2,2,'#6c5b3b');R(g,x+3,by+4,1,2,'#6c5b3b')}
}
function dN(n){if(n.hid)return;
 if(NPN[n.id]){dN2(n);return}
 if(!NP[n.id]){dNold(n);return}
 const x=Math.round(n.x*T+8),y=Math.round(n.y*T+15),dir=P.x<x?-1:1,s=npSpr(n.id),h=s.height,pq=n.id=='plaque',oy=pq?0:(Math.sin(tm*2+n.x)>.45?-1:0);
 R(g,x-7,y-2,14,3,'#0005');R(g,x-5,y-3,10,1,'#0003');
 g.save();g.translate(x,0);g.scale(dir,1);g.drawImage(s,-8,y-h+oy);g.restore();
 if(n.id=='miren'){const sx=x+dir*7;R(g,sx-(dir<0?1:0),y-21+oy,2,21,'#7a5430');R(g,sx-(dir<0?1:0),y-21+oy,1,21,'#a67a48');R(g,x+dir*5-(dir<0?2:0),y-13+oy,3,3,'#f2caa6');
  const q=.5+.5*Math.sin(tm*3);g.globalAlpha=.25+.2*q;disc(g,sx,y-24+oy,6,'#7cf0a0');g.globalAlpha=1;disc(g,sx,y-24+oy,3,'#bff7c8');R(g,sx-1,y-26+oy,1,1,'#fff');
  for(let k=0;k<3;k++){const a=tm*1.4+k*2.1;g.globalAlpha=.5+.5*Math.sin(a*2);R(g,x+Math.cos(a)*12,y-14+Math.sin(a*1.3)*7+oy,1,1,'#d8ffd0')}g.globalAlpha=1}
 else if(n.id=='helga'){const hx=x+dir*8;R(g,hx,y-16+oy,1,13,'#6a4528');R(g,hx-2,y-20+oy,5,4,'#9aa0a2');R(g,hx-2,y-20+oy,5,1,'#d0d6d6');R(g,hx-2,y-17+oy,5,1,'#5a6062');if(S=='play'&&Math.random()<.05)burst(hx,y-6,'#ffb040',1)}
 else if(pq){const q=.4+.3*Math.sin(tm*2);g.globalAlpha=q*.5;disc(g,x,y-9,9,'#40d0b0');g.globalAlpha=1;
  for(let k=0;k<3;k++){const a=tm*.9+k*2.1;g.globalAlpha=.5+.5*Math.sin(a*2);R(g,x+Math.cos(a)*9,y-h-3+Math.sin(a*1.7)*5,1,1,'#bff7e8')}g.globalAlpha=1;const o=Math.sin(tm*2)*1.5;disc(g,x,y-h-6+o,2,'#66e0c8');R(g,x,y-h-7+o,1,1,'#fff')}
 else if(n.id=='tobi'&&Math.floor(tm*.7+n.x)%4==0)R(g,x+dir*2-(dir<0?1:0),y-19+oy,1,1,'#fff');
 if(Math.hypot(P.x-x,P.y-y)<30){const by=y-h-(pq?14:10)+Math.round(Math.sin(tm*5));R(g,x-6,by,12,9,'#2a2420');R(g,x-5,by+1,10,7,'#f8ecc8');R(g,x-1,by+9,2,2,'#2a2420');R(g,x-1,by+8,2,1,'#f8ecc8');R(g,x-3,by+4,2,2,'#6c5b3b');R(g,x,by+4,2,2,'#6c5b3b');R(g,x+3,by+4,1,2,'#6c5b3b')}
}
function dNold(n){
 const x=Math.round(n.x*T+8),y=Math.round(n.y*T+15);
 const b=Math.round(Math.sin(tm*2.2+n.x)*.6);
 if(n.id=='plaque')R(g,x-8,y-2,16,3,'#0005');
 else R(g,x-6,y-2,12,3,'#0005');
 if(n.id=='plaque'){
  R(g,x-8,y-4,16,4,'#454d4c');R(g,x-7,y-5,14,2,'#78817a');
  R(g,x-7,y-26,14,22,'#515d5a');R(g,x-6,y-25,12,19,'#89918a');
  R(g,x-6,y-25,2,19,'#b8c0b2');R(g,x+4,y-24,2,17,'#59645f');
  R(g,x-5,y-23,10,2,'#aeb8aa');R(g,x-5,y-7,10,1,'#3c4945');
  R(g,x-3,y-19,2,1,'#44534d');R(g,x+1,y-19,3,1,'#44534d');
  R(g,x-3,y-16,6,1,'#52615a');R(g,x-3,y-13,2,1,'#52615a');R(g,x+1,y-13,3,1,'#52615a');
  R(g,x-2,y-11,1,3,'#b9d9c4');R(g,x-1,y-10,3,1,'#b9d9c4');R(g,x+1,y-12,1,3,'#b9d9c4');
  R(g,x-5,y-22,1,1,'#d8e0c8');R(g,x+4,y-8,1,1,'#d8e0c8');
  const pulse=.45+.35*(.5+.5*Math.sin(tm*2));g.globalAlpha=pulse;disc(g,x,y-30,3,'#66b9d0');disc(g,x,y-30,1,'#e0fff0');g.globalAlpha=1;
  return;
 }
 if(n.id=='miren'){
  R(g,x+5,y-17,2,17,'#5b4028');R(g,x+4,y-18,4,3,'#a88b54');R(g,x+5,y-21,2,4,'#d8c48a');R(g,x+6,y-20,1,2,'#fff0b0');
  R(g,x-5,y-15+b,10,10,'#40304e');R(g,x-6,y-9+b,12,4,'#59406a');
  R(g,x-4,y-16+b,8,10,'#7d5b8e');R(g,x-2,y-15+b,4,8,'#a77b9b');
  R(g,x-5,y-13+b,2,6,'#c3a9c8');R(g,x+3,y-13+b,2,6,'#594365');
  R(g,x-3,y-8+b,6,2,'#d4b66c');R(g,x-1,y-8+b,2,2,'#8a633b');
  R(g,x-6,y-13+b,2,6,'#594365');R(g,x-6,y-8+b,2,2,'#e8c29a');
  R(g,x+4,y-13+b,2,5,'#594365');R(g,x+4,y-9+b,2,2,'#e8c29a');
  R(g,x-4,y-5,3,4,'#49352e');R(g,x+1,y-5,3,4,'#49352e');
  R(g,x-4,y-2,3,1,'#201a1a');R(g,x+1,y-2,3,1,'#201a1a');
  R(g,x-4,y-26+b,8,3,'#d7d5d0');R(g,x-5,y-24+b,2,7,'#c5c7c5');R(g,x+3,y-24+b,2,7,'#b9bec0');
  R(g,x-3,y-24+b,6,7,'#e7c19e');R(g,x-3,y-24+b,6,2,'#d9d4cf');R(g,x-4,y-26+b,8,2,'#f0eee5');
  R(g,x-2,y-20+b,2,1,'#55413d');R(g,x+1,y-20+b,2,1,'#55413d');R(g,x,y-18+b,1,1,'#b87568');
  R(g,x-3,y-27+b,2,2,'#578b4d');R(g,x-1,y-28+b,2,2,'#83ad5b');R(g,x+1,y-28+b,2,2,'#5f984b');R(g,x+3,y-26+b,2,2,'#9ab96a');
  R(g,x-1,y-24+b,2,1,'#fff0d0');
 }else if(n.id=='tobi'){
  R(g,x+3,y-13+b,3,7,'#704526');R(g,x+3,y-8+b,3,2,'#c58b42');R(g,x+4,y-12+b,1,2,'#e0b66a');
  R(g,x-5,y-15+b,10,10,'#344d36');R(g,x-4,y-15+b,8,9,'#b47b36');
  R(g,x-4,y-14+b,2,7,'#d69b4c');R(g,x+2,y-14+b,2,7,'#8b5c32');
  R(g,x-1,y-14+b,3,8,'#745039');R(g,x,y-13+b,1,6,'#e2b965');
  R(g,x-6,y-13+b,2,6,'#8e5e31');R(g,x-6,y-8+b,2,2,'#e5b77b');
  R(g,x+4,y-13+b,2,5,'#8e5e31');R(g,x+4,y-9+b,2,2,'#e5b77b');
  R(g,x-4,y-7+b,8,2,'#4b3927');R(g,x-2,y-7+b,4,2,'#c59a4b');
  R(g,x-4,y-5,3,4,'#4a382a');R(g,x+1,y-5,3,4,'#4a382a');
  R(g,x-4,y-2,3,1,'#211b17');R(g,x+1,y-2,3,1,'#211b17');
  R(g,x-5,y-25+b,10,8,'#294b35');R(g,x-4,y-26+b,8,3,'#456d42');
  R(g,x-3,y-24+b,6,7,'#e8bd91');R(g,x-4,y-23+b,2,5,'#31563b');R(g,x+3,y-23+b,2,5,'#31563b');
  R(g,x-2,y-22+b,2,1,'#49332a');R(g,x+1,y-22+b,2,1,'#49332a');R(g,x,y-19+b,1,1,'#bd7962');
  R(g,x-2,y-26+b,5,2,'#6b472b');R(g,x-1,y-27+b,4,2,'#9a6a38');
  R(g,x+4,y-27+b,1,4,'#d5b95d');R(g,x+5,y-28+b,1,2,'#8cac62');
 }else if(n.id=='helga'){
  R(g,x+6,y-18,1,14,'#68452e');R(g,x+4,y-19,4,3,'#8b8f91');R(g,x+5,y-21,4,3,'#b9c0bd');
  R(g,x-5,y-15+b,10,10,'#633d35');R(g,x-4,y-15+b,8,9,'#984d3d');R(g,x-4,y-14+b,8,7,'#b35c45');
  R(g,x-3,y-13+b,6,7,'#493d38');R(g,x-2,y-12+b,4,5,'#a98a63');R(g,x-1,y-11+b,2,4,'#c3a276');
  R(g,x-6,y-14+b,2,7,'#744139');R(g,x-6,y-8+b,2,2,'#9b7650');
  R(g,x+4,y-14+b,2,6,'#744139');R(g,x+4,y-9+b,2,3,'#9b7650');
  R(g,x-5,y-7+b,2,2,'#c49a6b');R(g,x+4,y-7+b,2,2,'#c49a6b');
  R(g,x-5,y-7+b,10,2,'#49322b');R(g,x-1,y-7+b,3,2,'#d0a85e');
  R(g,x-4,y-5,3,4,'#514039');R(g,x+1,y-5,3,4,'#514039');
  R(g,x-4,y-2,4,1,'#241d19');R(g,x+1,y-2,4,1,'#241d19');
  R(g,x-4,y-26+b,8,5,'#777d7b');R(g,x-4,y-28+b,8,3,'#aeb5b1');R(g,x-3,y-25+b,6,3,'#858b87');
  R(g,x-3,y-24+b,6,7,'#d6a77f');R(g,x-3,y-22+b,2,1,'#49302a');R(g,x+1,y-22+b,2,1,'#49302a');
  R(g,x-1,y-19+b,2,1,'#98604d');
  R(g,x-4,y-25+b,8,2,'#4d5351');R(g,x-3,y-24+b,2,1,'#d7c47c');R(g,x+1,y-24+b,2,1,'#d7c47c');
  R(g,x-5,y-27+b,2,3,'#8b918f');R(g,x+3,y-27+b,2,3,'#aeb5b1');R(g,x+4,y-26+b,1,3,'#a65b3c');
 }else{
  R(g,x-5,y-15+b,10,11,n.c||'#667b72');R(g,x-4,y-25+b,8,9,'#d9b18d');
  R(g,x-4,y-27+b,8,3,'#554536');R(g,x-2,y-22+b,2,1,'#30251f');R(g,x+1,y-22+b,2,1,'#30251f');
  R(g,x-4,y-4,3,4,'#44352c');R(g,x+1,y-4,3,4,'#44352c');
 }
 if(Math.hypot(P.x-x,P.y-y)<28){
  R(g,x-4,y-37,8,7,'#302c28');R(g,x-3,y-38,6,7,'#f5e7bd');
  R(g,x-1,y-36,2,3,'#6c5b3b');R(g,x,y-33,2,2,'#f5e7bd');
 }
}
function dC(c){const x=c.x*T,y=c.y*T+15,o=fl['c'+c.id];R(g,x+1,y-2,14,3,'#0004');R(g,x+2,y-9,12,8,'#7a4a24');R(g,x+2,y-9,12,2,'#9a6a34');R(g,x+2,y-5,12,1,'#4a2a10');if(o){R(g,x+2,y-14,12,5,'#9a6a34');R(g,x+3,y-9,10,3,'#ffe080')}else{R(g,x+2,y-12,12,4,'#8a5a2c');R(g,x+2,y-12,12,1,'#b07a3c');R(g,x+7,y-7,2,3,'#e8c040')}R(g,x+2,y-9,2,8,'#c0a040');R(g,x+12,y-9,2,8,'#c0a040');if(!o&&Math.floor(tm*3)%4==0)R(g,x+11,y-14,2,2,'#fff')}
function hrt(x,y,c){const h=['01101100','11111110','11111110','01111100','00111000','00010000'];h.forEach((r,j)=>{for(let i=0;i<8;i++)if(r[i]=='1')R(g,x+i,y+j,1,1,c)})}
const FF='"Handjet","Segoe UI",Arial,sans-serif';
['400','700'].forEach(w=>document.fonts&&document.fonts.load(w+' 12px Handjet','АЯаяAZ'));
function tfont(){const f=g.font,sz=+(/(\d+)px/.exec(f)||[0,8])[1];return (/bold/.test(f)?'bold ':'')+(sz*1.4).toFixed(1)+'px '+FF}
function tw(s){tg.font=tfont();return tg.measureText(s).width}
function tx(s,x,y,c,a){x+=TXO[0];y+=TXO[1];tg.save();tg.globalAlpha=g.globalAlpha;tg.font=tfont();tg.textAlign=a=='center'?'center':a=='right'?'right':'left';tg.textBaseline='alphabetic';tg.lineJoin='round';tg.lineWidth=2.6;tg.strokeStyle='rgba(6,8,14,.95)';tg.strokeText(s,x,y);tg.fillStyle=c||'#fff';tg.fillText(s,x,y);tg.restore()}
function tdim(){tg.clearRect(0,0,W,H)}
function plate(x,y,w,h,a){g.fillStyle='rgba(8,10,16,'+(a||.62)+')';g.fillRect(x,y,w,h);g.fillStyle='rgba(232,224,200,.25)';g.fillRect(x,y,w,1);g.fillRect(x,y+h-1,w,1)}
function tplate(s,x,y,c,al){const w=Math.ceil(tw(s))+8,px=al=='center'?x-w/2:al=='right'?x-w+3:x-3;plate(Math.round(px),y-9,w,13);tx(s,x,y,c,al)}
const PCH={
'Эйдан':{sk:'#d9a883',hr:'#3a261a',hl:'#7a5638',ey:'#4f9a5e',cl:'#3a3630',tr:'#8a6a44',bg:'#2b2638',gl:'#e8a070',hs:'messy',bd:'stub',scar:1,arm:1,br:2,lip:'#b8685c'},
'Астера':{ast:1,sk:'#fbefe8',hr:'#aeb3c0',hl:'#eceef4',ey:'#62c0ff',cl:'#27437e',tr:'#e4ecff',bg:'#17254e',gl:'#a8bcff',hs:'long',cir:1,fem:1,lip:'#e4708e',pend:1,bc:'#9aa2d0',lash:'#3a3566'},
'Гаррет':{sk:'#d8ab86',hr:'#4a3a30',hl:'#7a6a5a',ey:'#5a7a9a',cl:'#4a5a78',tr:'#9aa4ae',bg:'#1e2838',gl:'#7a94b8',hs:'helm',bd:'mus',mail:1,br:2,lip:'#9a5a4a'},
'Страж':{sk:'#dcb08c',hr:'#4a3a30',hl:'#7a6a5a',ey:'#6a5a4a',cl:'#4a5a78',tr:'#9aa4ae',bg:'#1e2838',gl:'#7a94b8',hs:'helm',mail:1,br:1,lip:'#9a5a4a'},
'Марта':{sk:'#f8d4b0',hr:'#b8552c',hl:'#e08a58',ey:'#4a8a6a',cl:'#8a3040',tr:'#f0e4cc',bg:'#33211e',gl:'#f0a050',hs:'kerch',fem:1,lip:'#d06868',kc:'#a8483a'},
'Томас':{sk:'#e8bc94',hr:'#7a5230',hl:'#a87a4a',ey:'#6a5a3a',cl:'#8a5a2c',tr:'#d4aa66',bg:'#2c2618',gl:'#e0b058',hs:'cap',bd:'full',lip:'#a8604e',round:1},
'Харлан':{sk:'#e0b080',hr:'#aaaaaa',hl:'#e0e0e0',ey:'#6a7a5a',cl:'#5e5e3e',tr:'#80805a',bg:'#241f16',gl:'#d0a040',hs:'messy',bd:'stub',rn:1,br:2,lip:'#a8604e'},
'Финн':{sk:'#fbd8ba',hr:'#8a5a30',hl:'#b88a50',ey:'#5a96d8',cl:'#5a6a8a',tr:'#f0e8c8',bg:'#20302a',gl:'#b0d0f0',hs:'messy',child:1,lip:'#c8706c'},
'Отец Ренар':{sk:'#ecc8a4',hr:'#b8b8b8',hl:'#f0f0f0',ey:'#6a8aa8',cl:'#d8d0c0',tr:'#ecc868',bg:'#2a2230',gl:'#f0e0a8',hs:'tons',bd:'full',sym:1,br:1,lip:'#a8605a'},
'Путник':{sk:'#dcb08a',hr:'#4a3a2a',hl:'#7a6a4a',ey:'#5a5a4a',cl:'#6e4e4e',tr:'#907060',bg:'#1e1c1e',gl:'#9a7a6a',hs:'messy',bd:'stub',band:1,lip:'#9a5a50'},
'Грузчик':{sk:'#cc9c74',hr:'#2e2a28',hl:'#5a5048',ey:'#4a3a2a',cl:'#5e4e3e',tr:'#907050',bg:'#221e1a',gl:'#907a58',hs:'headband',bd:'stub',br:2,lip:'#9a5a4a'},
'Мирен':{sk:'#f6d2ae',hr:'#e8e8f0',hl:'#ffffff',ey:'#7cd060',cl:'#6e4e92',tr:'#e8c878',bg:'#1e1c30',gl:'#80f0a8',hs:'long',fem:1,lip:'#c87a84',bc:'#b4b8c8',old:1},
'Хельга':{sk:'#dcae86',hr:'#c8ccca',hl:'#f0f2f0',ey:'#6a5a4a',cl:'#7e5644',tr:'#e8bc60',bg:'#2c1c16',gl:'#ff9c48',hs:'kerch',kc:'#b8563e',fem:1,lip:'#a8605a',soot:1,old:1},
'Тоби':{sk:'#f4c8a0',hr:'#6aa65a',hl:'#8bc874',ey:'#4a3a2a',cl:'#c8924a',tr:'#8e6234',bg:'#1e281a',gl:'#98d080',hs:'hood',hc:'#5e9850',child:1,lip:'#d8807c'}};
const PC={};
function pSh(h,f){h=h.slice(1,7);return '#'+[0,2,4].map(i=>{let c=parseInt(h.substr(i,2),16);c=f<1?c*f:c+(255-c)*(f-1);return Math.max(0,Math.min(255,Math.round(c))).toString(16).padStart(2,'0')}).join('')}
function pdef(nm){let h=0;for(const ch of nm)h=(h*31+ch.charCodeAt(0))>>>0;const q=a=>a[h%a.length];return{sk:q(['#dcae88','#c8946e','#e8c09a']),hr:q(['#5a3a22','#9a9a9a','#2a2a34','#b0802e']),hl:'#ffffff40',ey:'#5a5a46',cl:q(['#5a3434','#345a46','#40405e','#645232']),tr:'#9a8a66',bg:'#1c201c',gl:'#9aaa9a',hs:q(['short','messy','hood']),hc:'#44445a',lip:'#a8605a'}}
function portrait(nm,e,t,nb){const k=nm+'|'+e+'|'+(t?1:0)+(nb?'n':'');if(PC[k])return PC[k];const c=PCH[nm]||(PCH[nm]=pdef(nm));return PC[k]=mk(56,64,x=>pRender(x,c,e,t,nb))}
function pRender(x,c,e,tk,nb){if(c.ast){pAst(x,e,tk,nb);return}const R_=(a,b,w,h,col)=>R(x,a,b,w,h,col),S=pSh,sk=c.sk,hr=c.hr,fem=c.fem,ch=c.child,
 EL=(cx,cy,rx,ry,col)=>{for(let yy=Math.floor(cy-ry);yy<=Math.ceil(cy+ry);yy++)for(let xx=Math.floor(cx-rx);xx<=Math.ceil(cx+rx);xx++)if(((xx+.5-cx)/rx)**2+((yy+.5-cy)/ry)**2<=1)R_(xx,yy,1,1,col)},
 ol=S(sk,.5),skL=S(sk,1.16),skD=S(sk,.84),skDD=S(sk,.7),hD=S(hr,.68),hL=c.hl||S(hr,1.4),bgc=c.bg;
 if(!nb){R_(0,0,56,64,bgc);R_(0,0,56,20,S(bgc,1.22));R_(0,20,56,16,S(bgc,1.08));R_(0,50,56,14,S(bgc,.78));
 for(let i=7;i>0;i--){x.globalAlpha=c.cir?.1:.075;x.fillStyle=c.gl;x.beginPath();x.ellipse(28,25,8+i*5,10+i*5,0,0,7);x.fill()}x.globalAlpha=1;
 for(let i=0;i<22;i++){const a=(i*29+7)%54,b=(i*47+3)%44,s=i%5==0?2:1;R_(a,b,s,s,c.gl+(c.cir?'66':'30'))}}
 if(c.cir)[[6,8],[47,14],[10,38],[48,34],[44,5]].forEach(([a,b])=>{R_(a,b-2,1,5,'#ffffffb0');R_(a-2,b,5,1,'#ffffffb0');R_(a,b,1,1,'#fff')});
 // задние волосы
 if(c.hs=='long'){EL(28,26,17,19,hD);EL(28,26,16,18,hr);R_(10,28,36,36,hD);R_(11,28,34,36,hr);R_(11,40,6,24,hD);R_(39,40,6,24,hD);for(let i=0;i<8;i++)R_(13+i*4,18+(i%3)*2,1,44,i%2?hL:S(hr,.9));if(c.cir)for(let i=0;i<10;i++)R_(11+i*3.5|0,56+(i%2)*3,3,2,'#b8b4e8')}
 if(c.hs=='hood')EL(28,28,19,23,S(c.hc,.6));
 if(c.hs=='kerch')EL(28,24,15,16,c.kc);
 if(c.hs=='braids')EL(28,24,15,14,hD);
 // торс
 for(let y=46;y<64;y++){const w=Math.min(25,Math.round(11+(y-46)*2));R_(28-w-1,y,2*w+2,1,S(c.cl,.45));R_(28-w,y,2*w,1,c.cl);R_(28-w,y,3,1,'#ffffff1c');R_(28+w-8,y,8,1,'#00000036')}
 for(let i=0;i<5;i++)R_(11+i*8,54,1,10,'#00000022');
 if(c.mail)for(let yy=47;yy<64;yy++)for(let xx=5;xx<51;xx++)if((xx+yy)%2&&Math.abs(xx-28)<Math.min(25,11+(yy-46)*2))R_(xx,yy,1,1,'#ffffff1e');
 if(c.arm){EL(14,50,9,5,'#3a2a1c');EL(14,50,8,4,'#7a828c');R_(8,47,12,1,'#d0d8e0');R_(9,50,10,2,'#555c66');R_(19,48,2,16,'#241810');R_(36,48,2,16,'#241810');R_(21,49,14,2,'#8a6a44')}
 if(c.mail){EL(13,50,9,5,'#444c56');EL(13,50,8,4,'#8a929c');R_(7,47,12,1,'#d8e0e8')}
 R_(19,46,18,3,S(c.tr,.6));R_(20,46,16,2,c.tr);R_(20,46,16,1,'#ffffff40');
 if(c.sym){R_(26,53,4,7,ol);R_(27,54,2,5,c.tr);R_(25,56,6,1,c.tr)}
 if(c.cir){ // открытые плечи, V-вырез
  for(let y=46;y<54;y++){const w=Math.max(0,Math.round(12-(y-46)*1.5)),w2=Math.min(25,Math.round(11+(y-46)*2));R_(28-w2,y,w2-w,1,c.cl);R_(28-w,y,2*w,1,sk);R_(28-w,y,2*w,1,'#00000008');R_(28-w-1,y,1,1,c.tr);R_(28+w,y,1,1,c.tr)}
  R_(21,46,14,1,'#ffffff30');R_(27,53,2,1,c.tr);R_(27,54,2,3,'#a0e0ff');R_(27,54,1,1,'#fff');R_(27,57,2,1,c.tr);for(let i=0;i<9;i++)R_(7+i*5,60,3,1,c.tr);for(let i=0;i<6;i++)R_(18+i*4,47+(i%2),1,1,'#fff')}
 // шея
 if(!fem)R_(24,37,8,11,ol);R_(fem?24:25,37,fem?8:6,10,sk);R_(25,37,6,4,skD);R_(30,41,1,6,skD);R_(25,41,1,6,skL);
 // уши
 R_(15,27,3,6,ol);R_(16,28,2,4,sk);R_(16,29,1,2,skD);R_(38,27,3,6,ol);R_(38,28,2,4,sk);R_(39,29,1,2,skD);
 // голова
 const jw=fem?.93:c.round?1.06:1,hw=y=>{if(y<12||y>45)return 0;if(y<=27){const u=(27-y)/15.5;return Math.round(11.6*jw*Math.sqrt(Math.max(0,1-u*u)))}const u=(y-27)/(fem?17:16.5);return Math.max(fem?2:3,Math.round(11.6*jw*Math.sqrt(Math.max(0,1-Math.pow(u,2.4)))))};
 for(let y=11;y<=45;y++){const w=hw(y);if(w>0)R_(28-w-1,y,2*w+2,1,ol)}
 for(let y=12;y<=44;y++){const w=hw(y);if(w<=0)continue;R_(28-w,y,2*w,1,sk);R_(28-w,y,2,1,skL);R_(28+w-3,y,3,1,skD);if(y>=40)R_(28-w,y,2*w,1,'#0000000c')}
 R_(20,41,16,1,'#00000008');
 if(fem||ch||e=='smile'){R_(16,34,5,3,'#ff8a9a2c');R_(35,34,5,3,'#ff8a9a2c');R_(17,35,3,1,'#ff8a9a2c');R_(36,35,3,1,'#ff8a9a2c')}
 if(c.old){R_(18,37,1,3,'#00000014');R_(37,37,1,3,'#00000014');R_(20,24,3,1,'#0000000e');R_(33,24,3,1,'#0000000e')}
 // бороды
 if(c.bd=='stub')for(let y=38;y<=44;y++){const w=hw(y);for(let xx=28-w;xx<28+w;xx++)if((xx*73+y*151)%9==0)R_(xx,y,1,1,'#00000030')}
 if(c.bd=='full'){for(let y=33;y<=51;y++){const w=y<=44?hw(y)+1:Math.max(2,7-(y-45));R_(28-w-1,y,2*w+2,1,hD);R_(28-w,y,2*w,1,hr);if(y%3==1)R_(28-w+2,y,2*w-5,1,hL);R_(28+w-3,y,3,1,'#00000030')}}
 // глаза
 const sad=e=='sad',ang=e=='angry',sur=e=='surprised',smi=e=='smile',big=fem||ch,ew=c.cir?8:big?7:6,eh=sur?6:c.cir?6:big?5:4,y0=sur?26:c.cir?27:28,lash=c.lash||(fem?'#3a2430':'#241820'),ec=c.ey,eD=S(ec,.55),eL=S(ec,1.35);
 [[22,0],[34,1]].forEach(([cx,m])=>{const x0=cx-(ew>>1),out=m?x0+ew:x0-1,inn=m?x0:x0+ew-1;
  R_(x0+1,y0,ew-2,1,'#f2eee8');R_(x0,y0+1,ew,eh-1,'#f6f2ee');R_(x0,y0+eh-1,ew,1,'#e0dad6');
  const iw=c.cir?5:big?4:3,ih=Math.min(eh-1,c.cir?5:big?4:3),ix=cx-(iw>>1)+(m?0:0),iy=y0+(sad?2:1)-(eh>=5?0:0);
  R_(ix,iy,iw,ih,ec);R_(ix,iy,iw,1,eD);R_(ix,iy+1,iw,1,S(ec,.8));R_(ix,iy+ih-1,iw,1,eL);if(c.cir){R_(ix+1,iy+1,2,3,'#101c4a');R_(ix+1,iy+1,2,1,'#1a2c6a')}else R_(ix+1,iy+1,iw-2,Math.max(1,ih-2),'#0c0810');
  R_(ix,iy,1,1,'#fff');if(c.cir){R_(ix+1,iy,1,1,'#fff');R_(ix+iw-1,iy+ih-2,1,2,'#ffffffc0')}else if(big)R_(ix+iw-1,iy+ih-1,1,1,'#ffffffb0');
  if(c.cir)R_(ix,iy+ih-1,iw,1,'#c8f0ff');
  R_(x0-1,y0-1,ew+2,1,lash);if(fem||ch){if(c.cir)R_(x0,y0,ew,1,lash);R_(out,y0-2,1,2,lash);if(fem&&!ch)R_(out+(m?1:-1),y0-3,1,1,lash)}
  if(c.cir)R_(x0,y0-2,ew,1,'#c8b0e8');
  if(smi){R_(x0,y0+eh-1,ew,1,sk);R_(x0+1,y0+eh,ew-2,1,skD)}else R_(x0+1,y0+eh,ew-2,1,skD);
  if(sad){R_(m?x0+ew-2:x0,y0,2,2,lash);R_(x0+1,y0+eh,1,1,'#c0e4ff90')}
  if(ang)R_(inn-(m?-0:1),y0,2,1,lash),R_(m?x0:x0+ew-2,y0+1,2,1,skDD);
  if(e=='serious')R_(x0,y0,ew,1,lash)});
 // брови
 const off=({n:[1,0,1],serious:[0,0,0],angry:[0,1,2],sad:[2,1,0],surprised:[-2,-3,-2],smile:[1,0,1]})[e]||[1,0,1],bt=fem||ch?1:(c.br||1),bc=c.bc||S(hr,.78),by=sur?19:c.cir?21:fem?22:23;
 [[17,0],[31,1]].forEach(([a,m])=>{const o=m?off.slice().reverse():off;R_(a,by+o[0],3,bt,bc);R_(a+3,by+o[1],3,bt,bc);R_(a+6,by+o[2],3,bt,bc)});
 if(c.scar){R_(18,22,1,8,'#c88078');R_(17,25,3,1,'#b06a62');R_(18,22,1,1,'#ffffff40')}
 // нос
 R_(28,33,1,3,skL);R_(29,34,1,2,skD);R_(27,36,3,1,skDD);if(c.rn){R_(25,34,7,3,'#d27a6a');R_(26,34,2,1,'#f0a898')}
 // рот
 const lp=c.lip,lD=S(lp,.66),lL=S(lp,1.3),my=39;
 if(e=='surprised'){R_(26,my,4,4,lD);R_(27,my+1,2,2,'#3a1018');R_(26,my-1,4,1,lp);R_(27,my+4,2,1,lL)}
 else if(tk){R_(25,my,6,1,lD);R_(26,my+1,4,2,'#5a1a22');R_(27,my+2,2,1,'#c0606a');R_(26,my+3,4,1,lp)}
 else if(e=='smile'){R_(24,my-1,1,1,lD);R_(31,my-1,1,1,lD);R_(25,my,6,1,lD);R_(26,my+1,4,1,lp);R_(27,my+1,2,1,lL);if(c.cir)R_(26,my,4,1,'#f4a0b8')}
 else if(e=='sad'){R_(25,my+1,6,1,lD);R_(24,my+2,1,1,lD);R_(31,my+2,1,1,lD);R_(26,my+2,4,1,lp)}
 else if(e=='angry'){R_(24,my+1,8,1,lD);R_(25,my,6,1,lp);R_(24,my+2,1,1,lD);R_(31,my+2,1,1,lD)}
 else{R_(25,my,6,1,lD);R_(26,my+1,4,1,lp);R_(27,my+1,2,1,lL)}
 if(c.bd=='mus'){R_(22,36,6,2,hD);R_(29,36,6,2,hD);R_(22,36,13,1,hr);R_(23,36,3,1,hL)}
 if(c.soot){R_(33,31,4,2,'#00000030')}
 // причёски спереди
 const T=c.hs,cap=(cx,cy,rx,ry,col)=>EL(cx,cy,rx,ry,col);
 if(T=='messy'||T=='short'||T=='headband'){cap(28,17,14,9,hD);cap(28,17,13,8,hr);R_(15,17,4,11,hr);R_(37,17,4,11,hr);R_(15,17,1,11,hD);
  [[16,19,6,4],[21,20,3,3],[33,19,4,3],[36,19,4,5],[27,18,6,2]].forEach(q=>R_(...q,hr));R_(20,11,8,1,hL);R_(31,12,6,1,hL);R_(17,15,1,5,hL);R_(24,13,1,4,hL);R_(33,14,1,4,hL);
  if(T!='short'){R_(20,7,3,3,hr);R_(26,6,4,4,hr);R_(34,8,3,3,hr);R_(27,6,2,1,hL);R_(21,7,1,1,hL)}
  if(T=='headband'){R_(14,16,28,3,'#6a2e26');R_(14,16,28,1,'#c8705a');R_(36,17,5,4,'#8a3a30')}}
 if(T=='long'){cap(28,17,15,10,hD);cap(28,17,14,9,hr);
  R_(15,12,26,2,hr);for(let y=14;y<=23;y++){R_(15,y,Math.max(3,Math.round(14-(y-14)*1.15)),1,hr);R_(Math.round(32+(y-14)*1.0),y,41-Math.round(32+(y-14)*1.0),1,hr)}
  R_(15,24,3,14,hr);R_(38,24,3,12,hr);R_(14,18,3,22,hr);R_(13,34,4,26,hr);R_(40,34,4,26,hr);R_(24,14,4,2,hr);R_(30,14,3,3,hr);
  R_(29,10,2,4,hD);R_(18,12,7,1,hL);R_(31,12,6,1,hL);R_(16,16,1,8,hL);R_(21,14,1,5,hL);R_(14,34,1,22,hL);R_(42,34,1,22,hL);R_(38,18,1,10,hL);
  for(let i=0;i<5;i++)R_(36+(i%2),28+i*6,1,4,S(hr,.8));
  if(c.old){R_(16,20,3,1,'#ffffff')}
  if(c.cir){R_(15,14,26,1,'#d8e0ff');R_(19,13,18,1,'#fff');R_(26,9,4,6,'#aab4e8');R_(27,10,2,5,'#e8ecff');R_(27,11,2,3,'#7ad8ff');R_(27,11,1,1,'#fff');R_(24,12,1,1,'#fff');R_(31,12,1,1,'#fff');R_(21,13,1,1,'#bfe6ff');R_(34,13,1,1,'#bfe6ff')}}
 if(T=='kerch'){cap(28,17,15,9,S(c.kc,.7));cap(28,17,14,8,c.kc);R_(15,16,26,3,S(c.kc,.7));R_(14,17,3,13,c.kc);R_(39,17,3,13,c.kc);R_(16,19,4,5,hr);R_(36,19,4,5,hr);R_(17,19,1,4,hL);R_(20,11,10,1,S(c.kc,1.3));R_(37,12,6,4,S(c.kc,.7));R_(38,13,5,2,c.kc);R_(40,16,3,5,c.kc)}
 if(T=='braids'){cap(28,17,14,9,hD);cap(28,17,13,8,hr);R_(27,10,2,10,hD);R_(16,15,4,9,hr);R_(36,15,4,9,hr);R_(21,12,6,1,hL);R_(31,13,5,1,hL);R_(17,16,1,5,hL);
  for(let i=0;i<9;i++){const q=i%2;R_(12+q,28+i*3,4,3,hD);R_(13+q,28+i*3,3,2,hr);R_(13+q,28+i*3,1,1,hL);R_(40-q,28+i*3,4,3,hD);R_(40-q,28+i*3,3,2,hr);R_(41-q,28+i*3,1,1,hL)}R_(11,55,6,2,'#d04a5a');R_(39,55,6,2,'#d04a5a');R_(13,56,2,1,'#ff9aa8')}
 if(T=='helm'){cap(28,16,15,10,'#3a4148');cap(28,16,14,9,'#7a8590');R_(14,17,28,3,'#5a636c');R_(18,9,10,2,'#d8e0e8');R_(20,12,5,1,'#fff');R_(14,19,28,2,'#3a4148');R_(27,20,3,14,'#4a525a');R_(28,20,1,13,'#c0c8d0');R_(14,21,3,9,'#4a525a');R_(39,21,3,9,'#3a4148');R_(15,21,1,8,'#aab2ba');R_(24,7,8,2,'#c0c8d0');R_(28,5,1,3,'#b8402e');R_(27,6,3,1,'#b8402e');R_(20,18,1,1,'#fff');R_(36,18,1,1,'#fff')}
 if(T=='cap'){cap(28,15,15,8,S('#7a4a30',.6));cap(28,15,14,7,'#7a4a30');R_(14,17,28,4,S('#7a4a30',.6));R_(14,17,28,3,'#6a3e28');R_(14,17,28,1,'#a8704a');R_(20,9,8,1,'#b98458');R_(36,10,4,6,'#00000030');R_(15,20,3,8,hr);R_(38,20,3,8,hr);R_(24,6,8,3,'#6a3e28');R_(26,5,4,1,'#a8704a')}
 if(T=='hood'){const hc=c.hc||c.cl;R_(12,9,32,5,S(hc,.6));R_(13,10,30,4,hc);R_(14,13,28,3,hc);R_(15,16,26,3,S(hc,.62));R_(12,14,4,26,hc);R_(40,14,4,26,hc);R_(13,15,1,24,S(hc,1.25));R_(41,15,3,24,S(hc,.7));R_(20,10,10,1,S(hc,1.3));R_(17,19,22,1,'#0000003a')}
 if(T=='tons'){R_(15,21,3,10,hr);R_(38,21,3,10,hr);R_(16,22,1,8,hL);R_(21,12,14,3,skL);R_(24,12,6,1,'#fff6');R_(18,14,20,2,'#0000000e')}
 if(c.band){R_(14,11,28,6,S('#e8e0cc',.6));R_(15,12,26,4,'#efe8d6');R_(15,12,26,1,'#fff');R_(33,12,5,3,'#b83a3a');R_(34,13,2,1,'#d86a6a');R_(15,15,26,1,'#00000018')}
 // виньетка
 if(!nb){R_(0,0,56,1,'#00000070');R_(0,63,56,1,'#00000070');R_(0,0,1,64,'#00000050');R_(55,0,1,64,'#00000050')}}

function pAst(x,e,tk,nb){const R_=(a,b,w,h,col)=>R(x,a,b,w,h,col),S=pSh,
 EL=(cx,cy,rx,ry,col)=>{for(let yy=Math.floor(cy-ry);yy<=Math.ceil(cy+ry);yy++)for(let xx=Math.floor(cx-rx);xx<=Math.ceil(cx+rx);xx++)if(((xx+.5-cx)/rx)**2+((yy+.5-cy)/ry)**2<=1)R_(xx,yy,1,1,col)},
 sk='#ecd9d6',skL='#f8ece8',skD='#c3a4b0',ol='#4a3a56',gold='#c8a040',dk='#15111e',
 hc=y=>{const t=Math.min(1,Math.max(0,(y-6)/58));return S('#b4b9ca',1-t*.7)},
 sad=e=='sad',ang=e=='angry',sur=e=='surprised',smi=e=='smile';
 if(!nb){R_(0,0,56,64,'#14121e');for(let i=6;i>0;i--){x.globalAlpha=.07;x.fillStyle='#8a90d0';x.beginPath();x.ellipse(28,26,8+i*5,10+i*5,0,0,7);x.fill()}x.globalAlpha=1}
 // волосы сзади
 for(let y=8;y<64;y++){const w=y<26?Math.round(17*Math.sqrt(Math.max(0,1-((26-y)/18)**2))):Math.min(27,Math.round(17+(y-26)*.3));if(w<=0)continue;R_(28-w,y,2*w,1,hc(y));
  for(let xx=28-w;xx<28+w;xx++){const k=(xx*3+y)%9;if(k==0)R_(xx,y,1,1,S(hc(y),1.22));else if((xx+y*2)%13==0)R_(xx,y,1,1,S(hc(y),.78))}R_(28-w,y,1,1,S(hc(y),.6));R_(27+w,y,1,1,S(hc(y),.6))}
 // вуаль
 for(let y=10;y<64;y++){const w=Math.min(25,Math.round(14+(y-10)*.3));x.globalAlpha=.5;R_(28-w,y,2*w,1,'#10101e');x.globalAlpha=1;R_(28-w,y,1,1,'#ffffff26');R_(27+w,y,1,1,'#ffffff26')}
 // плечи и грудь
 EL(28,47,10.9,5.4,ol);EL(16,50,3.9,2.9,ol);EL(40,50,3.9,2.9,ol);EL(28,47,10,4.5,sk);EL(16,50,3,2,sk);EL(40,50,3,2,sk);R_(19,50,18,1,skD);R_(20,47,6,1,skD);R_(30,47,6,1,skD);R_(24,45,8,1,skD);
 for(let y=51;y<64;y++){const w=Math.min(24,Math.round(13+(y-51)*1.2));R_(28-w,y,2*w,1,'#16121f');R_(28-w,y,2,1,'#ffffff14')}
 R_(17,52,22,12,'#2a2452');R_(17,52,2,12,'#3a3270');R_(37,52,2,12,'#1c1840');
 for(let i=0;i<17;i++){const yy=57-Math.round(i*.62);R_(5+i,yy,5,4,'#16121f');R_(46-i,yy,5,4,'#16121f');R_(5+i,yy,5,1,'#ffffff12');R_(46-i,yy,5,1,'#ffffff12')}
 [22,34].forEach(cx=>{EL(cx,52,6.7,5.6,ol);EL(cx,52,5.8,4.8,sk);R_(cx-3,50,3,1,skL);R_(cx+2,54,3,2,skD);
  for(let a=-5;a<=5;a++){const yy=Math.round(52+4.8*Math.sqrt(Math.max(0,1-(a/5.8)**2)));EL(cx+a,yy,1.7,1.7,'#3c3478');R_(cx+a,yy+1,1,1,'#2a2452')}});
 R_(27,50,2,6,skD);R_(28,50,1,5,'#00000014');for(let i=0;i<10;i++)R_(17+i*2.4|0,57+(i%2),2,1,'#4a4090');
 for(let yy=52;yy<64;yy++)for(let xx=17;xx<39;xx++)if((xx*7+yy*3)%13==0)R_(xx,yy,1,1,'#9a90e0');
 for(let i=0;i<4;i++)R_(24+i*3,59,1,5,'#1c1840');
 // шея
 R_(24,37,8,10,sk);R_(24,37,8,4,skD);R_(30,41,2,6,skD);
 // голова
 const hw=y=>{if(y<12||y>45)return 0;if(y<=27){const u=(27-y)/15.5;return Math.round(10.8*Math.sqrt(Math.max(0,1-u*u)))}const u=(y-27)/17.2;return Math.max(2,Math.round(10.8*Math.sqrt(Math.max(0,1-Math.pow(u,2.3)))))};
 for(let y=11;y<=45;y++){const w=hw(y);if(w>0)R_(28-w-1,y,2*w+2,1,ol)}
 for(let y=12;y<=44;y++){const w=hw(y);if(w<=0)continue;R_(28-w,y,2*w,1,sk);R_(28-w,y,2,1,skL);R_(28+w-3,y,3,1,skD)}
 R_(16,34,5,3,'#e898a830');R_(35,34,5,3,'#e898a830');
 // глаза
 const ew=8,y0=29,lash='#14101e',amb='#e4b444';
 [[22,0],[34,1]].forEach(([cx,m])=>{const x0=cx-4,out=m?x0+ew:x0-1;
  if(!sur){ // Астера: глаза закрыты везде, кроме удивления
   if(smi){R_(x0,y0+2,1,1,lash);R_(x0+1,y0+1,ew-2,1,lash);R_(x0+ew-1,y0+2,1,1,lash)}else{R_(x0,y0+1,ew,1,lash);R_(m?x0+ew-1:x0,y0+2,1,1,lash)}
   R_(x0+1,y0,ew-2,1,'#d8b86070');R_(out,y0,1,2,lash);R_(out+(m?1:-1),y0-1,1,1,lash);R_(x0+2,y0+2,ew-4,1,'#d8b86030')}
  else{const eh=sur?6:sad?3:4,yy=sur?27:sad?29:29;R_(x0+1,yy,ew-2,1,'#f2eee8');R_(x0,yy+1,ew,eh-1,'#f6f2ee');R_(x0+2,yy+(sad?0:1),4,eh-(sad?0:1),amb);R_(x0+2,yy+(sad?0:1),4,1,S(amb,.55));R_(x0+3,yy+(sad?1:2),2,Math.max(1,eh-3),'#2a1a10');R_(x0+2,yy+(sad?0:1),1,1,'#fff');R_(x0+5,yy+eh-1,1,1,'#fff');
   R_(x0-1,yy-1,ew+2,1,lash);R_(x0,yy,ew,1,lash);R_(out,yy-2,1,2,lash);if(ang)R_(m?x0:x0+ew-2,yy,2,2,lash);if(sad)R_(m?x0+ew-2:x0,yy,2,2,lash)}
  R_(x0+1,y0+4,ew-2,1,'#00000012')});
 // брови
 const off=({n:[1,0,1],serious:[0,0,0],angry:[0,1,2],sad:[2,1,0],surprised:[-2,-3,-2],smile:[1,0,1]})[e]||[1,0,1],by=sur?20:22;
 [[17,0],[31,1]].forEach(([a,m])=>{const o=m?off.slice().reverse():off;R_(a,by+o[0],3,1,'#4e5068');R_(a+3,by+o[1],3,1,'#4e5068');R_(a+6,by+o[2],3,1,'#4e5068')});
 // нос и рот
 R_(28,34,1,3,skL);R_(29,36,1,1,skD);R_(27,37,3,1,'#c8bcc8');
 const lp='#c4647c',lD='#8a3a52',lL='#e890a8',my=40;
 if(sur){R_(26,my,4,3,lD);R_(27,my+1,2,1,'#3a1018');R_(26,my-1,4,1,lp)}
 else if(tk){R_(26,my,4,1,lD);R_(26,my+1,4,2,'#5a1a22');R_(27,my+3,2,1,lL)}
 else if(smi){R_(25,my-1,1,1,lD);R_(31,my-1,1,1,lD);R_(26,my,5,1,lD);R_(27,my+1,3,1,lp);R_(28,my+1,1,1,lL)}
 else if(sad){R_(26,my+1,4,1,lD);R_(25,my+2,1,1,lD);R_(30,my+2,1,1,lD);R_(27,my+2,2,1,lp)}
 else if(ang){R_(25,my+1,6,1,lD);R_(26,my,4,1,lp)}
 else{R_(26,my,4,1,lD);R_(26,my+1,4,1,lp);R_(27,my+1,2,1,lL)}
 // чёлка и пряди
 for(let y=12;y<=24;y++){const d=Math.round((y-12)*.62);R_(15,y,28-d-15+(y<14?13:0),1,hc(y));R_(28+d-(y<14?0:0),y,42-(28+d)+(y<14?0:0),1,hc(y))}
 R_(15,12,26,2,hc(12));for(let y=24;y<=42;y++){const w=y<34?4:y<38?3:2;R_(15,y,w,1,hc(y));R_(41-w,y,w,1,hc(y))}
 for(let y=12;y<=40;y+=2){R_(16+(y%4),y,1,2,S(hc(y),1.3));R_(38-(y%4),y,1,2,S(hc(y),1.25))}
 R_(20,13,6,1,'#e4e7f2');R_(31,14,5,1,'#d8dcea');for(let y=13;y<=24;y++){const d=Math.round((y-12)*.62);R_(28-d-1,y,1,1,'#3a3a4e');R_(28+d,y,1,1,'#3a3a4e')}for(let y=25;y<=42;y++){const w=y<34?4:y<38?3:2;R_(15+w,y,1,1,'#3a3a4e');R_(40-w,y,1,1,'#3a3a4e')}
 // шипастый венец
 for(let i=0;i<9;i++){const xx=16+i*3,off2=Math.round(((xx-28)**2)/70),yy=10+off2;R_(xx,yy+1,2,2,dk);R_(xx,yy-(i%2?3:1),1,3,dk);if(i%2==0)R_(xx+1,yy,1,1,gold)}
 R_(15,12,26,1,dk);for(let i=0;i<5;i++)R_(18+i*5,12,1,1,gold);R_(27,5,2,6,dk);R_(27,9,2,1,gold);R_(27,7,1,1,'#7a6a90');
 // руки в замке
  
 // шипы-подвески
 [[6,52],[50,55]].forEach(([a,b])=>{R_(a,b-3,1,7,dk);R_(a-3,b,7,1,dk);R_(a-1,b-1,3,3,dk);R_(a,b,1,1,'#c0603a')});
 if(!nb){R_(0,0,56,1,'#00000070');R_(0,63,56,1,'#00000070')}}

// ===== PIXEL-ART ПОРТРЕТЫ (сетка 80x92, как на референсе: тёмный контур, 3 тона, большие глаза) =====
const PXC={},PXK=[];
const PXD=1;
function pxP(nm,e,t){const key=nm+'|'+e+'|'+(t?1:0);if(PXC[key])return PXC[key];
 const hv=document.createElement('canvas');hv.width=80;hv.height=100;const hc=hv.getContext('2d');
 pxDraw(hc,PCH[nm]||(PCH[nm]=pdef(nm)),e,t);let src=hv,W_=80,H_=100;
 if(PXD==2){const hd=hc.getImageData(0,0,80,100).data;W_=40;H_=50;src=document.createElement('canvas');src.width=W_;src.height=H_;const c2=src.getContext('2d'),id=c2.createImageData(W_,H_),d=id.data;
  for(let by=0;by<H_;by++)for(let bx=0;bx<W_;bx++){const q=[];for(let j=0;j<4;j++){const i=((by*2+(j>>1))*80+bx*2+(j&1))*4;if(hd[i+3]>128)q.push([hd[i],hd[i+1],hd[i+2]])}
   if(q.length<2)continue;const L=v=>v[0]*.3+v[1]*.59+v[2]*.11;let m=q[0];q.forEach(v=>{if(L(v)<L(m))m=v});
   if(q.filter(v=>L(v)<60).length<2||L(m)>75){let bn=0;q.forEach(v=>{const n=q.filter(w=>w[0]==v[0]&&w[1]==v[1]&&w[2]==v[2]).length;if(n>=bn){bn=n;m=v}})}
   const o=(by*W_+bx)*4;d[o]=m[0];d[o+1]=m[1];d[o+2]=m[2];d[o+3]=255}c2.putImageData(id,0,0)}
 const cv=document.createElement('canvas');cv.width=W_;cv.height=H_;const c=cv.getContext('2d');c.drawImage(src,0,0);
 const id=c.getImageData(0,0,W_,H_),d=id.data,o=new Uint8ClampedArray(d);
 for(let y=0;y<H_;y++)for(let x=0;x<W_;x++){const i=(y*W_+x)*4;if(d[i+3])continue;let n=-1;
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const X=x+a,Y=y+b;if(n<0&&X>=0&&Y>=0&&X<W_&&Y<H_&&d[(Y*W_+X)*4+3])n=(Y*W_+X)*4});
  if(n>=0){o[i]=d[n]*.3|0;o[i+1]=d[n+1]*.27|0;o[i+2]=d[n+2]*.42+22|0;o[i+3]=255}}
 id.data.set(o);c.putImageData(id,0,0);PXC[key]=cv;PXK.push(key);if(PXK.length>16)delete PXC[PXK.shift()];return cv}
function pxDraw(c,k,e,tk){
 const S=pSh,mx=(a,b,t)=>{a=a.slice(1,7);b=b.slice(1,7);return'#'+[0,2,4].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('')},
 sd=(h,f)=>mx(S(h,f),'#2a1e5a',.14),
 Rc=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)},P=(x,y,col)=>Rc(x,y,1,1,col),
 Sy=(x,y,w,h,col)=>{Rc(40+x,y,w,h,col);Rc(40-x-w,y,w,h,col)},
 EL=(cx,cy,rx,ry,col)=>{for(let y=Math.ceil(cy-ry);y<=cy+ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-((y-cy)/ry)**2)));Rc(cx-w,y,w*2,1,col)}},
 ast=!!k.ast,fem=!!(k.fem||ast),ch=!!k.child,sk=k.sk,skL=mx(S(sk,1.1),'#fff0d8',.14),skD=sd(sk,.84),skDD=sd(sk,.62),
 hr=k.hr,hL=k.hl,hM=sd(hr,.8),hD=sd(hr,.55),cl=k.cl,clD=sd(cl,.66),clL=S(cl,1.25),tr=k.tr,hs=k.hs,
 STL=mx('#d8e0e8',tr,.35),SW=y=>Math.min(40,Math.round(9+(y-67)*5.5)),
 FW=y=>{const u=(y+.5-43)/(ch?19.5:21.5);if(Math.abs(u)>=1)return 0;let w=(ast?14:fem?15:16)*Math.sqrt(1-u*u);if(u>0)w*=1-(ast?.4:.28)*u*u;return Math.round(w)},
 TY=d=>Math.round(28-18.5*Math.sqrt(Math.max(0,1-(d/21)**2))),
 BODY=k.arm||ast,shY=ast?(d=>d<=6?66:d<=23?Math.round(66+(d-6)*.45):Math.round(73.7+((d-23)/17)**1.6*15)):(d=>d<=6?66:d<=30?Math.round(66+(d-6)*.17):Math.round(70+((d-30)/9.5)**2*5)),
 hcol=(x,y)=>{const dx=x-40,q=dx+(y-30)*.45;let v=q>17?hD:q>9?hM:hr;if(q<-4&&q>-12&&y<42&&y>TY(Math.abs(x-39.5))+1)v=hL;return v};
 let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 // === волосы сзади ===
 if(hs=='long'||hs=='braids')for(let y=16;y<(hs=='braids'?60:100);y++){const w=Math.round(y<24?12+(y-16)*1.1:y<30?20+(y-24)*.3:hs=='long'?22:19);for(let x=40-w;x<40+w;x++)P(x,y,hcol(x,y));if(hs=='long'&&y>40)for(let x=40-w;x<40+w;x++)if((x*5)%7==0&&y%11<7)P(x,y,x>40?hD:hM)}
 
 if(ast&&hs=='long')for(let y=64;y<100;y++){Rc(18,y,44,1,'#0a0a1a'+Math.min(150,(y-64)*4).toString(16).padStart(2,'0'))}
  // === торс ===
 if(BODY){for(let x=0;x<80;x++){const d=Math.abs(x+.5-40),t=shY(d);if(ast&&d>=24)continue;for(let y=t;y<100;y++){let v=ast?(x>52?skD:y==t?skL:sk):x>52?clD:x<28?S(cl,1.1):cl;if(!ast&&y==t)v=S(cl,1.4);if(!ast&&y==t+1&&x<52)v=S(cl,1.18);P(x,y,v)}}}
else{for(let y=66;y<100;y++){const w=SW(y);for(let x=40-w;x<40+w;x++){let v=ast?(x>52?skD:sk):x>52?clD:x<28?clL:cl;
  if(k.mail){v=(y>>1)%2?mx(tr,'#1e2838',.15):mx(tr,'#1e2838',.32);if(x>52)v=mx(v,'#000',.25);if(x<26)v=S(v,1.15)}P(x,y,v)}
  const w2=SW(y);P(40-w2,y,S(ast?sk:k.mail?tr:cl,1.35))}}
 if(ast){const bB='#12122a',bM='#22244a',bH='#3c4274',bR='#7a84c0',bD='#08081a',gold='#d8aa40',gem='#a8e8ff';
 // ключицы, ямка, грудина
 Sy(4,71,10,1,skD);Sy(6,72,6,1,skL);Rc(38,71,4,1,skD);Rc(39,72,2,1,skD);
 for(let y=73;y<83;y++){Rc(39,y,2,1,sd(sk,.92))}
 // мягкая тень шеи на груди
 Rc(33,70,14,2,sd(sk,.9));
 // корсет (основа), верхний край уходит вверх к бокам
 for(let y=82;y<100;y++){const w=y<92?22:Math.round(22-(y-92)*.55);for(let x=40-w;x<40+w;x++){const d=Math.abs(x+.5-40);if(y<Math.round(85-Math.max(0,d-17)*.4))continue;P(x,y,x>52?bD:(y>93&&d>13?bD:bB))}}
 // чашки (грудь)
 [[32,-1],[48,1]].forEach(([cx,o])=>{
   EL(cx,86,11,10,'#2e3470');
   EL(cx+o*2.5,82,8,4,'#5a64a8');
   EL(cx+o*3,81,4,2,'#a4b0ea');
   EL(cx-o*1.5,93,9,3,'#0c0c24');
  // кромка выреза
  for(let i=-10;i<=10;i++){const xx=Math.round(cx+i),yy=Math.round(86-10*Math.sqrt(Math.max(0,1-(i/11)**2)));if(i*o>-5)P(xx,yy,bR);else P(xx,yy,bH);P(xx,yy-1,sd(sk,.9))}
  // нижний изгиб — граница под грудью
  for(let i=-9;i<=9;i++){const xx=Math.round(cx+i),yy=Math.round(86+10*Math.sqrt(Math.max(0,1-(i/11)**2)));P(xx,yy,bD)}
  P(Math.round(cx+o*4),89,bR);P(Math.round(cx+o*4),90,bH);Rc(Math.round(cx-o*3),82,1,1,'#fff')
 });
  // рюши по вырезу (открытые плечи)
  const topAt=x=>{const d=Math.abs(x+.5-40);let y=85-Math.max(0,d-17)*.4;[32,48].forEach(cx=>{const i=x-cx;if(Math.abs(i)<11)y=Math.min(y,86-10*Math.sqrt(1-(i/11)**2))});return y};
  for(let x=18;x<=62;x++){const d=Math.abs(x+.5-40);if(d<2)continue;const yy=Math.round(topAt(x)-1+Math.sin(x*1.2)*1.1);P(x,yy-1,x%4<2?bR:bH);P(x,yy,bH);P(x,yy+1,bM);P(x,yy+2,bD);if(x%5==0){P(x,yy-2,bR);P(x,yy-1,'#cfe4ff')}}
  // цепь на поясе
  for(let x=19;x<=61;x++){const yy=96+Math.round(((x-40)/21)**2*3);if(x%2==0)P(x,yy,gold);else P(x,yy+1,'#a8801c')}
  Rc(39,96,3,3,gold);P(40,97,'#08081a');P(39,96,'#f6dc80');
 // ложбинка между чашками
 for(let y=79;y<=87;y++){const w=Math.round((88-y)*.55);Rc(40-w,y,w*2,1,sk);P(40-w,y,skD);P(39+w,y,skD)}
 Rc(40,87,1,7,bD);P(39,85,'#14143a');P(41,85,'#14143a');
 // шнуровка и застёжка
 Rc(40,94,1,6,bD);
  // мерцание ткани
  [[26,95],[54,94],[24,90],[57,91],[33,96],[47,97],[22,86],[58,87],[28,92],[52,90]].forEach(([a,b])=>{P(a,b,'#cfe4ff');P(a-1,b,'#5a74b8');P(a+1,b,'#5a74b8');P(a,b-1,'#5a74b8');P(a,b+1,'#5a74b8')});
 // кулон на цепочке
 for(let i=0;i<6;i++){P(34+i*1|0,69+i,gold);P(46-i*1|0,69+i,gold)}
 Rc(39,74,3,1,gold);Rc(39,75,3,3,gem);P(39,75,'#fff');P(41,77,'#5ab0d8');Rc(40,78,1,1,gem);
 }
 if(k.arm){
 // маленький воротник-стойка у шеи
 for(let i=0;i<7;i++){const y=60+i,o=Math.round(8+i*.7);Rc(40-o,y,o-6,1,i<1?S(cl,1.35):S(cl,1.1));Rc(46,y,o-6,1,i<1?S(cl,1.05):clD)}
 // левый наплечник: три слоя пластин, закрывает плечо и верх руки
 EL(11,72,12,5,'#7b848f');EL(10,71,9,3,'#a8b1bc');Rc(3,68,12,1,'#e4ecf2');Rc(2,70,3,1,'#cfd8e0');
 Rc(0,77,24,1,'#2a3038');EL(12,77,13,3,'#59626c');Rc(1,75,22,1,'#8d96a1');
 Rc(0,81,24,1,'#2a3038');EL(12,82,12,3,'#454d57');Rc(2,80,20,1,'#6f7883');
 [[5,72],[16,72],[7,77],[18,77],[9,82],[16,82]].forEach(([a,b])=>{P(a,b,'#2a3038');P(a-1,b-1,'#c8d0d8')});
 // правое плечо — кожаный оплечник в два слоя
 EL(68,72,11,4,'#5a4630');EL(68,71,9,2,'#7a6040');Rc(59,69,16,1,'#a08458');
 Rc(57,76,23,1,'#2a1c10');EL(68,77,12,3,'#3f301f');Rc(58,75,21,1,'#6a5236');
 [[62,73],[68,73],[74,73],[64,78],[72,78]].forEach(([a,b])=>P(a,b,'#2a1c10'));
 // ремни-упряжь
 Rc(36,68,2,32,'#2a1a10');Rc(43,68,2,32,'#2a1a10');Rc(36,68,1,32,'#9a7a4a');Rc(43,68,1,32,'#9a7a4a');
 for(let i=0;i<13;i++){Rc(23+i,73+(i*.3|0),1,2,'#2a1a10');P(23+i,73+(i*.3|0),'#7a5a34');Rc(45+i,77-(i*.3|0),1,2,'#2a1a10');P(45+i,77-(i*.3|0),'#7a5a34')}
 Rc(35,84,11,2,'#3a2418');Rc(35,84,11,1,'#6a4a2c');P(40,84,'#d8b060');P(39,85,'#d8b060');P(41,85,'#d8b060');
 // рукоять меча за правым плечом
 Rc(57,53,5,5,'#6a5236');Rc(58,52,3,1,'#8a6a46');Rc(58,58,3,10,'#2a1a10');for(let y=58;y<67;y+=2)Rc(58,y,3,1,'#7a5a34');Rc(53,66,13,3,'#9aa2ac');Rc(53,66,13,1,'#e4ecf2');Rc(53,68,13,1,'#4a525c');P(53,67,'#d8b060');P(65,67,'#d8b060');
 // фактура куртки
 for(let y=86;y<100;y++)for(let x=46;x<72;x++)if((x+y)%4==0&&y>88)P(x,y,sd(cl,.78));
 // шов рукава и складки на груди
 Sy(32,86,1,14,clD);Sy(12,90,5,1,clD);Sy(10,94,6,1,clD)}
 if(k.sym){Rc(39,76,2,14,tr);Rc(35,80,10,2,tr);Rc(39,76,1,14,S(tr,1.2));Rc(26,70,2,30,mx(cl,tr,.5));Rc(52,70,2,30,mx(cl,tr,.5))}
 if(hs=='cap'&&k.bd=='full'){Rc(30,70,3,30,'#5a3a1e');Rc(47,70,3,30,'#5a3a1e');P(31,76,'#e0b058');P(48,76,'#e0b058');P(31,84,'#e0b058');P(48,84,'#e0b058')}
 if(hs=='headband'){for(let y=72;y<100;y++){const w=SW(y);for(let x=40-w;x<40-24;x++)P(x,y,x<24?skL:sk);for(let x=64;x<40+w;x++)P(x,y,skD)}Rc(30,70,3,30,'#3a2c20');Rc(47,70,3,30,'#3a2c20')}
 if(k.band){Rc(26,68,28,3,tr);Rc(26,68,28,1,S(tr,1.25));Rc(26,71,28,1,sd(tr,.6));P(40,72,'#b83a3a')}
 if(fem&&!ast&&!k.old&&!ch&&hs=='kerch')for(let i=0;i<9;i++)P(30+i*2,77+(i%2),tr);
 if(ch&&hs=='braids'){for(let y=78;y<100;y+=3){P(38,y,tr);P(42,y,tr);P(39,y+1,tr);P(41,y+1,tr)}}
 if(hs=='hood'){Rc(38,76,1,7,tr);Rc(41,76,1,7,tr);P(38,83,'#fff');P(41,83,'#fff')}
 if(k.old&&fem&&hs=='long'){for(let y=70;y<100;y++){const w=SW(y);P(40-w+3,y,tr);P(40+w-4,y,tr)}Rc(39,80,2,2,k.gl);P(39,80,'#fff')}
 if(k.mail){Sy(13,70,10,4,STL);Sy(13,70,10,1,'#fff');Sy(16,72,1,1,'#3a4048');Sy(20,72,1,1,'#3a4048');Rc(34,77,12,1,mx(tr,'#1e2838',.5))}
 // === шея и вырез ===
 if(k.mail){Rc(33,60,14,10,mx(tr,'#1e2838',.25));for(let y=60;y<70;y+=2)for(let x=33+(y%4?0:1);x<47;x+=2)P(x,y,tr)}
 else{const nx=ast?35:34,nw=ast?10:12;Rc(nx,58,nw,12,sk);Rc(41,58,nx+nw-41,12,skD);Rc(nx,58,2,12,skL);if(!ast)for(let y=66;y<78;y++){const w=Math.max(0,Math.round(7-(y-66)*.6));if(w){Rc(40-w,y,w*2,1,sk);Rc(40,y,w,1,skD);Rc(40-w-2,y,2,1,tr);Rc(40+w,y,2,1,tr)}}if(!ast)Rc(39,78,2,1,tr)}
 if(ast){P(33,71,'#d8aa40');Rc(36,69,8,1,'#d8aa40');P(40,70,'#a8e8ff')}
 // === уши ===
 if(ast){Sy(14,45,7,2,sk);Sy(20,44,2,1,sk);Sy(21,43,1,1,sk);Sy(16,45,3,1,skD)}else{Sy(15,43,3,5,skD);Sy(16,44,1,3,skDD)}
 if(k.old&&fem&&hs=='long'){P(24,49,'#d8c070');P(55,49,'#d8c070')}
 // === лицо ===
 for(let y=21;y<=65;y++){const w=FW(y);if(!w)continue;for(let x=40-w;x<40+w;x++){const dx=x-40;let v=sk;if(dx>=w-4||(dx>8&&y>51))v=skD;else if(dx<-w+3&&y<54)v=skL;if(y>=64-(ch?2:0))v=skD;P(x,y,v)}}
 Rc(34,62,12,2,skDD);Sy(1,30,4,2,skL);Sy(3,31,3,1,skL);P(40,46,skL);Rc(37,49,1,3,skL);
 if(fem||ch||e=='smile')Sy(7,52,3,1,mx(sk,'#ff5a78',.42)),Sy(8,53,2,1,mx(sk,'#ff5a78',.22));
 Rc(40,50,1,2,skD);Rc(39,52,2,1,skDD);P(41,50,skL);
 if(ch){[[32,50],[34,51],[46,50],[48,51],[33,52]].forEach(p=>P(p[0],p[1],mx(sk,'#a0502a',.4)))}
 if(k.old){[36,37].forEach(y=>Sy(5,y,6,1,skD));Sy(5,54,1,3,skD);Sy(13,46,1,3,skD);Sy(12,50,1,2,skD)}
 if(k.soot){EL(51,51,3,1,'#00000040');EL(31,56,2,1,'#00000030');P(33,46,'#3a2c26');P(49,48,'#3a2c26')}
 if(k.rn){Rc(39,49,3,4,'#d4605a');P(39,49,'#f0a090');P(41,52,'#a8403a')}
 if(k.scar){[[31,40],[31,41],[30,42],[30,43],[30,44],[29,46],[29,47],[28,48],[28,49],[27,50]].forEach(p=>P(p[0],p[1],'#c07878'));[[29,43],[30,46],[29,49]].forEach(p=>Rc(p[0]-1,p[1],4,1,'#9a5258'))}
 // === борода и рот ===
 const bd=k.bd,bc=k.old||k.sym?'#d8d8e0':hr;
 if(bd=='stub')for(let y=53;y<64;y++){const w=FW(y)-2;for(let x=40-w;x<40+w;x++)if((x+y)%3==0&&!(y>55&&y<59&&x>36&&x<44))P(x,y,mx(sk,hD,.5))}
 if(bd=='full')for(let y=56;y<71;y++){const w=y<=64?FW(y)-1:Math.max(0,11-Math.round((y-64)*1.6));for(let x=40-w;x<40+w;x++){if(y<60&&Math.abs(x-40)<3)continue;P(x,y,x>46?mx(bc,'#2a1e5a',.3):(x*3+y)%7==0?S(bc,1.25):(x+y*2)%9==0?mx(bc,'#000',.25):bc)}}
 const my=ch?58:57,lip=k.lip||'#a8605a',lipD=sd(lip,.6),lipL=S(lip,1.3),dk='#3a1018';
 if(tk){Rc(37,my-1,6,1,lip);Rc(38,my,4,2,dk);Rc(38,my,4,1,'#f4f0ea');Rc(39,my+1,2,1,'#d06070');Rc(37,my+2,6,1,lipD)}
 else if(e=='smile'){Rc(37,my,6,1,dk);Rc(38,my,4,1,'#f4f0ea');Rc(38,my+1,4,1,lip);P(37,my,lip);P(42,my,lip);P(36,my-1,lipD);P(43,my-1,lipD)}
 else if(e=='sad'){Rc(38,my,4,1,lip);P(37,my+1,lipD);P(42,my+1,lipD);P(39,my,lipL)}
 else if(e=='angry'){Rc(37,my,6,1,lipD);P(36,my+1,lipD);P(43,my+1,lipD)}
 else if(e=='surprised'){Rc(38,my,4,3,dk);Rc(39,my+2,2,1,'#d06070');Rc(38,my-1,4,1,lip)}
 else{Rc(38,my,4,1,lipD);Rc(38,my+1,4,1,lip);P(39,my+1,lipL);P(36,my,skD);P(43,my,skD)}
 if(ast&&!tk&&(e=='n'||e=='serious')){Rc(37,my+1,6,1,lip);Rc(38,my+2,4,1,lipD);P(40,my+1,lipL);P(39,my-1,lip);P(41,my-1,lip)}
  if(bd=='mus'){for(let i=0;i<10;i++){const x=35+i,yy=54+(i<3||i>6?1:0);Rc(x,yy,1,2,i%2?hr:hD)}P(34,56,hD);P(45,56,hD);P(33,57,hD);P(46,57,hD);Rc(37,54,6,1,hL)}
 // === глаза ===
 const ey=ast?'#e8b440':k.ey,eyD=sd(ey,.45),eyL=S(ey,1.55),ly=ch?44:43,lash=ast?'#1a1626':fem?'#2a1824':'#1c1418';
 if(e=='smile'||(ast&&e!='surprised')){const up=e=='smile';
  if(ast)Sy(5,ly+1,7,2,'#d8b05066');
  if(up){Sy(5,ly+4,1,1,lash);Sy(6,ly+3,5,1,lash);Sy(11,ly+4,1,1,lash);Sy(12,ly+4,2,1,lash)}else{Sy(5,ly+3,1,1,lash);Sy(6,ly+4,5,1,lash);Sy(11,ly+3,1,1,lash);Sy(12,ly+2,2,1,lash);Sy(13,ly+1,1,1,lash);if(ast){Sy(14,ly,1,1,lash);Sy(6,ly+5,3,1,'#1a162666')}}
  if(fem){for(let i=0;i<4;i++)Sy(7+i*1.5|0,ly+(up?4:5),1,1,mx(lash,skD,.4))}}
 else{const sur=e=='surprised',r0=sur?ly:(e=='serious'||e=='sad'||e=='angry')?ly+2:ly+1,r1=ly+(sur?6:5),H=r1-r0+1;
  Sy(5,r0,7,H,'#f2eef4');Sy(5,r0,7,1,'#c8c0d8');
  if(sur){Sy(7,r0+1,3,H-2,ey);Sy(8,r0+2,1,2,'#14101c');Sy(7,r0+1,1,1,'#fff');Sy(9,r1-1,1,1,eyL)}
  else{Sy(6,r0,5,H,ey);Sy(6,r0,5,2,eyD);Sy(6,r1,5,1,eyL);Sy(10,r0+2,1,H-3,S(ey,.75));Sy(7,r0+1,3,H-2,'#14101c');Sy(7,r0+1,1,1,'#fff');Sy(9,r1-1,1,1,'#ffffffe0')}
  Sy(5,r0-1,7,1,lash);Sy(12,r0,1,1,lash);Sy(12,r0-1,2,1,lash);
  if(fem||ch){Sy(6,r0-2,4,1,lash);Sy(13,r0-2,1,1,lash)}
  if(e=='angry')Sy(5,r0,3,1,lash);if(e=='sad')Sy(10,r0,3,1,lash);
  Sy(5,r1+1,7,1,mx(skD,lash,.35));if(fem)Sy(6,r0-3,5,1,skD)}
 // === брови ===
 const bo={smile:[39,38],sad:[40,37],angry:[37,41],serious:[40,40],surprised:[36,36]}[e]||[40,39],bt=!fem&&k.br==2?2:1,bcol=ast?'#7c7e98':fem?mx(hr,'#000',.2):k.old?hM:hD;
 if(hs!='helm')for(let i=0;i<8;i++)Sy(12-i,Math.round(bo[0]+ly-43+(bo[1]-bo[0])*i/7)-(fem?1:0),1,bt,bcol);
if(ast){
 // --- проработка лица Астеры ---
 const lsh='#d8a8b8',pk='#f0b4bc',pkL='#f8d4d8';
 // мягкие веки: лавандово-золотая тень со скруглёнными краями
 Sy(5,ly+1,1,1,sk);Sy(11,ly+1,1,1,sk);Sy(6,ly,5,1,'#d8b4c455');
 if(e=='n'||e=='serious'){Sy(6,ly+3,5,1,'#8a6a8a55');Sy(10,ly+5,2,1,'#1a162655');Sy(7,ly+5,1,1,'#1a162644');Sy(9,ly+5,1,1,'#1a162644')}
 // изящные дуги бровей: тоньше к краям, приподняты к виску
 // носик: светлая спинка, мягкая тень снизу
 Rc(40,ly+3,1,3,'#fffaf4');P(39,ly+7,'#e0b8b0');P(40,ly+7,sd(sk,.78));P(41,ly+7,skD);P(39,ly+6,'#f4d8d0');
 // румянец и блик на скулах
 Sy(8,ly+8,3,1,pk);Sy(9,ly+9,2,1,pkL);Sy(9,ly+6,2,1,'#fffaf6');
 // губы: небольшие, натуральные, мягкого розового тона
 if(!tk&&(e=='n'||e=='serious')){
  Rc(35,my-2,10,7,sk);
  const lu='#cc6a80',lm='#9a4458',ld='#e07a90',lh='#f6b4c2';
  Rc(38,my,4,1,lu);
  Rc(38,my+1,4,1,lm);P(37,my+1,'#b05a6c');P(42,my+1,'#b05a6c');
  Rc(38,my+2,4,1,ld);Rc(39,my+2,2,1,lh);
  Rc(39,my+3,2,1,'#d8a8a455')}
 // подбородок: аккуратная тень вместо «ошейника»
 for(let x=35;x<45;x++){P(x,62,x>=41?skD:sd(sk,.9));P(x,63,x>=41?skD:sd(sk,.95))}
}
 // === причёска ===
 const HP={messy:[[33,34,32,35,33,36,35,36,37,37,38,38,40,42,44,46,47],48],long:[[31,31,32,33,34,35,36,36,37,37,38,38,40,44,50,56,60],91],braids:[[34,33,34,34,35,35,36,36,37,37,38,38,40,44,48,52,56],56],headband:[[35,34,35,34,35,35,36,36,37,37,38,38,40,42,44,46,46],46]};
 let pf,sl,cf=hcol;const fl=(n,v)=>Array(n).fill(v);
 if(HP[hs])[pf,sl]=HP[hs];
 if(k.arm){pf=null}
 else if(hs=='kerch'){pf=[31,31,31,32,32,32,33,33,34,34,35,36,38,40,44,48,50];sl=54;cf=(x,y)=>x>52?sd(k.kc,.7):y<TY(Math.abs(x-39.5))+3?S(k.kc,1.25):(x+y)%6==0?S(k.kc,1.12):k.kc}
 else if(ast){const BR=[[4,-3],[5,-4],[6,-4],[7,-5],[8,-5],[9,-5],[10,-4],[11,-4],[12,-3],[13,-2]];
  BR.forEach(([o,dy],i)=>{Sy(o,ly+dy,1,1,i<1||i>8?'#a4a8be':'#6e7290')});
  Sy(6,ly-3,3,1,'#9094ac88')}
 if(hs=='cap'){pf=fl(13,32).concat(fl(4,33));sl=34;cf=(x,y)=>x>52?clD:y<TY(Math.abs(x-39.5))+3?clL:(x-30)*.5+y>38?S(cl,.9):cl}
 else if(hs=='hood'){const hc=k.hc||cl;pf=[30,30,30,31,31,32,32,33,34,35,36,38,40,43,48,54,60];sl=74;cf=(x,y)=>x>52?sd(hc,.62):x<30?S(hc,1.2):y>pf[Math.min(16,Math.abs(x-39.5)|0)]-4&&Math.abs(x-40)<17?sd(hc,.7):hc}
 else if(hs=='helm'){pf=fl(14,34).concat([52,56,58]);sl=58;cf=(x,y)=>x>52?mx(tr,'#1e2838',.5):x<32||y<TY(Math.abs(x-39.5))+3?S(tr,1.3):tr}
 else if(hs=='tons'){pf=fl(17,31);sl=46;cf=hcol}
 if(pf){for(let x=18;x<62;x++){const d=Math.abs(x+.5-40),di=Math.min(16,d|0),t=TY(d),b=d<17?pf[di]:sl;
   if(hs=='tons'&&d<10){for(let y=t;y<31;y++)P(x,y,y<t+2?'#fff0e0':y<t+4?skL:sk);continue}
   for(let y=t;y<b;y++)P(x,y,cf(x,y));
   if(d<15&&hs!='tons'){P(x,b,hs=='helm'||hs=='cap'||hs=='kerch'||hs=='hood'?skDD:hD);P(x,b+1,skD);if(d<9)P(x,b+2,skD)}
   if(hs=='messy'||hs=='long'||hs=='braids'||hs=='headband'){if((x*7)%5==0){const L2=4+((x*3)%6);for(let y=t+2;y<Math.min(b,t+2+L2);y++)P(x,y,x<40?hL:hM)}if((x*5)%11==0){for(let y=t+3;y<Math.min(b-1,t+3+5+(x%4));y++)P(x,y,hD)}}}
  if(hs=='messy'||hs=='headband'||hs=='long'||hs=='braids'){for(let i=0;i<16;i++){const sx=Math.round(40+(rnd()*2-1)*20),d=Math.abs(sx+.5-40),yy=TY(d)-1-(rnd()*3|0);if(yy>3&&!ast)P(sx,yy,hs=='long'?hL:hr)}
   for(let x=19;x<61;x++){const d=Math.abs(x+.5-40);if(d<15&&(x*3)%4==0){const t=TY(d);P(x,t+4+(x%3),hL)}}}}
 if(hs=='messy'&&!k.arm){[[38,8],[40,7],[42,8],[39,6],[41,9]].forEach(p=>Rc(p[0],p[1],1,3,hr));P(40,6,hL);Sy(17,38,2,8,hr)}
 if(k.arm){
 const lock=(x0,y0,ang,len,w0,bend,cc)=>{cc=cc||hr;const pts=[];let x=x0,y=y0;for(let i=0;i<=len;i++){const t=i/len,w=Math.max(1,Math.round(w0*(1-t*.85)));pts.push([x,y,w,t]);const a=ang+bend*t;x+=Math.cos(a);y+=Math.sin(a)}
  pts.forEach(([x,y,w])=>Rc(x-(w>>1)+1,y-(w>>1)+1,w,w,hD));
  pts.forEach(([x,y,w,t])=>Rc(x-(w>>1),y-(w>>1),w,w,t>.5?hM:cc));
  pts.forEach(([x,y,w,t])=>{if(w>=3&&t<.7)P(x-(w>>1),y-(w>>1),hL);if(w>=4&&t<.45)Rc(x-(w>>1)+1,y-(w>>1)+1,1,2,hL)})};
 // объёмная основа с рваным верхом и висками
 for(let x=17;x<63;x++){const d=Math.abs(x+.5-40),t=TY(d)-2-(((x*7)%5)<2?1:0),b=d<14?31+((x*5)%4):d<18?38+((x*3)%5):44+((x*7)%5);for(let y=t;y<b;y++)P(x,y,hcol(x,y));if(d<14){P(x,b,skD);if(x%2)P(x,b+1,sd(sk,.92))}}
 // пряди макушки: ветром в одну сторону, разной толщины
 [[24,23,-2.9,8,5,.5],[30,17,-2.3,9,6,.6],[36,14,-1.9,11,6,.5],[43,13,-1.25,13,7,-.2],[50,15,-.75,12,7,-.5],[56,20,-.25,10,6,-.5]].forEach(a=>lock(...a));
 // рваная чёлка: клочья разной длины и наклона
 [[24,27,1.85,15,6,-.4],[30,27,1.5,9,5,.3],[35,27,1.95,10,5,-.3],[40,26,1.4,16,5,.35],[46,26,1.2,9,5,.5],[51,27,1.65,12,5,-.2],[56,27,1.3,15,6,.5]].forEach(a=>lock(...a));
 // виски и затылок
 [[19,33,1.7,12,5,.3],[61,33,1.45,11,5,-.3],[20,40,2.0,9,4,.4],[60,40,1.2,9,4,-.4]].forEach(a=>lock(...a));
 // выбившиеся тонкие волоски
 [[17,22,-3.4,8,2,.8],[62,23,-.5,6,2,-.8],[47,12,-.8,7,2,-.6]].forEach(a=>lock(...a));
 P(40,3,hL);P(41,2,hL)}
 if(hs=='long'){Sy(19,52,2,28,hM);Sy(20,56,1,22,hL);Sy(17,44,1,36,hD);}
 if(ast){Sy(21,50,1,28,'#9096aa');Sy(20,56,1,22,'#c4c8d8');
  
  // тонкие руки вдоль тела
  for(let y=72;y<100;y++){const t=y-72,w=t==0?3:t==1?4:t<24?5:4,xo=t==0?1:t==1?0:0;
   const lx=14+(t<2?1:0)+(t>14?Math.floor((t-14)/6):0),rx=61-(t>14?Math.floor((t-14)/6):0)+(t<2?1:0);
   for(let i=0;i<w;i++){const L=lx+i,R=rx+i;P(L,y,i==0?skL:i>=w-1?skD:sk);P(R,y,i==0?sk:i>=w-1?skDD:skD)}
   if(t>=2){P(lx-1,y,'#0a0a1a');P(rx+w,y,'#0a0a1a')}}
  // золотая повязка на плече
  [[14,90],[61,90]].forEach(([a,b])=>{Rc(a,b,5,1,'#d8aa40');Rc(a,b+1,5,1,'#a8801c')});
  // шипастые подвески-звёздочки на цепочках (как на референсе)
  Sy(22,62,1,10,'#3a3548');[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>Sy(22+a,74+b,1,1,'#2a2634'));Sy(22,74,1,1,'#c8485a');Sy(22,76,1,1,'#5a5468');Sy(24,74,1,1,'#5a5468');Sy(21,72,1,1,'#5a5468')}
 if(hs=='cap'){Rc(20,31,40,3,sd(cl,.7));Rc(20,31,40,1,clL);Rc(21,33,38,1,'#c8905a');Rc(38,18,4,3,'#6a3a22');for(let y=32;y<46;y++)Sy(17,y,3,1,(y%3)?hr:hL)}
 if(hs=='helm'){Rc(39,34,2,13,S(tr,1.2));Rc(38,45,4,2,S(tr,.85));Rc(20,33,40,2,mx(tr,'#1e2838',.55));for(let i=-3;i<=3;i++)P(40+i*5,33,'#e8e0a0');Sy(4,12,2,1,'#fff');Sy(7,14,2,1,'#fff');
  Rc(38,4,4,7,'#b8402e');Rc(37,6,6,5,'#b8402e');Rc(39,4,1,7,'#e06a4e');Rc(41,6,1,5,'#7a2418')}
 if(hs=='hood'){for(let x=33;x<47;x++){const tp=pf[Math.min(16,Math.abs(x+.5-40)|0)];Rc(x,tp,1,3,hcol(x,tp));if(x%3==0)P(x,tp+3,hr)}Sy(13,20,2,1,'#ffffff80')}
 if(hs=='headband'){Rc(22,31,36,3,'#8a2e28');Rc(22,31,36,1,'#d8665a');Rc(22,33,36,1,'#5a1e1a');Rc(58,32,4,6,'#8a2e28');Rc(60,38,2,5,'#6a2420');P(24,32,'#d8c8b0')}
 if(hs=='kerch'){Rc(57,24,6,5,sd(k.kc,.8));Rc(60,28,5,10,k.kc);Rc(63,30,2,8,sd(k.kc,.7));Rc(58,30,3,9,S(k.kc,1.15));Sy(15,31,3,10,hr);Sy(16,33,1,6,hL)}
 if(hs=='tons'){Sy(17,36,3,12,hr);Sy(18,38,1,8,hL);Sy(14,30,2,8,hM)}
 if(hs=='braids'){Rc(39,18,2,16,hD);for(let y=46;y<80;y++){Sy(18,y,5,1,(y>>1)%2?hr:hD);Sy(19,y,1,1,hL);Sy(21,y,1,1,hD)}Sy(18,80,5,3,'#c04a4a');Sy(19,80,2,1,'#f08a8a');Sy(18,48,5,1,'#c04a4a')}
 if(k.band){Rc(21,28,38,5,'#efe8d6');Rc(21,28,38,1,'#fff');Rc(21,32,38,1,'#c8c0ae');EL(50,30,3,2,'#b83a3a');P(49,29,'#e06a6a')}
 if(ast){const bk='#14121c',bk2='#2c2838',bk3='#5a5468',gl='#b8963c',rd='#a83a4a';
  for(let y=TY(0)-1;y<66;y++)for(let x=17;x<63;x++){const d=Math.abs(x+.5-40),top=TY(d)-1;if(y<top)continue;if(d<(y<30?9:14.5))continue;{const f=Math.max(0,1-(y-top)/(68-top)),al=Math.round(((x*7+y)%9==0?0x78:0x52)*f).toString(16).padStart(2,'0');P(x,y,'#0c0c1a'+al)}if(y==top)P(x,y,'#2a2a3c')}
  for(let x=19;x<=61;x++){const d=Math.abs(x+.5-40),y=TY(d)+2,w=Math.round(Math.sin(x*.55));P(x,y+w,bk);P(x,y+w+1,bk2);P(x,y-w,bk);P(x,y-w+1,(x%3)?bk:bk3)}
  for(let i=-10;i<=10;i++){const sg=i<0?-1:1,x=40+Math.round(i*2),d=Math.abs(x+.5-40),y=TY(d)+2,L=(i%2==0)?3+(Math.abs(i)%2):1;
   for(let j=1;j<=L;j++)P(x+(j>=3?sg:0),y-j-1,j==L?bk3:bk);
   if(i%2){P(x,y+2,bk);P(x-sg,y+3,bk)}
   if(i%5==0)P(x,y-1,gl)}
  [-6,3,8].forEach(i=>{const x=40+i*3,y=TY(Math.abs(i*3))+2;P(x,y-1,rd);P(x,y,'#e86a7a')});
  Rc(37,TY(0),6,3,bk);Rc(38,TY(0)-1,4,1,bk2);P(39,TY(0)+1,gl);P(40,TY(0)+1,'#f0d890');
  for(let x=26;x<54;x++){const d=Math.abs(x+.5-40);if(d<13&&(x%5))P(x,TY(d)+8,'#f4f6fa')}}
}

const HRC={},HRK=[];
function hrP(nm,e,t){const key=nm+'|'+e+'|'+(t?1:0);if(HRC[key])return HRC[key];
 const cv=document.createElement('canvas');cv.width=560;cv.height=644;const c=cv.getContext('2d');c.scale(1.4,1.4);
 hrDraw(c,PCH[nm]||(PCH[nm]=pdef(nm)),e,t);HRC[key]=cv;HRK.push(key);if(HRK.length>14)delete HRC[HRK.shift()];return cv}
function hrDraw(c,k,e,tk){
 const S=pSh,sk=k.sk,hr=k.hr,hL=S(hr,1.55),hD=S(hr,.6),ast=!!k.ast,fem=!!(k.fem||ast),ch=!!k.child,skL=S(sk,1.1),skD=S(sk,.82),skDD=S(sk,.6),
  lash=ast?'#1a1626':fem?'#2a1c24':'#1c1418',bc=ast?'#5c5e78':k.bc||S(hr,.75);
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const lg=(x0,y0,x1,y1,st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g},
 rg=(x,y,r0,r1,st)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g},
 sp=(pts,close)=>{const n=pts.length;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=0;i<n-(close?0:1);i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n],a=close||i>0?p0:p1,d=close||i<n-2?p3:p2;
   c.bezierCurveTo(p1[0]+(p2[0]-a[0])/6,p1[1]+(p2[1]-a[1])/6,p2[0]-(d[0]-p1[0])/6,p2[1]-(d[1]-p1[1])/6,p2[0],p2[1])}if(close)c.closePath()},
 fl=(pts,f,close)=>{sp(pts,close!==false);c.fillStyle=f;c.fill()},
 mir=p=>p.map(q=>[400-q[0],q[1]]),
 st=(pts,col,w,a)=>{sp(pts,false);c.strokeStyle=col;c.lineWidth=w;c.globalAlpha=a==null?1:a;c.stroke();c.globalAlpha=1},
 ci=(x,y,r,f,a)=>{c.globalAlpha=a==null?1:a;c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.globalAlpha=1},
 el=(x,y,rx,ry,f,a)=>{c.globalAlpha=a==null?1:a;c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();c.globalAlpha=1};
 c.lineCap='round';c.lineJoin='round';
 c.fillStyle=rg(200,215,10,270,[[0,k.gl+'66'],[1,k.gl+'00']]);c.fillRect(0,0,400,460);
 c.save();c.translate(0,8);c.translate(200,305);c.scale(1.08,1.08);c.translate(-200,-305);
 // ---- волосы сзади
 if(k.hs=='long'){const bh=[[200,40],[120,60],[70,140],[52,260],[30,380],[10,470],[390,470],[370,380],[348,260],[330,140],[280,60]];
  fl(bh,lg(0,40,0,470,ast?[[0,'#e0e2ec'],[.45,'#a4a8bc'],[1,'#34364a']]:[[0,hL],[.5,hr],[1,hD]]));
  c.save();sp(bh,true);c.clip();for(let i=0;i<46;i++){const x0=60+i*6.2,sw=(rnd()-.5)*30,y0=50+rnd()*60;st([[x0*.4+120+ (rnd()*10),y0],[x0+sw*.4,200],[x0+sw,340],[x0+sw*1.6,480]],rnd()>.5?'#ffffff':'#000000',1.6+rnd()*2.4,.08+rnd()*.14)}c.restore()}
 if(k.hs=='hood'){fl([[200,40],[110,70],[70,170],[60,300],[30,470],[370,470],[340,300],[330,170],[290,70]],S(k.hc||k.cl,.6))}
 if(k.hs=='kerch'){fl([[200,50],[125,80],[108,160],[116,250],[200,270],[284,250],[292,160],[275,80]],S(k.kc,.65))}
 if(k.hs=='braids'){fl([[200,56],[130,80],[114,150],[130,240],[200,250],[270,240],[286,150],[270,80]],hD)}
 if(ast){c.globalAlpha=.5;fl([[150,34],[54,120],[10,300],[0,470],[400,470],[390,300],[346,120],[250,34]],'#0a0816');c.globalAlpha=1;st([[150,34],[54,120],[10,300]],'#ffffff',2.4,.22);st(mir([[150,34],[54,120],[10,300]]),'#ffffff',2.4,.22)}
 c.restore();
 c.save();c.translate(0,-26);
 // ---- торс
 const tors=[[0,470],[22,418],[86,384],[165,358],[200,368],[235,358],[314,384],[378,418],[400,470]];
 if(ast){
  fl(tors,lg(0,350,0,470,[[0,sk],[1,skD]]));
  fl([[0,470],[14,418],[52,376],[112,368],[104,420],[92,470]],'#16121e');fl(mir([[0,470],[14,418],[52,376],[112,368],[104,420],[92,470]]),'#16121e');
  st([[52,378],[100,370]],'#ffffff',3,.25);st(mir([[52,378],[100,370]]),'#ffffff',3,.25);
  st([[150,374],[176,386],[194,384]],skDD,4,.3);st(mir([[150,374],[176,386],[194,384]]),skDD,4,.3);
  const bod=[[98,470],[102,424],[138,402],[172,410],[200,432],[228,410],[262,402],[298,424],[302,470]];
  fl(bod,lg(0,400,0,470,[[0,'#3a3278'],[1,'#17133a']]));
  c.save();sp(bod,true);c.clip();[[162,448],[238,448]].forEach(p=>{c.fillStyle=rg(p[0],p[1],0,46,[[0,'#ffffff30'],[1,'#ffffff00']]);c.fillRect(p[0]-50,p[1]-50,100,100)});
  for(let i=0;i<70;i++)ci(104+rnd()*194,415+rnd()*55,.8+rnd()*1.8,'#c8c0ff',.35+rnd()*.5);c.restore();
  st([[200,432],[200,470]],'#0a0820',3,.55);
  const ruf=(pts)=>pts.forEach(p=>{c.fillStyle=rg(p[0]-3,p[1]-4,1,14,[[0,'#8078d0'],[.6,'#4a4294'],[1,'#26205a']]);c.beginPath();c.arc(p[0],p[1],12,0,7);c.fill()});
  ruf([[106,424],[118,412],[132,404],[148,402],[164,408],[178,418],[190,430]]);ruf(mir([[106,424],[118,412],[132,404],[148,402],[164,408],[178,418],[190,430]]));
  st([[200,396],[200,406]],'#d8aa40',2);c.fillStyle='#d8aa40';c.beginPath();c.moveTo(200,404);c.lineTo(194,416);c.lineTo(200,430);c.lineTo(206,416);c.fill();ci(200,416,3,'#a8e8ff');
  [[24,430],[376,440]].forEach(p=>{c.fillStyle='#14101c';c.beginPath();c.moveTo(p[0],p[1]-26);c.lineTo(p[0]+6,p[1]-6);c.lineTo(p[0]+26,p[1]);c.lineTo(p[0]+6,p[1]+6);c.lineTo(p[0],p[1]+26);c.lineTo(p[0]-6,p[1]+6);c.lineTo(p[0]-26,p[1]);c.lineTo(p[0]-6,p[1]-6);c.fill();ci(p[0],p[1],4,'#d0603a')});
 }else{
  fl(tors,lg(0,358,0,470,[[0,k.cl],[1,S(k.cl,.55)]]));
  c.save();sp(tors,true);c.clip();c.fillStyle=lg(90,0,400,0,[[0,'#ffffff14'],[.55,'#00000000'],[1,'#00000058']]);c.fillRect(0,340,400,130);
  for(let i=0;i<5;i++)st([[60+i*70,400],[70+i*70,470]],'#000000',3,.16);
  if(k.mail){for(let y=372;y<470;y+=9)for(let x=((y/9)%2?0:5);x<400;x+=10)ci(x,y,3.6,'#ffffff',.09)}c.restore();
  if(k.arm){fl([[24,430],[44,388],[100,372],[152,382],[142,424],[84,448]],lg(30,372,140,448,[[0,'#d0d8e0'],[.35,'#8a929c'],[1,'#3a4048']]));st([[44,390],[100,376],[148,386]],'#ffffff',4,.5);
   st([[176,372],[172,470]],'#2a1a10',16);st([[224,372],[228,470]],'#2a1a10',16);st([[176,372],[172,470]],'#9a7a4a',3,.5);st([[224,372],[228,470]],'#9a7a4a',3,.5)}
  if(k.mail)fl([[22,432],[42,392],[96,376],[146,386],[138,424],[80,446]],lg(30,376,140,446,[[0,'#e0e6ee'],[.4,'#8a929c'],[1,'#3a4048']]));
  st([[150,364],[200,392],[250,364]],k.tr,14);st([[150,364],[200,392],[250,364]],'#ffffff',3,.3);
  if(k.sym){fl([[194,420],[206,420],[206,436],[222,436],[222,448],[206,448],[206,478],[194,478],[194,448],[178,448],[178,436],[194,436]],k.tr)}
 }
 // ---- шея
 fl([[166,262],[162,340],[200,374],[238,340],[234,262]],lg(160,0,240,0,[[0,skD],[.4,sk],[1,skDD]]));
 c.fillStyle=ast?'#17133a':S(k.cl,.55);c.fillRect(0,468,400,60);if(ast){c.fillStyle='#16121e';c.fillRect(0,468,100,60);c.fillRect(300,468,100,60)}
 c.restore();el(200,298,38,12,'#000000',.16);
 c.save();c.translate(0,8);c.translate(200,305);c.scale(1.08,1.08);c.translate(-200,-305);
 // ---- уши
 [[124,198,-1],[276,198,1]].forEach(([x,y,s])=>{el(x,y,15,26,skD);el(x+s*1,y,10,19,sk);el(x+s*1,y+2,5,12,skDD,.5)});
 // ---- голова
 const hsc=fem?.9:1,HR=[[200,68],[243,76],[270,112],[279,165],[272,215],[252,258],[224,288],[200,297]].map(p=>[200+(p[0]-200)*hsc,p[1]*(ch?1.02:1)]),
  hp=HR.concat(mir(HR.slice(1,-1)).reverse());
 fl(hp,sk);c.save();sp(hp,true);c.clip();
 c.fillStyle=lg(116,0,284,0,[[0,skL],[.38,sk],[1,skD]]);c.fillRect(100,50,200,260);
 c.fillStyle=rg(178,118,0,95,[[0,'#ffffff44'],[1,'#ffffff00']]);c.fillRect(100,40,200,200);
 c.fillStyle=rg(266,215,0,80,[[0,'#00000030'],[1,'#00000000']]);c.fillRect(180,130,120,180);
 c.fillStyle=lg(0,244,0,300,[[0,'#00000000'],[1,'#00000040']]);c.fillRect(100,240,200,70);
 c.fillStyle=lg(0,66,0,150,[[0,'#00000050'],[1,'#00000000']]);c.fillRect(100,50,200,110);
 if(fem||ch||e=='smile'){[[142,236],[258,236]].forEach(p=>{c.fillStyle=rg(p[0],p[1],0,40,[[0,ch?'#ff7a8a58':'#f0788a44'],[1,'#f0788a00']]);c.fillRect(p[0]-45,p[1]-45,90,90)})}
 // подглазья
 [[158,214],[242,214]].forEach(p=>{c.fillStyle=rg(p[0],p[1],0,30,[[0,'#6a3a5a18'],[1,'#6a3a5a00']]);c.fillRect(p[0]-35,p[1]-35,70,70)});
 // щетина
 if(k.bd=='stub'){for(let i=0;i<900;i++){const x=130+rnd()*140,y=222+rnd()*76;if(Math.abs(x-200)<(78-(y-222)*.55))ci(x,y,.9,'#1a1008',.1+rnd()*.12)}}
 c.restore();sp(hp,true);c.strokeStyle='#00000030';c.lineWidth=2.5;c.stroke();
 // ---- нос
 st([[206,176],[212,214],[222,236]],'#000000',9,.07);el(200,246,15,5,'#000000',.13);el(188,244,5,3.5,'#000000',.32);el(212,244,5,3.5,'#000000',.32);el(198,216,3.5,16,'#ffffff',.26);el(196,236,6,4,'#ffffff',.3);
 if(k.rn){el(200,240,26,18,'#d4605a',.55);el(194,234,8,5,'#ffffff',.3)}
 // ---- глаза
 const eye=(cx,cy,sd)=>{const w=(ast?66:fem||ch?60:52)*(ch?1.1:1),op=({n:1,smile:.15,sad:.72,angry:.74,surprised:1.28,serious:.82})[e]||1,closed=(ast&&e!='surprised')||e=='smile',
   ox=cx+sd*w/2,ix=cx-sd*w/2,h=(fem||ch?38:29)*op*(ch?1.12:1);
  if(closed){const up=e=='smile',y1=cy+(up?7:-3);if(ast){st([[ix,cy-8],[cx,cy-(up?26:2)],[ox,cy-8]],'#d8b050',11,.28)}
   c.beginPath();c.moveTo(ix,y1);c.quadraticCurveTo(cx,cy+(up?-18:16),ox,y1);c.strokeStyle=lash;c.lineWidth=ast?5:fem?6:5.5;c.stroke();
   c.beginPath();c.moveTo(ox,y1);c.lineTo(ox+sd*9,y1+(up?-6:-9));c.lineWidth=5;c.stroke();
   if(fem)for(let i=1;i<5;i++){const t=i/5,x=ix+(ox-ix)*t,y=(1-t)*(1-t)*y1+2*t*(1-t)*(cy+(up?-18:16))+t*t*y1;c.beginPath();c.moveTo(x,y);c.lineTo(x+sd*3,y+(up?-6:7));c.lineWidth=2.4;c.stroke()}
   return}
  const top=cy-h*.95,path=()=>{c.beginPath();c.moveTo(ix,cy+3);c.quadraticCurveTo(cx-sd*w*.08,top-h*.4,ox,cy-2);c.quadraticCurveTo(cx+sd*w*.05,cy+h*.8,ix,cy+3);c.closePath()};
  path();c.fillStyle='#f6f2f0';c.fill();c.save();path();c.clip();
  const ir=(ast?22:fem||ch?19:15),ex=cx+sd*1,ey=cy-h*.02+(e=='sad'?5:0),ic=ast?'#e8b440':k.ey;
  c.fillStyle=rg(ex,ey,2,ir,[[0,S(ic,1.45)],[.5,ic],[1,S(ic,.32)]]);c.beginPath();c.arc(ex,ey,ir,0,7);c.fill();
  c.strokeStyle=S(ic,.3);c.lineWidth=2;c.beginPath();c.arc(ex,ey,ir-1,0,7);c.stroke();
  c.fillStyle='#08060c';c.beginPath();c.arc(ex,ey,ir*.42,0,7);c.fill();
  c.fillStyle=rg(ex,ey+ir*.55,0,ir*.8,[[0,'#ffffff66'],[1,'#ffffff00']]);c.beginPath();c.arc(ex,ey,ir,0,7);c.fill();
  ci(ex-ir*.38,ey-ir*.42,ir*.27,'#fff');ci(ex+ir*.36,ey+ir*.34,ir*.12,'#fff',.85);
  c.fillStyle=lg(0,top-6,0,cy,[[0,'#00000080'],[1,'#00000000']]);c.fillRect(ix-40,top-10,w+80,h*.6);c.restore();
  c.beginPath();c.moveTo(ix,cy+3);c.quadraticCurveTo(cx-sd*w*.08,top-h*.4,ox,cy-2);c.strokeStyle=lash;c.lineWidth=fem?8:5.5;c.stroke();
  c.beginPath();c.moveTo(ox,cy-2);c.quadraticCurveTo(ox+sd*8,cy-6,ox+sd*(fem?17:9),cy-(fem?16:7));c.lineWidth=5;c.stroke();
  if(fem)for(let i=1;i<6;i++){const t=i/6;c.beginPath();c.moveTo(ix+(ox-ix)*t,cy-h*.55*Math.sin(t*3.14));c.lineTo(ix+(ox-ix)*t+sd*4,cy-h*.55*Math.sin(t*3.14)-8);c.lineWidth=2.2;c.stroke()}
  c.beginPath();c.moveTo(ix,cy+3);c.quadraticCurveTo(cx+sd*w*.05,cy+h*.8,ox,cy-2);c.strokeStyle=skDD;c.globalAlpha=.4;c.lineWidth=2;c.stroke();c.globalAlpha=1;
  st([[ix-sd*2,cy-h*1.15],[cx,top-h*.9],[ox,cy-h*.35]],skDD,2.4,.3);
  if(ast)st([[ix,cy-10],[cx,top-h*.6],[ox,cy-8]],'#c8a0e8',8,.08)};
 eye(158,192,-1);eye(242,192,1);
 // ---- брови
 const bo=({angry:[-6,-2,3,9],sad:[6,0,-5,-10],surprised:[-16,-18,-18,-16],smile:[-3,-4,-4,-3],serious:[0,0,1,3]})[e]||[0,-1,0,0],bw=ast?4.6:fem?6:k.br==2?14:10,
  bp=[[120,158+bo[0]],[146,143+bo[1]-(fem?4:0)],[176,142+bo[2]-(fem?4:0)],[194,151+bo[3]]];
 st(bp,bc,bw,.92);st(mir(bp),bc,bw,.92);
 // ---- рот
 const my=254,cd=({smile:-9,sad:7,angry:5,surprised:0,serious:1})[e]||0,op=tk?12:e=='surprised'?18:0,w=ast?21:fem?22:25,lp=k.lip,lD=S(lp,.6),lL=S(lp,1.35);
 if(k.bd=='full'){fl([[130,236],[124,290],[150,336],[200,366],[250,336],[276,290],[270,236],[246,258],[200,244],[154,258]],lg(0,236,0,366,[[0,hr],[1,hD]]));
  c.save();sp([[130,236],[124,290],[150,336],[200,366],[250,336],[276,290],[270,236]],true);c.clip();for(let i=0;i<40;i++){const x=130+i*3.6;st([[x,250+rnd()*20],[x+(rnd()-.5)*10,300],[x+(rnd()-.5)*14,350]],i%2?hL:'#000000',1.6,.18)}c.restore()}
 if(op>0||e=='smile'){c.beginPath();c.moveTo(200-w,my+cd);c.quadraticCurveTo(200,my-8+op*.2-(e=='smile'?10:0),200+w,my+cd);c.quadraticCurveTo(200,my+op+16+(e=='smile'?6:0),200-w,my+cd);c.closePath();c.fillStyle='#3a0e18';c.fill();
  if(e=='smile'||(tk&&e!='surprised')){c.save();c.clip();c.fillStyle='#f4f0ea';c.fillRect(200-w*.7,my-6,w*1.4,e=='smile'?9:6);el(200,my+op+4,w*.55,6,'#c85a6a',.85);c.restore()}}
 c.beginPath();c.moveTo(200-w,my+cd);c.quadraticCurveTo(200-w*.5,my-10,200,my-6);c.quadraticCurveTo(200+w*.5,my-10,200+w,my+cd);c.quadraticCurveTo(200,my+(op>0?op*.15:3)+(e=='smile'?4:0),200-w,my+cd);c.closePath();c.fillStyle=lD;c.fill();
 c.beginPath();c.moveTo(200-w*.82,my+3+cd*.4+(op>0?op*.5:0));c.quadraticCurveTo(200,my+(op>0?op*.7:0)+19+(e=='smile'?2:0),200+w*.82,my+3+cd*.4+(op>0?op*.5:0));c.quadraticCurveTo(200,my+(op>0?op*.5:2)+3,200-w*.82,my+3+cd*.4+(op>0?op*.5:0));c.closePath();
 c.fillStyle=lg(0,my,0,my+24,[[0,lp],[1,lL]]);c.fill();el(198,my+12+(op>0?op*.5:0),8,2.6,'#ffffff',.4);
 if(ast)st([[200-w,my+cd],[200,my-5],[200+w,my+cd]],S(lp,.5),2,.5);
 if(k.bd=='mus'||k.bd=='full'){c.globalAlpha=1}
 if(k.bd=='mus'){fl([[148,236],[172,226],[200,232],[228,226],[252,236],[230,246],[200,240],[170,246]],lg(0,226,0,246,[[0,hr],[1,hD]]));st([[160,236],[200,236],[240,236]],hL,2,.5)}
 if(k.scar){st([[134,150],[140,190],[146,232]],'#c47870',5,.85);st([[134,150],[140,190],[146,232]],'#ffffff',1.6,.4);for(let i=0;i<4;i++)st([[130,162+i*18],[148,166+i*18]],'#a8585a',2.4,.7)}
 if(k.soot){el(254,226,18,8,'#000000',.2);el(150,262,10,5,'#000000',.15)}
 // ---- причёски спереди
 const T=k.hs,strandsTop=(cols,n,ox,oy)=>{for(let i=0;i<n;i++){const a=(i/n)*Math.PI+Math.PI;const x0=200+Math.cos(a)*(40+rnd()*30),y0=70+rnd()*20;st([[x0,y0],[200+Math.cos(a)*(100+rnd()*20),110+rnd()*20],[200+Math.cos(a)*(130+rnd()*12),170+rnd()*30]],cols[i%cols.length],1.8+rnd()*2.2,.3+rnd()*.3)}};
 if(T=='messy'||T=='short'||T=='headband'){
  const cap=[[126,190],[116,140],[132,92],[176,56],[226,54],[270,84],[286,136],[276,190],[264,152],[246,126],[230,150],[214,118],[198,146],[180,114],[162,148],[146,124],[136,160]];
  fl(cap,lg(0,54,0,190,[[0,hL],[.35,hr],[1,hD]]));c.save();sp(cap,true);c.clip();for(let i=0;i<50;i++){const x0=120+rnd()*165;st([[x0,60+rnd()*20],[x0+(rnd()-.5)*30,110],[x0+(rnd()-.5)*50,180]],rnd()>.45?hL:'#000000',1.6+rnd()*2.4,.22+rnd()*.2)}c.restore();
  if(T!='short'){fl([[170,66],[176,40],[190,58],[200,34],[212,58],[226,42],[232,68]],hr);st([[184,50],[200,40],[214,52]],hL,3,.4)}
  if(T=='headband'){st([[120,138],[200,128],[282,138]],'#7a2e26',22);st([[120,134],[200,124],[282,134]],'#d07a5a',4,.7)}}
 if(T=='long'){
  const L1=[[206,62],[150,78],[116,130],[104,205],[110,285],[96,360],[128,364],[138,300],[140,232],[150,176],[172,122],[198,86]];fl(L1,lg(0,60,0,360,ast?[[0,'#dcdfea'],[.5,'#a0a4b8'],[1,'#505264']]:[[0,hL],[1,hD]]));fl(mir(L1),lg(0,60,0,360,ast?[[0,'#dcdfea'],[.5,'#a0a4b8'],[1,'#505264']]:[[0,hL],[1,hD]]));
  [L1,mir(L1)].forEach(P=>{c.save();sp(P,true);c.clip();for(let i=0;i<22;i++){const f=i/22;st([[P[0][0]+(P[3][0]-P[0][0])*f*.4,P[0][1]+10],[P[3][0]+(P[5][0]-P[3][0])*f*.5,230],[P[5][0]+ (f-.5)*20,360]],i%2?'#ffffff':'#000000',1.8+rnd()*1.6,.18+rnd()*.2)}c.restore()});
  st([[198,70],[176,112],[152,172],[142,236]],'#000000',3,.3);st(mir([[198,70],[176,112],[152,172],[142,236]]),'#000000',3,.3);st([[160,96],[134,140],[124,200]],'#ffffff',3,.45);st(mir([[160,96],[134,140],[124,200]]),'#ffffff',3,.35)}
 if(T=='kerch'){const kc=k.kc;fl([[122,190],[118,128],[150,82],[200,66],[250,82],[282,128],[278,190],[262,142],[200,118],[138,142]],lg(0,66,0,190,[[0,S(kc,1.25)],[1,S(kc,.7)]]));st([[150,100],[200,86],[250,100]],'#ffffff',4,.25);fl([[266,96],[300,92],[310,118],[282,128]],S(kc,.8));fl([[270,120],[306,136],[298,176],[274,150]],kc);
  fl([[126,176],[130,214],[144,196],[142,160]],hr);fl(mir([[126,176],[130,214],[144,196],[142,160]]),hr)}
 if(T=='braids'){const cap=[[126,200],[118,140],[136,92],[200,62],[264,92],[282,140],[274,200],[256,150],[200,118],[144,150]];fl(cap,lg(0,62,0,200,[[0,hL],[1,hD]]));st([[200,66],[200,114]],'#000000',3,.3);
  [[118,250],[282,250]].forEach(([x,y],j)=>{for(let i=0;i<9;i++){const px=x+(j?1:-1)*Math.sin(i*.5)*8,py=y+i*21;el(px,py,15,13,i%2?hr:hD);el(px,py-3,9,5,hL,.5)}ci(x,y+195,9,'#d04a5a')})}
 if(T=='helm'){fl([[118,206],[114,136],[142,82],[200,58],[258,82],[286,136],[282,206],[266,170],[254,150],[146,150],[134,170]],lg(110,60,290,200,[[0,'#d8e0e8'],[.4,'#8a929c'],[1,'#3a4048']]));
  st([[134,150],[200,140],[266,150]],'#2a3038',9);st([[150,98],[200,76]],'#ffffff',5,.6);fl([[194,150],[206,150],[208,240],[200,246],[192,240]],lg(190,0,210,0,[[0,'#e0e8f0'],[1,'#6a727c']]));
  fl([[186,56],[200,18],[214,56]],'#b8402e');fl([[118,180],[128,246],[142,252],[138,190]],'#6a727c');fl(mir([[118,180],[128,246],[142,252],[138,190]]),'#4a525c')}
 if(T=='cap'){fl([[116,176],[112,132],[142,86],[200,64],[258,86],[288,132],[284,176],[200,150]],lg(0,64,0,176,[[0,'#a8683e'],[1,'#5a3220']]));st([[116,166],[200,146],[284,166]],'#4a2818',16);st([[120,160],[200,140],[280,160]],'#c8905a',3,.6);fl([[176,66],[200,44],[226,66]],'#6a3a22');fl([[126,176],[132,226],[146,210],[142,170]],hr);fl(mir([[126,176],[132,226],[146,210],[142,170]]),hr)}
 if(T=='hood'){const hc=k.hc||k.cl;fl([[108,300],[100,170],[134,88],[200,60],[266,88],[300,170],[292,300],[270,200],[258,150],[200,120],[142,150],[130,200]],lg(0,60,0,300,[[0,S(hc,1.2)],[1,S(hc,.55)]]));st([[140,110],[200,86],[260,110]],'#ffffff',4,.25);st([[136,150],[200,126],[264,150]],'#000000',12,.35)}
 if(T=='tons'){fl([[122,240],[116,190],[124,170],[140,200],[140,236]],hr);fl(mir([[122,240],[116,190],[124,170],[140,200],[140,236]]),hr);el(190,92,34,12,'#ffffff',.3)}
 if(k.band){st([[124,132],[200,120],[276,132]],'#efe8d6',24);st([[124,126],[200,114],[276,126]],'#ffffff',4,.6);el(250,128,12,10,'#b83a3a',.9)}
 // ---- шипастый венец
 if(k.cir||ast){const cr=t=>[132+t*136,100-Math.sin(t*3.14)*22+(t<.5?0:0)];
  st([cr(0),cr(.25),cr(.5),cr(.75),cr(1)],'#15111e',10);st([cr(0),cr(.25),cr(.5),cr(.75),cr(1)],'#6a5a80',2,.5);
  for(let i=0;i<=12;i++){const t=i/12,p=cr(t),hh=(i%2?18:34)*(1-Math.abs(t-.5)*.35),dx=(t-.5)*30;c.fillStyle='#15111e';c.beginPath();c.moveTo(p[0]-6,p[1]);c.lineTo(p[0]+dx*.3,p[1]-hh-4);c.lineTo(p[0]+6,p[1]);c.fill();if(i%2==0)ci(p[0],p[1],4,'#d8aa40')}
  c.fillStyle='#15111e';c.beginPath();c.moveTo(188,84);c.lineTo(200,26);c.lineTo(212,84);c.fill();ci(200,86,8,'#d8aa40');ci(200,86,4.5,'#9ee4ff');ci(198,84,1.8,'#fff')}
 c.restore();
 // ---- рамка света
 c.fillStyle=lg(0,0,400,0,[[0,'#ffffff10'],[.25,'#ffffff00']]);c.fillRect(0,0,400,460);
}

function drawDlg(){const L=dlg.L[dlg.i],p=L.split('|'),hd=p.length>1?p[0]:'',full=p[1]||p[0],t=full.slice(0,dlg.c|0),q=hd.split('#'),nm=q[0],emo=q[1]||'n',NO=!nm||nm=='Подсказка'||nm=='Плита',typ=dlg.c<full.length;
 const left=nm=='Эйдан',who=NO?null:nm,A=nm=='Астера',fw=who?124:0,by=H-62,bh=58;
 g.imageSmoothingEnabled=false;
 g.globalAlpha=.84;R(g,6,by,W-12,bh,'#06080e');g.globalAlpha=1;R(g,6,by,W-12,1,'#ffffff40');R(g,6,by+bh-1,W-12,1,'#ffffff1c');R(g,6,by,1,bh,'#ffffff24');R(g,W-7,by,1,bh,'#ffffff24');
 R(g,6,by,6,1,'#e8d890');R(g,6,by,1,6,'#e8d890');R(g,W-12,by,6,1,'#e8d890');R(g,W-7,by,1,6,'#e8d890');
 if(who){const tkk=typ&&Math.floor(tm*9)%2;let im,pxl=1;try{im=pxP(who,emo,tkk)}catch(_){pxl=0;im=hrP(who,emo,tkk)}const dh=152,dw=pxl?dh*im.width/im.height:dh*400/460,dx=left?-6:W-dw+6;tg.save();tg.imageSmoothingEnabled=!pxl;tg.imageSmoothingQuality='high';tg.drawImage(im,dx,H-dh,dw,dh);tg.restore()}
 const tx0=who?(left?fw-2:16):16,tw0=W-(who?fw+22:32);
 g.font='bold 9px monospace';
 if(nm&&!NO){tx(nm,tx0,by+13,A?'#d4dcff':nm=='Эйдан'?'#ffd890':'#ece4cc');R(g,tx0,by+17,tw0,1,'#ffffff38')}
 wrap(t,tw0).forEach((l,i)=>tx(l,tx0,by+(NO?18:29)+i*10,'#f6f2e2'));
 if(dlg.c>=full.length&&Math.floor(tm*3)%2)tx('▼',W-20,by+bh-6,'#ffe08a');g.font='bold 8px monospace'}
const APAL={k:'#14121c',y:'#d8b050',v:'#262640',h:'#aeb3c0',H:'#e4e8f2',s:'#f4e6e0',p:'#e0a0a8',m:'#c0707e',b:'#8a8aa0',E:'#62c0ff',w:'#ffffff',
 n:'#27437e',N:'#17254e',t:'#e4ecff',P:'#6a5ac8',q:'#9a8ae8',M:'#9aa2c8'};
const AS3=(l,m)=>l+m+[...l].reverse().join('');
const AM=["....k.y.k....","...kkkykkk...","..vkkykykkv..",AS3('.vv','hhhhhhh'),AS3('vvh','hHhhhHh'),AS3('vvh','hsssssh'),AS3('vvh','sssssss'),
 AS3('vvh','sbbsbbs'),AS3('vvh','skkskks'),AS3('vvh','swEswEs'),AS3('vvh','spsssps'),AS3('vvh','hssmssh'),AS3('vvh','hhsssHh'),
 AS3('vvh','hPqPqPh'),AS3('vvh','NnPqPnN'),AS3('vvh','NnnnnnN'),AS3('vvh','NnnwnnN'),AS3('vvh','NtttttN'),AS3('vvh','hNnnnNh'),
 AS3('vNN','nnnnnnn'),AS3('vNN','nnnwnnn'),AS3('vNn','nNnnnNn'),AS3('vNn','nNnnnNn'),AS3('vNn','nNnnnNn'),AS3('vNn','nNnnnNn'),
 AS3('vNt','ttttttt'),AS3('.Nn','nNnNnNn'),".M..M.M.M..M."];
function dA(x,y){x=Math.round(x);y=Math.round(y);const hv=3+Math.round(Math.sin(tm*2.2)*1.2),top=y-hv-28,A=[];
 ell(x,y-1,7,2,'#0005');
 for(let i=3;i>0;i--)ell(x,top+15,8+i*2,12+i*2,'#a8bcff0e');
 AM.forEach((q,j)=>{const dx=j>=19?Math.round(Math.sin(tm*2.4-j*.35)*(j-18)*.16):0;let i=0;
  while(i<q.length){const ch=q[i];if(ch=='.'){i++;continue}let k=i;while(k<q.length&&q[k]==ch)k++;
   const r=[x-6+i+dx,top+j,k-i,1,APAL[ch]];if(ch=='M')r.push(0);A.push(r);i=k}});
 PP(A,0);
 for(let i=0;i<4;i++){const an=tm*1.4+i*1.57;R(g,x+Math.round(Math.cos(an)*10),top+16+Math.round(Math.sin(an*1.3)*9),1,1,i%2?'#dfe8ff':'#9ab4ff')}}
const AT=[['О прошлом Астеры','her'],['О прошлом Эйдана','me'],['О происходящем','now'],['О богах','gods'],['О возвращении','ret'],['О пустяках','day'],['Уйти',0]];
function chUp(){const A=chm.o||AT,n=A.length;if(PR.ArrowUp||PR.KeyW)chm.s=(chm.s+n-1)%n;if(PR.ArrowDown||PR.KeyS)chm.s=(chm.s+1)%n;
 if(PR.Escape&&!chm.o)chm=null;else if(PR.Space||PR.KeyE||PR.Enter){const a=A[chm.s],o=chm.o;chm=null;if(o)a[1]();else if(a[1])astTalk(a[1])}}
function drawChoice(){const A=chm.o||AT,n=A.length,bw=176,bh=n*11+10,bx=W/2-bw/2,by=H-76-bh;R(g,bx-1,by-1,bw+2,bh+2,'#d8c890');R(g,bx,by,bw,bh,'#141a26');g.font='bold 9px monospace';
 A.forEach((a,i)=>tx((i==chm.s?'▶ ':'  ')+a[0],bx+8,by+12+i*11,i==chm.s?'#ffe08a':'#cfc8b0'));g.font='bold 8px monospace'}
const ask=o=>{chm={s:0,o}},Q=t=>{toast=t;tt=3.5};
const TK={
trav(f){const A=()=>ask([['Помочь с колесом',()=>{f.travH=1;say(['Эйдан#n|Держи ось. Я приподниму край.','Путник|Левее... ещё чуть-чуть. Есть!','Эйдан#serious|До города продержится. Только не гони.','Путник#smile|Век не забуду. Вот, возьми. Не бог весть что, но в дороге пригодится.'],()=>{inv.potion++;inv.coin+=15;Q('Получено: Зелье, 15◎');addXp(3);sv()})}],['Отказаться',()=>{f.travH=-1;say(['Эйдан#serious|Не сегодня. Мне нужно успеть до темноты.','Путник#sad|Понимаю. У каждого свои дела. Удачи.'],sv)}]]);
 if(!f.travT){f.travT=1;say(['Путник|Эй! Ты! Не мог бы помочь? Колесо совсем развалилось.','Эйдан#n|Далеко собрался?','Путник|В Серый Брод, если дотяну. На дорогах в последнее время пропадают люди. Одни говорят, разбойники, другие винят войну.','Эйдан#serious|А ты сам что думаешь?','Путник#sad|Я думаю, что лучше не оставаться на дороге после заката.'],A)}
 else if(f.travH==-1)say(['Путник|Колесо всё ещё не держится... Передумал?'],A);
 else if(f.travH==1)say(['Путник#smile|Серый Брод уже виден. Спасибо тебе, солдат.']);
 else A()},
berne(f){if(!f.q1){f.q1=1;Q('Задание: отнести письмо Марте');say(['Томас#n|Путник! Руки целы? Отнеси письмо Марте в трактир — я ей должен, а прилавок бросить не могу.','Эйдан|Я похож на почтальона?','Томас#smile|Ты похож на человека, которому нужны монеты. Марта заплатит.'],sv);return}
 ask([['Купить зелье (20◎)',()=>{if(inv.coin>=20){inv.coin-=20;inv.potion++;sfx(520,.2,'triangle');say(['Томас#smile|Держи. Пей вовремя, не после.'])}else say(['Томас|Монет не хватает. Враги на дорогах ими богаты.'])}],['Про армию',()=>say(['Эйдан|Вальтерн.','Томас|Тогда ты знаешь, что армия умеет лучше всего.','Эйдан|Умирать?','Томас#serious|Нет. Делать вид, что всё идёт по плану.'])],['Как торговля?',()=>say(f.q1==2?['Томас#smile|Письмо доставлено? Тогда я спокоен. Торговля как война: все теряют, но кто-то живёт.']:['Томас#sad|Караваны не приходят третью неделю. Письмо, Эйдан, письмо.'])],['Уйти',()=>{}]])},
olga(f){if(f.q1==1){f.q1=2;f.tam=1;inv.coin+=15;addXp(6);Q('Получено: 15◎');say(['Марта|Письмо от Томаса? Наконец. Вот твои монеты.','Марта#sad|Брат Финна, Леон, ушёл по старой дороге пять дней назад. Обещал вернуться через два.','Эйдан|Многие уходили по ней.','Марта#sad|Потому и прошу: увидишь его повозку или след — скажи мне.'],sv)}
 else if(f.end)say(['Марта#sad|Не только мы... Тогда это куда страшнее. Береги себя, Эйдан.']);
 else if(f.cart&&!f.oc){f.oc=1;inv.coin+=20;addXp(8);Q('Получено: 20◎');say(['Эйдан#sad|Я нашёл повозку Леона. Он ушёл не сам.','Марта#sad|...Спасибо, что не солгал. Возьми, хоть это.'],sv)}
 else say(['Марта|Если пришёл за бесплатной едой, дверь всё ещё там, где была.','Эйдан|А если за платной?','Марта|Тогда ты мне уже нравишься больше.','Марта#serious|Слухи? Дорога на севере забирает людей. Ни тел, ни следов.'])},
rolf(f){if(f.end)say(['Гаррет#serious|Ворота я не закрою — но на север больше никто не ходит. Береги себя.']);
 else if(f.cart&&!f.g2){f.g2=1;addXp(25);Q('Найди следы Леона в святилище на востоке');say(['Эйдан|Знак на повозке: круг с тремя чертами.','Гаррет#surprised|Такой рисовали на воротах в Ольховке. А потом Ольховка пропала.','Эйдан|Пропала как?','Гаррет#serious|Дома стоят, людей нет. Хуже: в соседних деревнях уже не помнят, что Ольховка была.','Эйдан#surprised|Не помнят?','Гаррет|Тропа за Опушкой ведёт к старому святилищу. Раньше туда ходили на праздник. Теперь оттуда никто не возвращается.','Эйдан#serious|Значит, мне туда.','Гаррет#sad|Леон был лучшим дровосеком в городе. Финну я сказал, что он скоро придёт. Не заставляй меня лгать дальше.'],sv)}
 else if(f.g2&&!f.rec)say(['Гаррет#serious|Святилище на востоке: Опушка, лесная тропа, дальше по гати. Вернись живым. Я устал провожать людей на север.']);

 else if(!f.rolf){f.rolf=1;say(['Гаррет#serious|Стой. Назови цель визита.','Эйдан|Переночевать. Купить припасы. И желательно не попасть под стрелу.','Гаррет|С чувством юмора у тебя всё хорошо. Документы есть?','Эйдан#n|Были. Вместе с остальной моей жизнью.','Гаррет|Ладно. Проходи. Только неприятностей не создавай. Их и без тебя хватает.','Гаррет#serious|И не ходи на север один. Люди пропадают без крови и без следов.'],sv)}
 else say(['Гаррет|Найдёшь что-нибудь — доложи мне. Повозки на востоке, за поляной.'])},
harlan(f){ask([['Угостить (5◎)',()=>{if(f.hp){say(['Харлан#smile|Ты уже угощал, друг. Спасибо.']);return}if(inv.coin<5){say(['Харлан|Хех. Без монет — без историй.']);return}inv.coin-=5;f.hp=1;say(['Харлан#smile|Вот это человек! Слушай: Леон ушёл по дороге за заставу, к Опушке. Повозка там.','Харлан#sad|И ещё. Ночью я слышал голоса со стороны святилища. Знакомые голоса. Я их не знаю — но знаю.'],sv)}],['Просто поговорить',()=>say(f.hp?['Харлан|К Опушке, друг. Лес не любит торопливых.']:['Харлан|Эй... ты не из церкви? Нет? Тогда слушай: Леон ушёл за заставу, к Опушке. Больше ничего не скажу — сухо в горле.'])],['Уйти',()=>{}]])},
lina(f){if(f.cart&&!f.lr)ask([['Сказать правду',()=>{f.lr=1;f.lt=1;say(['Эйдан#sad|Леон не вернётся, Финн. Прости.','Финн#sad|Я знал. Спасибо, что сказал сам.'],sv)}],['Солгать: «Скоро придёт»',()=>{f.lr=1;say(['Эйдан|Он скоро придёт. Жди.','Финн#smile|Я буду ждать у ворот!'],sv)}]]);
 else say(f.lt?['Финн#sad|Я больше не жду у ворот. Но играю там иногда.']:f.lr?['Финн#smile|Леон обещал вернуться! Я жду.']:['Финн#smile|Ты солдат? Мой брат Леон тоже хотел уйти из города.','Финн#sad|Он сказал: вернусь через два дня. Прошло уже пять.'])},
ansel(f){say(f.cart?['Отец Ренар#surprised|Круг с тремя чертами?! Нет. Нет, такого знака в Писании нет. Не рассказывай никому.','Эйдан#serious|Вы его узнали.','Отец Ренар#sad|Я ничего не видел.']:['Отец Ренар|Это кара за наши грехи, сын мой. Боги отвернулись.','Эйдан|Какие боги, отец?','Отец Ренар#serious|Те, чьи имена мы... — не важно. Молись.','Эйдан|Есть места, куда не стоит ходить?','Отец Ренар#sad|Есть места, куда человеку не следует возвращаться.','Эйдан|Вы там были?','Отец Ренар|Я видел достаточно. Забудь этот разговор.'])},
guard(f){say([['Страж|Проходи. Не шуми.'],['Страж#serious|Ночью с севера слышны голоса. Не выходи за ворота.'],['Страж|Гаррет сказал: чужих проверять. Ты чужой.']][Math.floor(Math.random()*3)])},
dock(f){say(['Грузчик|Ящики тяжелее, чем вчера. Или я слабее.','Грузчик|Не стой на пути, добрый человек.'])},
cart(f){if(f.cart)say(['Эйдан|Камень со знаком у повозки Леона. Больше здесь ничего нет.']);else{f.cart=1;addXp(10);Q('Нужно рассказать Гаррету');say(['Эйдан#serious|Опрокинутая повозка. Лошадь выпряжена аккуратно, без борьбы.','Эйдан|Рядом камень со знаком: круг и три черты. Выбито недавно.',f.ast?'Астера#sad|...Не трогай знак. Пожалуйста.':'Эйдан#sad|Леон. Ты ушёл не по своей воле. Или вообще не ушёл.','Эйдан|Надо сказать Гаррету.'],sv)}}};

const RES=(nm,L)=>()=>say([nm+'|'+L[Math.floor(Math.random()*L.length)]]);
Object.assign(TK,{
torg1:RES('Торговка',['Свежий хлеб! Последний караван был три недели назад — берите, пока есть.','Монеты не пахнут. А вот страх — да.']),
torg2:RES('Торговец',['Ткань, нитки, верёвки. Говорят, на дороге опять пропал обоз.','Не стой у лотка, если не покупаешь.']),
kid1:RES('Мальчик',['Мы играем в стражников! Ты будешь разбойником!','Мама сказала не ходить к стене. Но оттуда видно лес.']),
kid2:RES('Девочка',['Ты солдат? Мой папа тоже был солдатом.','Кошка опять сбежала. Она всегда возвращается.']),
granny:RES('Старушка',['Кис-кис... Иди сюда, мой хороший. Все вы меня покидаете.','Раньше здесь было так людно, милый.']),
courier:RES('Курьер',['Некогда! Посылка в трактир, потом в казарму.','Писем всё меньше. Адресаты исчезают.']),
work1:RES('Рабочий',['Чиню забор. Стена сама себя не залатает.','Доски дорожают. Всё дорожает, кроме людей.']),
work2:RES('Рабочий',['Таскаю ящики с рассвета. К ночи не разогнусь.','Если слышишь колокол ночью — не оборачивайся.']),
guard2:RES('Страж',['Ворота закрываем на закате. Без исключений.','Объявления на воротах читал? Все — о пропавших.']),
eliza:RES('Элиза',['Люди забывают имена. Вчера старик спросил про дочь, что умерла двадцать лет назад.','Заходи, если нужна помощь. Травы пока ещё растут.']),
shady:RES('Незнакомец',['Тс-с. Ищешь, где слухи дешевле — в переулке за рынком.','Некоторые вещи лучше не помнить. Некоторые — не забывать.']),
cit1:RES('Женщина',['Ты опять задержался в таверне?','Муж всё ещё не вернулся с дороги.']),
cit2:RES('Мужчина',['Там хотя бы тепло.','Говорят, караван из столицы так и не дошёл.'])});
const AMB=['Житель: «Караван из столицы так и не дошёл».','«Ты опять в таверне?» — «Там хотя бы тепло».','Рабочий: «Доски опять подорожали».','Из таверны слышен смех.','Вдали глухо бьёт колокол.','Дети смеются у домов.'];
const CYC=300,DK=[[0,.15,[60,40,50]],[.2,.05,[30,40,60]],[.55,.05,[30,40,60]],[.7,.3,[85,40,30]],[.8,.55,[15,20,55]],[.93,.6,[10,15,50]],[1,.15,[60,40,50]]];let dayT=CYC*.3,dph='';
const dayK=u=>{for(let i=1;i<DK.length;i++)if(u<=DK[i][0]){const a=DK[i-1],b=DK[i],t=(u-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*t,a[2].map((v,k)=>Math.round(v+(b[2][k]-v)*t)).join(',')]}return[DK[0][1],DK[0][2].join(',')]};
const dayName=u=>u<.2?'Утро':u<.55?'День':u<.75?'Вечер':'Ночь';
const hideAt=(id,u)=>({kid1:u>.62,kid2:u>.62,granny:u>.66,work1:u>.74,work2:u>.74,courier:u>.76,torg1:u>.74,torg2:u>.74,cit1:u>.8,cit2:u>.8,shady:u<.7&&u>.05})[id]||false;

/* ---------- сюжет главы I: цель, сцена смерти ---------- */
const OBJ=()=>{if(fl.rec)return 'Глава I пройдена';
 if(fl.mem_died)return 'Прочти записи в Зале Забытых (святилище)';
 if(fl.leon)return 'Иди в Сердце чащи (восток от святилища)';
 if(fl.g2)return 'Найди следы Леона в святилище (на восток)';
 if(fl.cart)return 'Расскажи Гаррету о повозке Леона';
 if(fl.q1==2)return 'Найди Леона: осмотри Опушку (юг от дороги)';
 if(fl.q1==1)return 'Отнеси письмо Марте (таверна)';
 if(fl.rolf)return 'Поговори с жителями Серого Брода';
 return 'Дойди до Серого Брода (на восток)'};
let DE=null;
const DEL=['Эйдан#serious|Тихо. Ни ветра, ни птиц. Даже мои шаги звучат чужими.','Подсказка|Из камней поднимается шёпот: «...Эйдан...»','Эйдан#surprised|Откуда оно знает моё имя?','Подсказка|Тень в центре поляны расправляется. У неё нет лица, только два бледных огня.','Эйдан#angry|Назад! Я пришёл за Леоном, а не за тобой!','Подсказка|Тень касается Эйдана. Звуки гаснут. Холод поднимается от пальцев к сердцу.'];
function startDE(){DE={L:DEL};say(DEL,()=>{deathNow()})}
function deathNow(){fl.sanct=1;fl.mem_died=1;fl.sd=1;fl.cp=mkCP(MID.sout,41*T+8,16*T+14);P.hp=0;DE=null;shake=.7;sfx(60,1.2,'sawtooth',.08);rbdPend=1}
function drawDE(){if(!DE||!dlg||dlg.L!==DE.L)return;const i=dlg.i;
 if(i>=1){g.globalAlpha=Math.min(.4,i*.09);g.fillStyle='#14002a';g.fillRect(0,0,W,H);g.globalAlpha=1}
 if(i<3)return;const p=Math.min(1,(i-3)/(DE.L.length-4)),cx=18.5*T+8,cy=14*T+14,x=Math.round(cx+(P.x-cx)*p*.8-camX),y=Math.round(cy+(P.y-cy)*p*.8-camY),w=Math.sin(tm*3)*1.5;
 g.globalAlpha=.22;disc(g,x,y-24,24+p*6,'#8a50e0');g.globalAlpha=1;
 R(g,x-10,y-3,20,3,'#0006');
 for(let k=0;k<5;k++){const o=Math.round(Math.sin(tm*2+k)*2);R(g,x-12+k*5+o,y-14+k%2*3,3,14-k%2*3,'#14082a')}
 R(g,x-9,y-36,18,32,'#0c0618');R(g,x-9,y-36,2,32,'#3a1470');R(g,x+7,y-36,2,32,'#1a0a34');
 R(g,x-7+w,y-46,14,12,'#0c0618');R(g,x-7+w,y-46,14,1,'#3a1470');
 R(g,x-12,y-34,3,16,'#0c0618');R(g,x+9,y-34,3,16,'#0c0618');
 const e=.6+.4*Math.sin(tm*5);g.globalAlpha=e;R(g,x-5+w,y-42,3,4,'#efe8ff');R(g,x+2+w,y-42,3,4,'#efe8ff');g.globalAlpha=1}
let ambT=10;

const sayR=(n,L)=>say([n+'|'+L[Math.floor(Math.random()*L.length)]]);
Object.assign(TK,{
smithx(f){ask([['Улучшить оружие (40◎)',()=>{if(f.upg){say(['Кузнец|Лучше уже не сделаю.']);return}if(inv.coin<40){say(['Кузнец|Сорок монет. Меньше — только точить.']);return}inv.coin-=40;f.upg=1;P.dmg++;sfx(520,.2,'triangle');say(['Кузнец#smile|Держи. Теперь бьёт злее.'],sv)}],['Поговорить',()=>say(['Кузнец|Армия умеет лучше всего делать вид, что всё идёт по плану.'])],['Уйти',()=>{}]])},
barm(f){ask([['Комната и отдых (10◎)',()=>{if(inv.coin<10){say(['Хозяйка|Десять монет. Бесплатны только слухи.']);return}inv.coin-=10;P.hp=P.mhp;dayT=CYC*.02;sfx(500,.3,'triangle');say(['Хозяйка|Постель чистая. Спи спокойно... если сможешь.'],sv)}],['Слухи',()=>say(['Хозяйка|Путники пропадают у леса. И люди забывают имена.','Хозяйка#serious|Не ищи неприятностей. Они обычно сами находят таких, как ты.'])],['Уйти',()=>{}]])},
herbm(f){ask([['Зелье (18◎)',()=>{if(inv.coin>=18){inv.coin-=18;inv.potion++;sfx(520,.2,'triangle');say(['Травница#smile|Пей, когда прижмёт. Не раньше.'])}else say(['Травница|Не хватает монет. Травы сами себя не вырастят.'])}],['Поговорить',()=>say(['Травница|Люди приходят с жалобой на память. Лекарства от этого у меня нет.'])],['Уйти',()=>{}]])},
pat1(){sayR('Игрок',['Ставлю на валета. Опять проиграю.','Карты не врут. Врут люди.'])},
pat2(){sayR('Дровосек',['С тех пор как ходил к руинам, не помню, где был три дня.','Голоса из пустого леса... Не рассказывай никому.'])},
pat3(){sayR('Путник',['Тепло здесь. На дороге ночью холодно и слишком тихо.','Мой спутник ушёл вперёд и не вернулся.'])},
nun(){sayR('Прихожанка',['Свечи горят. Колокол молчит. Так будет лучше.','Отец Ренар молится дольше обычного.'])},
barr(){say(['Страж|На карте красным помечены места, где пропадали люди. Все — вдоль лесной дороги.'])}});
const ACV={
her:[['Эйдан|Ты действительно богиня?','Астера#smile|А если я скажу, что да?','Эйдан|Тогда я спрошу, почему ты ходишь по грязи вместе со мной.','Астера#smile|Потому что ты идёшь слишком медленно.'],
 ['Эйдан|Откуда ты вообще взялась?','Астера#sad|Из места, которое люди перестали называть.','Эйдан|Удобно. Отвечать не придётся.','Астера|Именно. Спроси что-нибудь другое.'],
 ['Эйдан|Ты когда-нибудь была человеком?','Астера#sad|Нет.','Эйдан|Тогда откуда ты знаешь, что такое одиночество?','Астера#sad|...','Эйдан|Я так и думал.','Астера#serious|Ты ошибаешься чаще, чем думаешь.']],
me:[['Астера|Ты не носишь знаков своего королевства.','Эйдан#serious|Сорвал. Вальтерн не стоит того, чтобы его носить.','Астера#sad|Что случилось?','Эйдан|Нас завели в ловушку. Командование знало. Многие не вернулись.','Астера#sad|Мне жаль.','Эйдан#angry|Не надо. Жалость я пока не заслужил.'],
 ['Астера|Почему ты ушёл из армии?','Эйдан|Выжил — и перестал верить приказам. Достаточная причина.','Астера#smile|Зато теперь веришь мне. Какой прогресс.','Эйдан|Я не сказал, что верю.']],
gods:[['Эйдан|Церковь говорит, что боги отвернулись от нас.','Астера#sad|Боги не отворачивались. Это люди перестали смотреть.','Эйдан|Звучит так, будто ты знаешь, о ком говоришь.','Астера|Я знаю, как звучит забытое имя.'],
 ['Эйдан|Во что верила ты?','Астера#sad|Что у каждого перехода должен быть тот, кто держит дверь.','Эйдан|А если дверь сломана?','Астера#serious|Тогда тот, кто держал её, тоже.']],
ret:[['Эйдан|Как ты это делаешь?','Астера#serious|Возвращаю тебя. Остальное неважно.','Эйдан|Для меня важно.','Астера|Для тебя важно, что ты жив. Пока этого хватит.'],
 ['Эйдан|Ты помнишь каждую мою смерть?','Астера#sad|Каждую.','Эйдан|И какая была худшей?','Астера|Ты не хочешь этого знать. И я не хочу вспоминать.'],
 ['Эйдан#angry|Почему именно я?','Астера#sad|Не сейчас.','Эйдан|Всегда «не сейчас».','Астера|Потому что «сейчас» ещё не настало.']],
day:[['Эйдан|Ты ешь вообще?','Астера#smile|Иногда. Из вежливости.'],['Астера#smile|Ты храпишь у костра.','Эйдан|Не храплю.','Астера|Лес жаловался.'],
 ['Эйдан|Любимое время года?','Астера|Осень. Всё красиво уходит.','Эйдан|Мрачновато.','Астера#smile|Ты спросил.'],['Астера|Если бы не война, чем бы ты занимался?','Эйдан|Спал бы до полудня.','Астера#smile|Достойная мечта.']]};
function astTalk(k){let c;const n=fl['a_'+k]||0;fl['a_'+k]=n+1;
 if(k=='now'){c=fl.end?['Астера#serious|Исчезновения не только здесь. Ты это уже понял.','Эйдан|Понял. И мне это не нравится.']:fl.cart?['Астера#serious|Этот знак я уже видела. Давно.','Эйдан|Где?','Астера#sad|Не здесь.']:fl.upg?['Астера|Хельга перековала тебе клинок, а ты даже не поблагодарил.','Эйдан|Я поблагодарил. Мысленно.']:fl.mdone?['Астера#smile|Ты помог Мирен. Не думала, что ты способен.','Эйдан|Огород спасал, а не мир. Не придумывай.']:['Эйдан|Не кажется, что здесь слишком тихо?','Астера#serious|Мне кажется, что лес помнит больше людей.','Эйдан|Опять загадки.','Астера#smile|Нет. Просто наблюдение.']}
 else if(k=='day')c=ACV.day[Math.floor(Math.random()*ACV.day.length)];
 else{const a=ACV[k];c=a[Math.min(n,a.length-1)]}
 say(c,sv)}
function wrap(s,w){const o=[];let l='';for(const wd of s.split(' ')){if(tw(l+wd)>w){o.push(l);l=''}l+=wd+' '}o.push(l);return o}
const vig=mk(W,H,x=>{const gr=x.createRadialGradient(W/2,H/2,60,W/2,H/2,200);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.75)');x.fillStyle=gr;x.fillRect(0,0,W,H)});
const dkc=mk(W,H,()=>{});
/* ---------- главный цикл ---------- */
const MEM=['ast','dc','chap'];
function mkCP(l,x,y){const f=JSON.parse(JSON.stringify(fl,(k,v)=>k=='cp'?undefined:v));return{loc:l,x,y,snap:{fl:f,inv:{...inv},kills:{...kills},xp,lv,mhp:P.mhp,dmg:P.dmg}}}
function rbd(){const dc=(fl.dc||0)+1,mem={},cp=fl.cp;Object.keys(fl).forEach(k=>{if(MEM.includes(k)||k.startsWith('mem_'))mem[k]=fl[k]});
 if(cp&&cp.snap&&LOC[cp.loc]){const sn=JSON.parse(JSON.stringify(cp.snap));fl=sn.fl;fl.cp=cp;inv=sn.inv;kills=sn.kills;xp=sn.xp;lv=sn.lv;P.mhp=sn.mhp;P.dmg=sn.dmg;Object.assign(fl,mem);Object.assign(P,{atk:0,cd:0,kb:0,kx:0,ky:0,rl:0,mv:0});enter(cp.loc,cp.x,cp.y,1)}
 else{const kp=JSON.parse(JSON.stringify({fl,inv,kills})),k2={xp,lv,m:P.mhp,d:P.dmg};try{if(hasSave())loadGame();else newGame()}catch(e){newGame()}fl=Object.assign(fl,kp.fl);inv=kp.inv;kills=kp.kills;xp=k2.xp;lv=k2.lv;P.mhp=Math.max(P.mhp,k2.m);P.dmg=Math.max(P.dmg,k2.d);if(fl.cp&&LOC[fl.cp.loc])enter(fl.cp.loc,fl.cp.x,fl.cp.y,1)}
 fl.dc=dc;
 dlg=null;chm=null;S='play';P.hp=P.mhp;P.iv=2.5;ht=P.hp;ban=0;fd=0;rbdN=dc;rbdT=2.6;shake=0;
 if(!fl.ast&&(!AST_GATE||fl.sanct)){fl.ast=1;toast='Астера присоединилась';tt=4;rbdSay=['Эйдан#surprised|Я же был мёртв. Я чувствовал, как всё гаснет.','Астера#smile|Был. Недолго. Ты быстро возвращаешься — хороший знак.','Эйдан#angry|Кто ты такая и что ты сделала?','Астера|Астера. Сделала то, о чём ты просил, пока падал. Хотя и не вслух.','Эйдан#serious|Не помню, чтобы просил.','Астера#sad|Потому и говорю: не вслух.','Эйдан|Ты всегда говоришь загадками или только с мёртвыми?','Астера#smile|Только когда ты слушаешь. Идём, Эйдан. Дальше без меня ты живым не пройдёшь.','Эйдан#serious|Эта тварь знала моё имя.','Астера#serious|Она знает имена всех, кто сюда приходит. В Зале Забытых записано, откуда она взялась. Идём туда.']}
 else if(!fl.ast){toast='Что-то вернуло тебя';tt=3.5;rbdSay=['Эйдан#surprised|Я же... Нет. Показалось.','Эйдан#serious|Живой. Значит, пока рано.']}
 else{const D=['Астера#smile|С возвращением. Опять.','Астера#serious|Смотри под ноги. Я считаю, но не одобряю.','Астера#sad|Ты не обязан платить так дорого за каждый шаг.','Астера#smile|Рекорд пока не побит. Но ты стараешься.','Астера#serious|Он бил слева. Запомни.'];rbdSay=[D[dc%D.length]]}
 sv();rbdSnd()}
function update(dt){if(rbdPend){rbdPend=0;rbd()}if(rbdSay&&rbdT<=0&&!dlg){say(rbdSay,sv);rbdSay=null}music();tm+=dt;if(rbdT>0)rbdT-=dt;if(fd>0)fd-=dt;if(PR.KeyM){mute=!mute;toast=mute?'Звук выключен':'Звук включён';tt=1.5}P.t+=dt;if(tt>0)tt-=dt;if(ban>0)ban-=dt;if(shake>0)shake-=dt;
 if(S=='title'){if(PR.KeyN){newGame()}else if(PR.Space||PR.Enter||PR.KeyE){hasSave()?loadGame():newGame()}return}
 if(S=='dead'){deadT+=dt;if(deadT>1.4){if(PR.KeyN)newGame();else if(PR.Space||PR.Enter||PR.KeyE){if(hasSave())loadGame();else newGame()}}return}
 if(chapCard>0){chapCard-=dt;if((PR.Space||PR.Enter||PR.KeyE)&&chapCard<4.2)chapCard=Math.min(chapCard,1.2);if(chapCard<=0&&introSay){say(introSay,sv);introSay=null}return}
 if(S=='end'){tn+=dt;if(tn>3&&(PR.Space||PR.Enter||PR.KeyE)){S='title'}return}
 if(!dlg&&!chm&&S=='play')for(const n of LOC[loc].npc)if(n.pat&&Math.hypot(P.x-(n.x*T+8),P.y-(n.y*T+15))>28){n.x+=n.v*dt;if(n.x<n.pat[0]){n.x=n.pat[0];n.v=Math.abs(n.v)}else if(n.x>n.pat[1]){n.x=n.pat[1];n.v=-Math.abs(n.v)}}
 if(S=='play'&&loc==MID.deep&&!fl.mem_died&&!dlg&&!chm&&!DE&&P.x>12*T)startDE();
  if(S=='play'){dayT=(dayT+dt)%CYC;if(loc==7){const u=dayT/CYC,k=dayK(u);LOC[7].dk=k[0];LOC[7].tint=k[1];LOC[7].npc.forEach(n=>n.hid=hideAt(n.id,u));const nm=dayName(u);if(nm!=dph){if(dph)Q(nm=='Утро'?'Наступило утро':nm=='Вечер'?'Вечереет. Жители расходятся':nm=='Ночь'?'Ночь. Улицы пустеют':'День');dph=nm}}}  if(loc==7&&!dlg&&!chm&&S=='play'){ambT-=dt;if(ambT<0&&tt<=0){ambT=14+Math.random()*10;Q(AMB[Math.floor(Math.random()*AMB.length)])}}  if(chm){chUp();return}if(dlg){dlg.c+=dt*45;const L=dlg.L[dlg.i],tl=(L.split('|')[1]||L).length;if(PR.Space||PR.KeyE||PR.Enter){if(dlg.c<tl)dlg.c=tl;else{dlg.i++;dlg.c=0;if(dlg.i>=dlg.L.length){const cb=dlg.cb;dlg=null;cb&&cb()}}}return}
 if(S=='inv'){if(PR.KeyI||PR.Escape){S='play'}if(PR.KeyQ||PR.Space||PR.Enter){usePot()}return}
 if(S=='pause'){if(PR.KeyP||PR.Escape)S='play';return}
 if(PR.KeyP||PR.Escape){S='pause';return}
 if(hst>0){hst-=dt;return}
 if(PR.KeyI){S='inv';return}if(PR.KeyQ)usePot();
 let ax=(K.ArrowRight||K.KeyD?1:0)-(K.ArrowLeft||K.KeyA?1:0),ay=(K.ArrowDown||K.KeyS?1:0)-(K.ArrowUp||K.KeyW?1:0);
 if(P.atk>0)P.atk-=dt;if(P.cd>0)P.cd-=dt;if(P.iv>0)P.iv-=dt;
 if((PR.ShiftLeft||PR.ShiftRight||PR.KeyL)&&!(P.rl>0)&&P.cd<=.22){P.rl=.28;P.iv=Math.max(P.iv,.34);P.atk=0;P.rd=(ax||ay)?[ax,ay]:[[0,1],[0,-1],[-1,0],[1,0]][P.d];sfx(260,.12,'sine')}
 if(P.rl>0){P.rl-=dt;P.mv=1;const l=Math.hypot(P.rd[0],P.rd[1])||1;movP(P.rd[0]/l*150*dt,P.rd[1]/l*150*dt);if(Math.random()<.7)burst(P.x,P.y-2,'#cdbd96',1)}
 else if(P.kb>0){P.kb-=dt;movP(P.kx*dt,P.ky*dt)}else{P.mv=ax||ay;if(P.mv){const l=Math.hypot(ax,ay);if(ay)P.d=ay>0?0:1;if(ax)P.d=ax>0?3:2;const sp=P.atk>0?35:72;movP(ax/l*sp*dt,ay/l*sp*dt);P.wp=(P.wp||0)+sp*dt*.16;const sn=Math.floor(P.wp/Math.PI);if(sn!==P.sn){P.sn=sn;sfx(90+Math.random()*30,.05,'triangle',.02)}dstT-=dt;if(dstT<=0){dstT=.17;pf.push({x:P.x-2+Math.random()*4,y:P.y-1,vx:(Math.random()-.5)*14,vy:-10-Math.random()*6,l:.3,c:LOC[loc].c.p+'cc'})}}}
 if((PR.Space||PR.KeyJ)&&P.cd<=0&&!(P.rl>0)){P.atk=.3;P.cd=.4;swing++;sfx(380,.1,'triangle');}
 if(PR.KeyE||PR.Enter)interact();
 if(P.atk>0&&P.atk<.22){const bx=P.x+[0,0,-1,1][P.d]*13,by=P.y-9+[1,-1,0,0][P.d]*11;for(const e of en.slice())if(e.hid!=swing&&Math.abs(e.x-bx)<e.r+10&&Math.abs(e.y-6-by)<e.r+10){e.hid=swing;e.hp-=P.dmg;e.fl=.15;hst=e.hp<=0?.09:.04;shake=Math.max(shake,.08);burst(e.x,e.y-8,'#fff',6);fnum(e.x,e.y-24,'-'+P.dmg,'#ffe070');const d=Math.hypot(e.x-P.x,e.y-P.y)||1;e.vx=(e.x-P.x)/d*(e.t=='boss'?30:150);e.vy=(e.y-P.y)/d*(e.t=='boss'?30:150);e.kb=e.t=='boss'?.05:.18;sfx(160,.12,'square');if(e.st==1&&e.t!='boss')e.st=0;if(e.hp<=0)kill(e)}}
 en.forEach(e=>upE(e,dt));
 pf=pf.filter(p=>{p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=120*dt;return p.l>0});ft=ft.filter(f=>{f.l-=dt;f.y-=18*dt;return f.l>0});
 for(const p of pj.slice()){p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt;if(p.l<=0||sol(p.x,p.y)){pj.splice(pj.indexOf(p),1);continue}if(Math.hypot(p.x-P.x,p.y-8-P.y)<7){hurt(2,p.x,p.y);pj.splice(pj.indexOf(p),1)}}
 for(const d of dr.slice())if(Math.hypot(d.x-P.x,d.y-P.y)<11){dr.splice(dr.indexOf(d),1);P.hp=Math.min(P.mhp,P.hp+1);sfx(700,.15,'triangle')}
 {const lk=LOC[loc].lk;if(lk){const tx=P.x>>4,ty=(P.y-1)>>4;for(const k of lk)if(tx>=k.x&&tx<k.x+k.w&&ty>=k.y&&ty<k.y+k.h){enter(k.to,k.tx*T+8,k.ty*T+14);P.iv=.8;P.kb=0;P.kx=0;P.ky=0;P.rl=0;return}}}
 const E=LOC[loc].ex;let to=-1,nx=P.x,ny=P.y,sd='';
  if(P.x<3&&E.W!==undefined){to=E.W;sd='W'}
  else if(P.x>WW-3&&E.E!==undefined){to=E.E;sd='E'}
  else if(P.y<9&&E.N!==undefined){to=E.N;sd='N'}
  else if(P.y>HH-2&&E.S!==undefined){to=E.S;sd='S'}
  if(to>=0){const Lt=LOC[to],tw_=(Lt.gw||20)*T,th_=(Lt.gh||12)*T;if(sd=='W'||sd=='E'){ny=P.y-HH/2+th_/2;nx=sd=='W'?tw_-24:24}else{nx=P.x-WW/2+tw_/2;ny=sd=='N'?th_-24:24}}
  if(to>=0){enter(to,nx,ny);P.iv=.8;P.kb=0;P.kx=0;P.ky=0;P.rl=0}}
function usePot(){if(inv.potion>0&&P.hp<P.mhp){inv.potion--;P.dk=tm+.6;P.hp=Math.min(P.mhp,P.hp+3);sfx(500,.3,'triangle');toast='Зелье: +3 здоровья';tt=2;burst(P.x,P.y-10,'#f08aa0',12)}else if(!inv.potion){toast='Нет зелий';tt=1.5}}
function draw(){tg.setTransform(1,0,0,1,0,0);tg.clearRect(0,0,tcv.width,tcv.height);tg.setTransform(tcv.width/W,0,0,tcv.height/H,0,0);g.save();g.clearRect(0,0,W,H);
 if(S=='title'){drawWorld();g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W,H);g.font='bold 22px monospace';tx('ASHES OF THE LAST LIFE',W/2,70,'#e8d890','center');g.font='bold 8px monospace';tx('A Dark Fantasy Tale',W/2,86,'#b8c8a8','center');
  if(!TCH()){tx(hasSave()?'[Пробел / нажать] ПРОДОЛЖИТЬ':'[Пробел / нажать] НАЧАТЬ',W/2,120,Math.floor(tm*2)%2?'#fff':'#c8d0b8','center');if(hasSave())tx('[N] Новая игра',W/2,134,'#d0dcc4','center');tx('WASD — ходьба · Пробел — меч · Shift — перекат',W/2,164,'#c0ceb4','center');tx('E — говорить/открыть · I — сумка · Q — зелье',W/2,176,'#c0ceb4','center');tx('P — пауза · M — звук',W/2,188,'#c0ceb4','center');}else tx('Стик — ходьба · кнопки справа — действия',W/2,184,'#c0ceb4','center');g.restore();return}
 if(shake>0)g.translate((Math.random()-.5)*3|0,(Math.random()-.5)*3|0);
 drawWorld();if(!(chapCard>0))hud();overlays();g.restore()}
function drawWorld(){const L=LOC[loc];
 if(S=='title'||!P){camX=camY=0}else{camX=Math.round(Math.max(0,Math.min(WW-W,P.x-W/2)));camY=Math.round(Math.max(0,Math.min(HH-H,P.y-H/2-8)))}
 g.save();g.translate(-camX,-camY);TXO=[-camX,-camY];
 g.drawImage(gcv,camX,camY,W,H,camX,camY,W,H);g.drawImage(bcv,camX,camY,W,H,camX,camY,W,H);
 if(S=='play'){const q=ah[ah.length-1];if(!q||Math.hypot(q.x-P.x,q.y-P.y)>1.5){ah.push({x:P.x,y:P.y});if(ah.length>14)ah.shift()}}const ob=[...stat,...borderFront];dr.forEach(d=>ob.push({y:d.y,f:()=>hrt(d.x-4,d.y-8-Math.abs(Math.sin(tm*4))*2,'#e83a4a')}));
 LOC[loc].npc.forEach(n=>ob.push({y:n.y*T+15,f:()=>dN(n)}));L.ch.forEach(c=>ob.push({y:c.y*T+15,f:()=>dC(c)}));(L.rd||[]).forEach(r=>ob.push({y:r.y*T+15,f:()=>dRd(r)}));en.forEach(e=>ob.push({y:e.y,f:()=>dE(e)}));if(fl.ast&&ah.length>=14&&S=='play')ob.push({y:ah[0].y,f:()=>dA(ah[0].x,ah[0].y)});
 if(S!='title'&&S!='dead')ob.push({y:P.y,f:()=>{if(P.iv>0&&!(P.rl>0)&&Math.floor(tm*20)%2)return;if(P.rl>0)g.globalAlpha=.65;dK(P.x,P.y,P.d,P.mv&&P.kb<=0,P.atk>0?P.atk:0);g.globalAlpha=1}});
 else if(S=='dead')ob.push({y:P.y,f:()=>{kFall(Math.round(P.x),Math.round(P.y))}});
 ob.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 pf.forEach(p=>{g.globalAlpha=Math.min(1,p.l*3);R(g,p.x,p.y,2,2,p.c)});g.globalAlpha=1;
 g.font='bold 8px monospace';ft.forEach(f=>{g.globalAlpha=Math.min(1,f.l*2);tx(f.s,f.x,f.y,f.c,'center')});g.globalAlpha=1;
 pj.forEach(p=>{g.globalAlpha=.4;disc(g,p.x,p.y,5,'#40a0ff');g.globalAlpha=1;disc(g,p.x,p.y,2,'#d0f0ff')});
 g.restore();TXO=[0,0];for(const p of pt){p.x+=Math.sin(tm*.7+p.ph)*.2;p.y+=Math.cos(tm*.5+p.ph)*.15-(L.pc=='#ffb050'?.3:0);if(p.y<0)p.y=H;if(p.x<0)p.x=W;if(p.x>W)p.x=0;g.globalAlpha=.4+.6*Math.abs(Math.sin(tm*1.5+p.ph));R(g,p.x,p.y,p.s>.9?2:1,p.s>.9?2:1,L.pc)}g.globalAlpha=1;
 for(const b of bfl){b.x+=Math.cos(b.a)*.35;b.y+=Math.sin(b.a)*.25;b.a+=Math.sin(tm*1.3+b.ph)*.08;if(b.x<6)b.a=0;if(b.x>W-6)b.a=Math.PI;if(b.y<14)b.a=1.6;if(b.y>H-14)b.a=-1.6;const w=Math.floor(tm*9+b.ph)%2;R(g,b.x,b.y,1,2,'#2a1a2a');R(g,b.x-1-w,b.y-1,1+w,2,b.c);R(g,b.x+1,b.y-1,1+w,2,b.c)}
 for(const l of lfs){l.y+=.28;l.x+=Math.sin(tm*1.6+l.ph)*.35+.08;if(l.y>H+2){l.y=-3;l.x=Math.random()*W}if(l.x>W+2)l.x=-2;const q=Math.floor(tm*3+l.ph)%2;R(g,l.x,l.y,2,q+1,l.c)}
 if(window.SCN)SCN.fx(L,loc,camX,camY,W,H);
 lighting(L)}
function overlays(){if(chm)drawChoice();
 if(S=='play'&&P.hp>0&&P.hp<=2){const a=.1+.07*Math.sin(tm*5),gr=g.createRadialGradient(160,96,60,160,96,200);gr.addColorStop(0,'rgba(200,0,0,0)');gr.addColorStop(1,'rgba(200,0,0,'+(a*3).toFixed(3)+')');g.fillStyle=gr;g.fillRect(0,0,W,H)}
 if(S=='play'&&P.iv>.9){g.fillStyle='rgba(220,30,30,'+Math.min(.35,(P.iv-.9)*1.6).toFixed(3)+')';g.fillRect(0,0,W,H)}
 if(S=='pause'){tdim();g.fillStyle='rgba(0,0,0,.72)';g.fillRect(0,0,W,H);R(g,70,30,180,132,'#1a2030');R(g,71,31,178,130,'#e8e0c8');R(g,72,32,176,128,'#1a2030');g.font='bold 8px monospace';tx('ПАУЗА',W/2,48,'#f0d070','center');
  (TCH()?[]:['WASD / стрелки — ходьба','Пробел / J — меч','Shift / L — перекат','E — говорить / открыть','I — сумка · Q — зелье','M — звук: '+(mute?'выкл':'вкл'),'P / Esc — продолжить']).forEach((l,i)=>tx(l,84,68+i*12,i==6?'#f0d070':'#c8d4c0'))}
 if(fd>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,fd/.7).toFixed(3)+')';g.fillRect(0,0,W,H)}
 if(chapCard>0)drawChap()}
function drawChap(){const C=CHAP[fl.chap||1],t=6.2-chapCard,ba=chapCard>1.4?1:Math.max(0,chapCard/1.4);
 g.fillStyle='rgba(2,3,6,'+ba.toFixed(3)+')';g.fillRect(0,0,W,H);
 const ta=Math.min(1,Math.max(0,(t-.5)/1.1))*Math.min(1,chapCard/1.1);if(ta<=0)return;
 g.globalAlpha=ta;g.font='bold 8px monospace';tx('ГЛАВА '+C.n,W/2,H/2-22,'#b8a878','center');
 g.font='bold 20px monospace';tx(C.t,W/2,H/2+4,'#f0e4c0','center');R(g,W/2-70,H/2+12,140,1,'#8a7a58');R(g,W/2-3,H/2+11,6,3,'#8a7a58');
 g.font='bold 8px monospace';tx(C.e,W/2,H/2+28,'#9a9a98','center');g.globalAlpha=1}
function setCP(msg){fl.cp=mkCP(loc,Math.round(P.x),Math.round(P.y));if(msg!==false){toast='Контрольная точка';tt=2}sv()}
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];let dimg;
function lighting(L){const dctx=dkc.getContext('2d');if(!dimg)dimg=dctx.createImageData(W,H);const tc=L.tint.split(',').map(Number),mx=Math.min(.68,L.dk*1.25),am=Math.min(.9,mx+.22),d=dimg.data,sr=[];
 if(S!='title')sr.push([P.x-camX,P.y-10-camY,75]);(L.x||[]).forEach(a=>{if(a[2]=='F')sr.push([a[0]*T+8-camX,a[1]*T+8-camY,90+Math.sin(tm*9)*4])});if(window.SCN)SCN.light(L,loc).forEach(q=>{const sx=q[0]-camX,sy=q[1]-camY;if(sx>-q[2]&&sx<W+q[2]&&sy>-q[2]&&sy<H+q[2])sr.push([sx,sy,q[2]])});(L.ch||[]).forEach(c=>{if(!fl['c'+c.id])sr.push([c.x*T+8-camX,c.y*T+8-camY,22])});if(S=='title')sr.push([W/2,H/2,300]);
 for(let yy=0;yy<H;yy++){const act=sr.filter(s=>Math.abs(yy-s[1])<s[2]);for(let xx=0;xx<W;xx++){let lit=0;for(let k=0;k<act.length;k++){const s=act[k],dx=xx-s[0],dy=yy-s[1],q=1-Math.sqrt(dx*dx+dy*dy)/s[2];if(q>lit)lit=q}
  const ex=(xx-160)/170,ey=(yy-96)/104,vg=Math.max(0,ex*ex+ey*ey-.6)*.5,a=Math.min(.9,mx*(1-Math.min(1,lit*1.25))+vg*(.35+L.dk)),q=a/am*3,b=Math.floor(q),lv=b+((q-b)>(BY[(yy&3)*4+(xx&3)]+.5)/16?1:0),i=(yy*W+xx)*4;
  d[i]=tc[0];d[i+1]=tc[1];d[i+2]=tc[2];d[i+3]=lv*am*85}}
 dctx.putImageData(dimg,0,0);g.drawImage(dkc,0,0)}
function rbdFx(){if(rbdT<=0)return;const D=2.6,t=D-rbdT,a=Math.min(1,rbdT/1.4);
 if(t<.14){g.fillStyle='rgba(255,255,255,'+(1-t/.14).toFixed(2)+')';g.fillRect(0,0,W,H)}
 const gr=g.createRadialGradient(W/2,H/2,20,W/2,H/2,190);gr.addColorStop(0,'rgba(20,0,40,0)');gr.addColorStop(1,'rgba(10,0,24,'+(.92*a).toFixed(2)+')');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(60,10,90,'+(.28*a).toFixed(2)+')';g.fillRect(0,0,W,H);
 for(let i=0;i<46;i++){const an=i*2.399+t*.9,rr=(1-((t*.55+i*.137)%1))*150,x=W/2+Math.cos(an)*rr*1.35|0,y=H/2+Math.sin(an)*rr*.8|0;g.globalAlpha=a*(.35+.5*((i*7)%3)/3);R(g,x,y,2,2,i%3?'#1a0630':'#7a30c0')}g.globalAlpha=1;
 if(rbdN==1){g.globalAlpha=a*.75;R(g,W/2-4,H/2-14,8,18,'#c8d0f0');R(g,W/2-5,H/2-22,10,9,'#e8ecff');R(g,W/2-7,H/2-20,3,16,'#e8ecff');R(g,W/2+4,H/2-20,3,16,'#e8ecff');g.globalAlpha=1}g.font='bold 12px monospace';g.globalAlpha=Math.min(1,a*1.6);tx(rbdN>1?'ПОСЛЕДНИЙ ШАНС':'…',W/2,34,'#e8d0ff','center');g.font='bold 8px monospace';tx(rbdN>1?'Смерть №'+rbdN:'',W/2,48,'#b090e0','center');g.globalAlpha=1}

/* ---------- компас: стрелка ведёт к текущей цели задания ---------- */
/* Карта: верх экрана = север, право = восток (так же в указателях на тропе) */
const NAV_TARGET=()=>{
 if(fl.rec)return null;
 if(fl.mem_died)return [MID.sin,11,3];      // книга записей в Зале Забытых
 if(fl.leon)return [MID.deep,18,14];        // Сердце чащи
 if(fl.g2)return [MID.sout,36,15];          // топор Леона у святилища
 if(fl.cart)return [7,3,11];                // Гаррет у ворот
 if(fl.q1==2)return [MID.edge,35,21];       // повозка Леона на Опушке
 if(fl.q1==1)return [7,13,11];              // Марта
 if(fl.rolf)return [7,14,11];               // Томас
 return [7,3,11]};                          // Гаррет у ворот Серого Брода
function navHop(from,to){
 if(from===to)return null;
 const hops=i=>{const L=LOC[i],r=[];(L.lk||[]).forEach(k=>{if(typeof k.to==='number')r.push({to:k.to,x:(k.x+k.w/2)*T,y:(k.y+k.h/2)*T})});
  const E=L.ex||{};for(const s in E)if(typeof E[s]==='number')r.push({to:E[s],s});return r};
 const par={},q=[from];par[from]={from:-1};
 while(q.length){const c=q.shift();if(c===to)break;for(const h of hops(c)){if(par[h.to])continue;par[h.to]={from:c,h};q.push(h.to)}}
 if(!par[to])return null;
 let c=to;while(par[c].from!==from)c=par[c].from;return par[c].h}
function navVec(){const t=NAV_TARGET();if(!t)return null;
 if(t[0]===loc)return{dx:t[1]*T+8-P.x,dy:t[2]*T+8-P.y,near:1};
 const h=navHop(loc,t[0]);if(!h)return null;
 if(h.s)return{dx:h.s=='E'?1:h.s=='W'?-1:0,dy:h.s=='S'?1:h.s=='N'?-1:0,far:1};
 return{dx:h.x-P.x,dy:h.y-P.y}}
const CMP_N=['СЕВЕР','СЕВЕРО-ВОСТОК','ВОСТОК','ЮГО-ВОСТОК','ЮГ','ЮГО-ЗАПАД','ЗАПАД','СЕВЕРО-ЗАПАД'];
let cmpA=0,cmpV=0,cmpInit=0,cmpDt=.016;
function drawCompass(dt){
 const v=navVec();if(!v)return;
 const cx=W-24,cy=42,r=16,d=Math.hypot(v.dx,v.dy),arr=d<14&&!v.far,ta=Math.atan2(v.dx,-v.dy);   // 0 = север, по часовой
 if(!cmpInit){cmpA=ta;cmpInit=1}
 if(arr){cmpV=0;cmpA+=dt*3.2}else{let df=ta-cmpA;while(df>Math.PI)df-=Math.PI*2;while(df<-Math.PI)df+=Math.PI*2;const h=Math.min(dt,.033);cmpV+=(df*26-cmpV*5.2)*h;cmpA+=cmpV*h}
 const pulse=.5+.5*Math.sin(tm*4);
 g.save();g.globalAlpha=1;
 // корпус
 disc(g,cx,cy,r+2,'#05070a');disc(g,cx,cy,r+1,'#6a5428');disc(g,cx,cy,r,'#b89a58');disc(g,cx,cy,r-2,'#2a2218');disc(g,cx,cy,r-3,'#0f0d0b');
 g.globalAlpha=.55;disc(g,cx,cy,r-4,'#1a1511');g.globalAlpha=1;
 // риски
 for(let k=0;k<16;k++){const a=k*Math.PI/8,main=k%4==0,r1=r-3,r2=r-(main?7:5);g.strokeStyle=k==0?'#e0584a':main?'#e8d49a':'#7a6a46';g.lineWidth=1;g.beginPath();g.moveTo(cx+Math.sin(a)*r1,cy-Math.cos(a)*r1);g.lineTo(cx+Math.sin(a)*r2,cy-Math.cos(a)*r2);g.stroke()}
 // звезда ветров
 g.fillStyle='#3a3020';for(let k=0;k<4;k++){const a=k*Math.PI/2,b=a+Math.PI/4,c2=a-Math.PI/4;g.beginPath();g.moveTo(cx+Math.sin(a)*(r-8),cy-Math.cos(a)*(r-8));g.lineTo(cx+Math.sin(b)*4,cy-Math.cos(b)*4);g.lineTo(cx+Math.sin(c2)*4,cy-Math.cos(c2)*4);g.closePath();g.fill()}
 // стрелка
 g.translate(cx,cy);g.rotate(cmpA+(arr?0:Math.sin(tm*2.3)*.035));
 g.fillStyle='#000a';g.beginPath();g.moveTo(1,-r+6);g.lineTo(4,2);g.lineTo(-2,2);g.closePath();g.fill();
 g.fillStyle=arr?(pulse>.5?'#fff4b0':'#ffd860'):'#f0c04a';g.beginPath();g.moveTo(0,-(r-5));g.lineTo(3.5,1);g.lineTo(-3.5,1);g.closePath();g.fill();
 g.fillStyle='#fff3c0';g.beginPath();g.moveTo(0,-(r-5));g.lineTo(0,1);g.lineTo(-3.5,1);g.closePath();g.fill();
 g.fillStyle='#7a2a2e';g.beginPath();g.moveTo(0,r-8);g.lineTo(2.5,1);g.lineTo(-2.5,1);g.closePath();g.fill();

 g.restore();
 disc(g,cx,cy,2,'#e8d49a');disc(g,cx,cy,1,'#2a2218');
 if(arr){g.globalAlpha=.25+.35*pulse;disc(g,cx,cy,r+3,'#ffe080');g.globalAlpha=1}
 // буквы сторон света
 g.font='bold 4.5px monospace';
 tx('С',cx,cy-r+8,'#e0584a','center');tx('Ю',cx,cy+r-3,'#c8b88a','center');tx('З',cx-r+4.5,cy+2,'#c8b88a','center');tx('В',cx+r-4.5,cy+2,'#c8b88a','center');
 // подпись: куда идти
 g.font='bold 5.5px monospace';
 const dn=CMP_N[((Math.round(ta/(Math.PI/4))%8)+8)%8];
 tplate(arr?'ЦЕЛЬ ЗДЕСЬ':(v.far||d<1?dn:dn+' · '+Math.round(d/T)+' кл.'),W-5,cy+r+11,arr?'#ffe080':'#e8d49a','right');
 g.font='bold 8px monospace'}

function hud(){g.font='bold 8px monospace';
 const bw=Math.min(96,38+P.mhp*3),dtt=Math.min(.1,Math.max(0,tm-htl));htl=tm;if(ht<P.hp)ht=P.hp;else if(ht>P.hp)ht=Math.max(P.hp,ht-dtt*3);
 const iw=bw-2,fw=Math.round(iw*P.hp/P.mhp),tw=Math.round(iw*ht/P.mhp),ox=P.iv>.95&&P.hp>0?Math.round(Math.sin(tm*90)):0,low=P.hp<=P.mhp*.34;
 g.save();g.translate(ox,0);
 R(g,7,5,bw,11,'#07090d');R(g,6,6,bw+2,9,'#07090d');
 R(g,8,6,bw-2,9,low&&Math.floor(tm*4)%2?'#d05058':'#c8a85e');R(g,7,7,bw,7,low&&Math.floor(tm*4)%2?'#d05058':'#c8a85e');
 R(g,8,7,iw,7,'#2a0c14');
 if(tw>fw)R(g,8+fw,7,tw-fw,7,'#f6dca8');
 if(fw>0){R(g,8,7,fw,1,'#ff8f99');R(g,8,8,fw,2,'#f0414f');R(g,8,10,fw,2,'#cf2a3c');R(g,8,12,fw,2,'#8e1a2c');if(fw>4)R(g,10,8,Math.min(fw-3,7),1,'#ffd6da');
  if(low){g.globalAlpha=.18+.22*Math.sin(tm*8);R(g,8,7,fw,7,'#fff');g.globalAlpha=1}}
 for(let k=1;k<P.mhp/2;k++)R(g,8+Math.round(iw*k*2/P.mhp),7,1,7,'#0000004d');
 R(g,8,7,iw,1,'#ffffff1c');R(g,7,14,bw,1,'#8a6e36');
 g.restore();
 plate(2,2,Math.max(62,bw+14),45,.5);R(g,7,18,3,1,'#c8a060');R(g,7,19,3,2,'#cfe0ea');R(g,5,21,7,5,'#d83a6a');R(g,6,22,2,2,'#ff9ab8');R(g,5,25,7,1,'#9a2448');tx('×'+inv.potion,14,26,'#ffb0c0');tx('◎'+inv.coin,32,26,'#f0d060');if(inv.key)tx('⚷',62,26,'#f0d060');
 tx('Ур.'+lv,5,38,'#b8ecff');R(g,28,31,30,4,'#000');R(g,29,32,28*Math.min(1,xp/(lv*12)),2,'#60c0ff');
 let q='';{const o=loc>=7?OBJ():q;if(o)tplate(o,W-5,12,'#fff0b0','right')}
 if(loc>=7&&S=='play')drawCompass(cmpDt);
 const b=en.find(e=>e.t=='boss');if(b){R(g,70,176,180,6,'#000');R(g,71,177,178*b.hp/b.mhp,4,'#a040e0');tx('ЛЕСНОЙ СТРАЖ',W/2,172,'#d0a0ff','center')}
 if(ban>0){g.globalAlpha=Math.min(1,ban);g.font='bold 14px monospace';tx(LOC[loc].n,W/2,50,'#f0e8c0','center');g.font='bold 8px monospace';if(window.SCN&&SCN.sub[loc])tx(SCN.sub[loc],W/2,63,'#b8b8a0','center');g.globalAlpha=1}
 if(tt>0)tplate(toast,W/2,H-76,'#fff','center');
 drawDE();rbdFx();if(dlg)drawDlg();
 if(S=='inv'){tdim();g.fillStyle='rgba(0,0,0,.7)';g.fillRect(0,0,W,H);R(g,60,30,200,130,'#1a2030');R(g,61,31,198,128,'#e8e0c8');R(g,62,32,196,126,'#1a2030');tx('СУМКА',W/2,48,'#f0d070','center');let y=66;for(const k in ITEM)if(inv[k]>0){tx(ITEM[k]+(k=='potion'||k=='coin'?' ×'+inv[k]:''),76,y,'#fff');y+=12}tx('Здоровье: '+P.hp+'/'+P.mhp+'   Урон меча: '+P.dmg,76,124,'#e0ecd4');tx('Уровень: '+lv+'   Опыт: '+xp+'/'+lv*12,76,136,'#a0e0ff');tx('Q/Пробел — выпить зелье · I — закрыть',W/2,152,'#c4d2da','center')}
 if(S=='dead'){tdim();const a=Math.min(1,deadT/1.2);g.fillStyle='rgba(8,0,4,'+(.74*a).toFixed(2)+')';g.fillRect(0,0,W,H);deadSil(a);g.globalAlpha=a;g.font='bold 22px monospace';tx('GAME OVER',W/2,84,'#c8383e','center');g.font='bold 8px monospace';if(deadT>1.4){const bl=Math.floor(tm*2)%2;tx(hasSave()?'[Пробел / нажать] Загрузить сохранение':'[Пробел / нажать] Начать заново',W/2,112,bl?'#fff':'#c8c8c0','center');if(hasSave()&&!TCH())tx('[N] Начать заново',W/2,126,'#b0b0a8','center')}g.globalAlpha=1}
 if(S=='end'){const a=Math.min(1,tn/2);tdim();g.globalAlpha=a;g.fillStyle='#05080a';g.fillRect(0,0,W,H);const EC=fl&&fl.rec;g.font='bold 16px monospace';tx(EC?'ГЛАВА I ЗАВЕРШЕНА':'ПОКОЙ',W/2,56,'#e8d890','center');g.font='bold 8px monospace';(EC?['Леон не вернулся. Его имя стёрто из камня и из памяти.','Исчезновения начались задолго до войны,','а Серый Брод — лишь одна из многих дверей.','Кто держит их с той стороны, пока неизвестно.','','Эйдан и Астера идут дальше.','КОНЕЦ ПЕРВОЙ ЧАСТИ  ·  Продолжение следует']:['Эйдан опускает клинок. Тень Стража тает, и под рогами','проступает лицо наставника — Олвина.','«Ты помнишь моё имя... значит, Ветвь жива».','Лес Тихих Корней вздыхает, туман расходится,','и впервые за много лет сквозь кроны падает свет.','','КОНЕЦ  ·  Спасибо за игру!']).forEach((l,i)=>tx(l,W/2,84+i*11,i==6?'#f0d070':'#c8d4c0','center'));if(tn>3)tx('Нажми, чтобы вернуться в меню',W/2,176,'#c0ceb4','center');g.globalAlpha=1}}
/* ---------- запуск ---------- */
const TC={},ck=(L,i)=>L.tsh||('i'+i);
tr=LOC.map((L,i)=>{const q='t'+ck(L,i);return TC[q]||(TC[q]=KS[i].map((k,v)=>ftree(L.c.tl,i*9+v*5+1,k,1)))});FS=LOC.map((L,i)=>{const q='f'+ck(L,i);return TC[q]||(TC[q]={s:KS[i].map((k,v)=>dark(ftree(L.c.tl,i*9+v*5+2,k,.75))),m:tr[i],b:KS[i].map((k,v)=>ftree(L.c.tl,i*9+v*5+3,k,k==10?1:1.2))})});
bu=LOC.map(L=>bush(L.c.tl));rk=LOC.map(L=>rock(L.c.s));wl=LOC.map(L=>wall(L.c.s));pl=LOC.map(L=>pillar(L.c.s));gt=LOC.map(L=>gate(L.c.s));
hs={hut:house('hut'),ruin:house('ruin'),forge:house('forge'),tent:house('tent'),burnt:house('burnt'),tentb:house('tentb')};
fl={};P={x:150,y:100,d:0,hp:6,mhp:6,dmg:1,atk:0,cd:0,iv:0,t:0,mv:0,kx:0,ky:0,kb:0,rl:0,rd:[0,1]};inv={potion:0,key:0,amulet:0,coin:0};kills={slime:0,wolf:0};build(0);
function TCH(){return matchMedia('(pointer:coarse)').matches}
(function(){
const mn=document.getElementById('mn');let key='',cf=null,cft=0;
function items(){
 if(S=='title'){const hs=hasSave();return hs?[['ПРОДОЛЖИТЬ','#4a7a4a',()=>loadGame()],['НОВАЯ ИГРА','#8a5a3a',()=>newGame(),1]]:[['НАЧАТЬ ИГРУ','#4a7a4a',()=>newGame()]]}
 if(S=='pause')return [['ПРОДОЛЖИТЬ','#4a7a4a',()=>{S='play'}],['ЗВУК: '+(mute?'ВЫКЛ':'ВКЛ'),'#3f7a98',()=>{mute=!mute;toast=mute?'Звук выключен':'Звук включён';tt=1.5}],['НОВАЯ ИГРА','#8a5a3a',()=>newGame(),1],['ГЛАВНОЕ МЕНЮ','#5a5a7a',()=>{try{sv()}catch(e){}S='title'}]];
 return null}
function build(it){mn.innerHTML='';it.forEach((q,i)=>{const d=document.createElement('div');d.className='tb';d.dataset.i=i;const lab=(q[3]&&cf===i)?'ТОЧНО? ЕЩЁ РАЗ':q[0];d.innerHTML='<div class="f" style="--c:'+(q[3]&&cf===i?'#b8433a':q[1])+'">'+lab+'</div>';
 d.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();AU();
  if(q[3]&&(S=='pause'||hasSave())){if(cf!==i){cf=i;cft=performance.now()+3000;key='';return}}
  cf=null;q[2]();key=''});mn.appendChild(d)})}
function lay(){const it=items();if(!it||!(TCH()||S=='title'&&false)){mn.style.display='none';key='';return}
 if(cf!==null&&performance.now()>cft){cf=null;key=''}
 const k=S+'|'+(S=='title'?hasSave():mute)+'|'+cf;if(k!==key){key=k;build(it)}
 const r=cv.getBoundingClientRect(),s=r.width/W;mn.style.cssText='display:block;left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;--s:'+s+';--n:'+Math.max(2,Math.round(s*1.5))+'px';
 const bw=150*s,bh=20*s,gap=6*s,y0=(S=='title'?(it.length>1?104:116):(it.length>3?56:60))*s;
 [...mn.children].forEach((d,i)=>{d.style.width=bw+'px';d.style.height=bh+'px';d.style.marginLeft=-bw/2+'px';d.style.top=(y0+i*(bh+gap))+'px'})}
setInterval(lay,100);
})();
cv.addEventListener('pointerdown',()=>{AU();if(S=='title'||S=='dead'||S=='end')PR.Space=1;else if(dlg)PR.Space=1});
function rs(){const t=matchMedia('(pointer:coarse)').matches;document.getElementById('ctl').style.display=t?'block':'none';const aw=innerWidth,ah=innerHeight-(t&&innerHeight>innerWidth?176:0);let s=Math.min(aw/W,ah/H);if(s>=2)s=Math.floor(s);cv.style.width=W*s+'px';cv.style.height=H*s+'px';const dp=Math.min(3,window.devicePixelRatio||1),cw=W*s,ch=H*s;tcv.width=Math.round(cw*dp);tcv.height=Math.round(ch*dp);tcv.style.width=cw+'px';tcv.style.height=ch+'px';const rc=cv.getBoundingClientRect();tcv.style.left=rc.left+'px';tcv.style.top=rc.top+'px'}
addEventListener('resize',rs);rs();
let ctlHid=false;const ctlEl=document.getElementById('ctl');
function ctlSync(){const h=!!(dlg||chm);if(h===ctlHid)return;ctlHid=h;ctlEl.classList.toggle('hid',h);if(h){try{jsReset()}catch(_){}document.querySelectorAll('.b').forEach(b=>{K[b.dataset.k]=0;b.classList.remove('on')})}}
/* ---------- читаемые объекты, силуэт на экране Game Over ---------- */
function readRd(q,k){if(q.fn){q.fn(q,k);return}const key='rd'+loc+'_'+k;if(!fl[key]){fl[key]=1;fl.nn=(fl.nn||0)+1}say(q.t.slice(),sv)}
function dRd(r){const x=r.x*T,y=r.y*T+15,k=r.k;R(g,x+2,y-1,12,2,'#0004');
 if(k=='tome'){R(g,x+4,y-8,8,8,'#4a4a54');R(g,x+4,y-8,8,1,'#8a8a94');R(g,x+1,y-13,14,6,'#d8cfa8');R(g,x+1,y-13,14,1,'#fff');R(g,x+8,y-13,1,6,'#8a7a58');const a=.5+.5*Math.sin(tm*2.5);g.globalAlpha=.3+.5*a;R(g,x+5,y-16,6,2,'#8ad0ff');R(g,x+7,y-19,2,2,'#cfeaff');g.globalAlpha=1}
 else if(k=='axe'){R(g,x+3,y-3,10,2,'#6a4a2a');R(g,x+3,y-3,10,1,'#8a6234');R(g,x+9,y-7,5,6,'#9aa0a8');R(g,x+9,y-7,5,1,'#d8dce4');R(g,x+13,y-6,1,4,'#5a6068')}
 else if(k=='sign'){R(g,x+7,y-9,2,9,'#4a3020');R(g,x+2,y-15,12,7,'#8a6a40');R(g,x+2,y-15,12,1,'#b08a56');R(g,x+4,y-12,8,1,'#3a2a18');R(g,x+4,y-10,6,1,'#3a2a18')}
 else if(k=='note'){R(g,x+3,y-6,10,6,'#d8cfa8');R(g,x+3,y-6,10,1,'#f0e8c8');R(g,x+5,y-4,6,1,'#7a6a48');R(g,x+5,y-2,4,1,'#7a6a48');if(Math.floor(tm*2)%4==0)R(g,x+12,y-8,2,2,'#fff')}
 else if(k=='grave'){R(g,x+3,y-5,10,5,'#5a4a34');R(g,x+7,y-13,2,9,'#8a7a5a');R(g,x+4,y-11,8,2,'#8a7a5a')}
 else if(k=='rune'){R(g,x+2,y-4,12,4,'#5a6a6a');R(g,x+2,y-4,12,1,'#8a9a9a');const a=.5+.5*Math.sin(tm*2+r.x);g.globalAlpha=.4+.5*a;R(g,x+6,y-3,4,2,'#8ad0ff');g.globalAlpha=1}
 else if(k=='corpse'){R(g,x,y-1,15,2,'#0005');R(g,x+2,y-5,9,4,'#4a5668');R(g,x+2,y-5,9,1,'#6a7688');R(g,x+3,y-4,5,3,'#6a2e2e');R(g,x+0,y-4,3,2,'#34343a');R(g,x+11,y-7,4,4,'#c89c78');R(g,x+11,y-8,4,2,'#7a7e84');R(g,x+12,y-6,1,1,'#2a2018');R(g,x-1,y-2,7,1,'#aab0b6');R(g,x-2,y-3,1,3,'#6a4a2a');if(Math.floor(tm*2)%4==1)R(g,x+9,y-10,2,2,'#fff')}
 else if(k=='tracks'){for(let i=0;i<14;i++){R(g,x+1+i,y-4-((i>>2)&1),1,1,'#1a120c');R(g,x+1+i,y-10-((i>>2)&1),1,1,'#1a120c');if(i%3==0){R(g,x+1+i,y-5-((i>>2)&1),1,1,'#4a3a28');R(g,x+1+i,y-11-((i>>2)&1),1,1,'#4a3a28')}}if(Math.floor(tm*2)%4==2)R(g,x+7,y-14,2,2,'#fff')}
 else if(k=='letter'){R(g,x+2,y-7,12,7,'#e8dcc0');R(g,x+2,y-7,12,1,'#fff6dc');R(g,x+3,y-6,10,1,'#b8a888');R(g,x+4,y-5,8,1,'#c8b898');R(g,x+5,y-4,6,1,'#d8c8a8');R(g,x+7,y-5,2,2,'#a83a3a');if(Math.floor(tm*2)%4==0)R(g,x+12,y-10,2,2,'#fff')}
 else{R(g,x+3,y-15,10,15,'#7a8484');R(g,x+3,y-15,10,2,'#a0aaa8');R(g,x+3,y-15,2,15,'#98a2a0');R(g,x+11,y-13,2,13,'#566060');R(g,x+6,y-10,4,1,'#3a4444');R(g,x+6,y-7,4,1,'#3a4444')}}
function deadSil(a){g.save();g.globalAlpha=a*(.075+.03*Math.sin(tm*1.3));const cx=252,cy=104,c='#c8d0e8';
 ell(cx,cy-34,7,8,c);R(g,cx-10,cy-36,3,48,c);R(g,cx+7,cy-36,3,48,c);ell(cx,cy-26,10,6,c);R(g,cx-8,cy-24,16,44,c);R(g,cx-14,cy-20,6,34,c);R(g,cx+8,cy-20,6,34,c);g.restore()}
let last=performance.now();function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;cmpDt=dt;try{update(dt);draw()}catch(e){console.error(e)}for(const k in PR)delete PR[k];ctlSync();requestAnimationFrame(loop)}requestAnimationFrame(loop);
