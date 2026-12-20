export function drawCovers(){
const out={},canvas=document.createElement('canvas'),g=canvas.getContext('2d')
let seed=81,W,H
function rng(){seed=seed*16807%2147483647;return seed/2147483647}
const r=n=>Math.floor(n*rng()), pick=a=>a[r(a.length)], round=Math.round
function size(w=180,h=104){canvas.width=W=w;canvas.height=H=h;g.imageSmoothingEnabled=false}
function save(id){out[id]=canvas.toDataURL()}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))}
function sky(...colors){const l=g.createLinearGradient(0,0,0,H);colors.forEach((c,i)=>l.addColorStop(i/(colors.length-1),c));box(0,0,W,H,l)}
function glow(x,y,s,c){const l=g.createRadialGradient(x,y,0,x,y,s);l.addColorStop(0,c);l.addColorStop(1,c.slice(0,7)+'00');box(x-s,y-s,s*2,s*2,l)}
function disk(x,y,s,c,b=s){for(let i=-b;i<=b;i++){let a=round(s*Math.sqrt(1-(i/b)**2));box(x-a,y+i,a*2+1,1,c)}}
function line(x,y,u,v,c,t=1){const n=Math.max(Math.abs(u-x),Math.abs(v-y),1);for(let i=0;i<=n;i++)box(x+i*(u-x)/n,y+i*(v-y)/n,t,t,c)}
function star(x,y,c='#fff',n=2){box(x-n,y,n*2+1,1,c);box(x,y-n,1,n*2+1,c)}
function stars(n){for(let i=0;i<n;i++)star(r(W),r(H*.76),pick(['#fff9','#ffffff','#fff5','#ffdfcc']),r(12)?0:r(2)+1)}
function mountain(y,a,c,offset){let j=0;for(let x=0;x<W;x++){j=(j+rng()*2-1)*.94;let top=y+a*(Math.sin(x*.045+offset)+.36*Math.sin(x*.114+offset)+.25*Math.cos(x*.18))+j;box(x,top,1,H,c)}}
function sprite(x,y,rows,p,s=1){rows.forEach((row,i)=>[...row].forEach((k,j)=>{if(p[k])box(x+j*s,y+i*s,s,s,p[k])}))}
function clouds(y,c,n){for(let i=0;i<n;i++){let x=r(W),v=r(y);box(x,v,8+r(36),1,c);for(let j=0;j<4;j++)disk(x+r(25),v-1,3+r(12),c,r(3)+1)}}
function tower(x,y,w,f,c,roof,light){
 line(x,y-w,x,y,c);box(x-1,y-w+5,3,2,roof)
 for(let i=0;i<f;i++){
 const a=round(w+i*w*.18),h=round(a*.45)
 box(x-a*.6,y+h,a*1.2,h+5,c)
 for(let j=-a*.5;j<a*.55;j+=3)if(r(4))box(x+j,y+h+1,2,round(h*.6),pick(light))
 for(let j=-a;j<=a;j++){
 const t=Math.abs(j)/a,k=h*(1-(1-t)**3)-Math.max(0,(t-.8)*a*.7)
 box(x+j,y+k,1,h-k+2,roof)
 if(j%3===0)box(x+j,y+k,1,2,c)
 }
 y+=2*h
 }
 box(x-w*.65,y,w*1.3,H,roof)
}
size(600,172)
sky('#251454','#6432a7','#bc5bca','#fc96c1','#ffb684','#532979')
glow(413,71,128,'#ff9fa9ea');stars(340)
for(let i=0;i<6;i++){let x=200+r(380),y=8+r(46);line(x,y,x+14,y-6,'#ffe9fe55');line(x,y,x+3,y-1,'#fff8')}
clouds(110,'#ffa0ce23',42)
glow(409,70,73,'#fff3ddd9');disk(409,70,45,'#ffddb6');disk(409,68,44,'#fff2d6')
for(let i=0;i<60;i++){let x=370+r(78),y=30+r(78);if(Math.hypot(x-409,y-68)<36)disk(x,y,1+r(6),'#ffd5b54a',1+r(3))}
for(let i=0;i<54;i++)box(216+r(365),65+r(53),8+r(52),1+r(2),'#ffd3bc66')
mountain(107,10,'#bd68ae',1);mountain(117,13,'#9252a5',3)
tower(355,85,9,4,'#a155a4','#955197',['#ffcab0','#fb918a'])
tower(460,79,10,5,'#9a4890','#873f87',['#ffcf98','#ffac94'])
mountain(130,10,'#66368d',1)
for(let i=0;i<78;i++)tower(200+r(410),115+r(32),5+r(6),1,'#783f83','#582c79',['#ffbe86','#fb7395','#944b86'])
tower(305,57,17,5,'#743979','#452170',['#ffb778','#ff9780','#a84670'])
tower(499,53,17,6,'#692760','#401e63',['#ff966a','#f47775','#d55b78'])
for(let i=0;i<60;i++)tower(160+r(440),133+r(29),7+r(9),1,'#472359','#311953',['#ff9875','#f06173','#88325d'])
tower(258,55,26,5,'#451946','#281445',['#fe8466','#f85267','#8a3461'])
tower(563,30,32,5,'#42143c','#230e34',['#fd7952','#e1495c','#782550'])
for(let i=0;i<20;i++){let x=225+r(370),y=126+r(38);glow(x,y,10,'#ff514475');box(x,y,2,4,'#ff9262')}
function branch(x,y,ang,len,s){
 const u=x+Math.cos(ang)*len,v=y+Math.sin(ang)*len
 line(x,y,u,v,'#200f36',s)
 if(s>1){branch(u,v,ang+rng()*.68,len*.76,s-1);branch(u,v,ang-.3-rng()*.7,len*.68,s-1)}
 else for(let j=0;j<36;j++){let a=u+r(26)-13,b=v+r(15)-6;box(a,b,r(5)+1,r(4)+1,pick(['#671346','#a42261','#3a123b','#cc2964','#fa5390']))}
}
branch(603,0,2.92,39,5);branch(600,93,4,39,4);branch(183,-12,.35,42,4)
for(let i=-141;i<174;i++){
 let top=126+Math.abs(i)*.24
 box(410+i,top,1,52,'#150e29');box(410+i,top,1,2,'#60306b')
 if(i%6===0)line(410+i,top,409+i*1.3,top+25,'#312052',2)
}
for(let i=0;i<4;i++)line(408,126+i*9,530,156+i*9,'#120d26',2)
line(397,94,448,66,'#210c30',3);line(424,78,444,67,'#952349',1)
line(406,96,370,120,'#56204f',3);line(406,95,369,119,'#fff4eb',2)
line(392,99,396,106,'#f78848',2)
const dark='#170e2d'
sprite(382,64,[
'...........dd...dd........',
'..........ddbddddd.dd.....',
'........dbbbbbdbdddd......',
'.......dbbbbbbbddddd......',
'.......dbdddddddddd.......',
'......drrrrrrrrrrrrrd.....',
'.......dwwwwwwdddddd......',
'.......dwwdwwddddddd......',
'........ddddddddddd.......',
'.........drrrrrrrrr.......',
'........rrrrrrrrrrrr......',
'........dbbbbddddddbd.....',
'.......dbbbddddddddbdd....',
'......dbbbddddddddddbdd...',
'.....dbbdddbddddddddddd...',
'.....drdddbdddddddd.rrd...',
'....dwwdddbdddddddd.ddd...',
'......dd.rrrrrrrrrrr......',
'........dbbbbbddddddd.....',
'.......dbbbbbddddddddd....',
'......dbbbbdddddddddddd...',
'.....dbbbbddddd.ddddddd...',
'....dbbbbddddd...ddddddd..',
'....dbbddddd......dddddd..',
'.....ddddd.........dddd...',
'....drrrd...........rrrd..',
'....dddd............ddddd.',
'...dddd..............dddd.',
'.dddddd..............ddddd',
'ddddddd..............ddddd'
],{d:dark,w:'#ffa970',b:'#372052',r:'#d12249'},2)
for(let i=0;i<85;i++){
 const t=i/85,x=416+i,y=82-26*t+6*Math.sin(t*7),w=round(9*(1-t)+2)
 box(x,y,1,w,'#b70b3a');box(x,y,1,w*.6,'#f52845');box(x,y,1,1,'#ff674b')
 box(x,y+w+5*Math.sin(t*10)+4,1,round(4*(1-t)),'#de123b')
}
for(let i=0;i<170;i++){let x=180+r(420),y=r(H);if(Math.abs(x-410)<32&&y>57)continue;let c=pick(['#ff618e','#ffc1ba','#ff5281','#ff959e']);box(x,y,2,1,c);if(r(3)===0)box(x+2,y-1,2,1,c)}
save('moon')
;(()=>{
const colors=['#ff3857','#6337b4','#00c7f2','#ffbd49','#56da94','#ff74c9']
function palm(x,y,s){
 let c='#1c113e'
 line(x,y,x+3,y+s*2,c,3)
 for(let i=0;i<10;i++){
 let a=i*.63
 for(let t=0;t<s;t++){
 let h=round(Math.sin(t/s*Math.PI)*s*.23*(r(3)?1:.6))
 box(x+t*Math.cos(a),y+t*Math.sin(a)*.78+t*t/s*.46,2,h+1,c)
 }
 }
}
size()
sky('#361874','#b42aa1','#ff6464','#ffad56','#512070')
stars(65);glow(89,46,46,'#ff862a');disk(89,46,27,'#ffeb84')
for(let i=0;i<7;i++)box(60,40+i*4,61,1+Math.floor(i*.45),'#ff7760')
mountain(56,7,'#a43175',0);mountain(61,8,'#542173',4)
for(let i=0;i<56;i++){
 let x=r(180),y=54+r(12)-Math.abs(x-90)*.24,w=4+r(9)
 box(x,y,w,38,'#321653');for(let j=0;j<7;j++)box(x+r(w),y+r(22),2,1,pick(['#fa398d','#ff9059','#9c308a']))
}
box(0,65,W,40,'#27143f')
for(let i=0;i<60;i++){let y=r(40);box(r(W),65+y,3+r(18),1,'#3f185e')}
for(const d of [-1,1]){
 for(let i=0;i<4;i++)palm(90+d*(82-i*14),17+i*13,26-i*6)
 line(90+d*10,66,90+d*90,91,'#ff4d9b',2);line(90+d*7,67,90+d*76,104,'#fea28e',2)
}
glow(90,84,46,'#e21276')
box(49,92,82,5,'#1a0a33')
sprite(50,54,[
'.......ccccccccccccc.....',
'......cpwwwwwwwwwwwpc....',
'.....cplllllhhhhhhhhpc...',
'....cpllllheeheeeeeehpc..',
'...cpphhheeeeeeeeeeehhpc.',
'.ccppppppppppppppppppppc.',
'cpppppppppppppppppppppppc',
'cdddddddddddddddddddddddc',
'cwrwrwrrrdddhhhddrrrwrwrc',
'crrrrrrrrddddddddrrrrrrrc',
'cpdddddddddddddddddddddpc',
'cppppppppplllllpppppppppc',
'cbbbbbbbbbhhhhhbbbbbbbbbc',
'cbbbcccccccccccccccccbbbc',
'cccc.................cccc'
],{c:'#150924',l:'#996cca',h:'#453488',e:'#1d1743',w:'#fff3af',p:'#fc2873',b:'#621545',d:'#311333',r:'#fe4433'},3)
for(let x of [60,113])glow(x,79,14,'#ff3643ba')
save('drive')
size()
sky('#289fea','#72e4fc','#fff9b2','#99db6e');clouds(47,'#fffde6',19)
mountain(55,11,'#4cbdb1',1);mountain(63,10,'#259885',4)
for(let i=0;i<70;i++)disk(r(180),60+r(26),r(11)+6,pick(['#76c344','#31964d','#508f42']))
box(0,78,180,28,'#8cde48')
for(let i=0;i<450;i++)box(r(180),76+r(30),1+r(5),2,pick(['#56b941','#b8ef4c','#fffa8f','#75cd35']))
for(let i=0;i<20;i++){let x=r(174),y=60+r(40);star(x,y,'white',2);box(x,y,2,2,'#ff970e')}
for(let x of [1,165]){
 box(x,4,11,70,'#644232');box(x+7,4,4,58,'#ae6941')
 for(let i=0;i<80;i++)disk(x+r(65)-30,r(45)-23,r(10)+2,pick(['#166348','#32964c','#54b735','#82d72f']))
}
function slime(x,y,s){
 disk(x,y+s*.66,s,'#41863a',6)
 disk(x,y,s,'#0e523b',round(s*.8));disk(x,y-1,s-2,'#1ab545',round(s*.8)-2);disk(x,y-5,s-4,'#78ee29',round(s*.68));disk(x,y-s*.35,s*.7,'#aafa34',round(s*.38))
 for(let i of [-1,1]){box(x+i*s*.34-2,y-4,4,9,'#18353b');box(x+i*s*.53-3,y+5,6,3,'#ff9174')}
 line(x-4,y+2,x-1,y+5,'#18353b',2);line(x+4,y+2,x+1,y+5,'#18353b',2)
 disk(x-s*.42,y-s*.48,4,'#fffeb1',2)
}
slime(128,70,16);slime(79,60,33)
line(78,36,78,22,'#265d2d',2);disk(68,22,10,'#178939',5);disk(88,18,9,'#2cae33',6);line(80,28,92,15,'#b1ed36',2)
star(39,41,'#fffcb7',4);star(128,27,'#ffffbb',3)
save('slime')
size()
sky('#090b32','#142385','#2663cb','#33e1fa')
stars(165);glow(89,66,64,'#00d6ff91')
disk(30,38,20,'#74efff');disk(24,36,22,'#2354b8')
for(let i=-36;i<36;i++)box(27+i,37-i*.3,1,3,'#a0a7ff')
for(let i=0;i<34;i++){let x=r(180),y=r(110);line(x,y,x+(x-90)*.12,y+(y-8)*.18,'#76caffaa')}
for(let i=0;i<12;i++){let x=r(180),y=r(110);if(Math.abs(x-90)<43)continue;let s=r(9)+3;disk(x,y,s,'#223574');disk(x+1,y-2,s-2,'#4e63aa');box(x-1,y,3,3,'#283876')}
for(let d of [-1,1]){
 line(89+d*33,55,89+d*33,4,'#5fcaff',2);box(88+d*33,11,4,17,'#ff2992');box(89+d*33,11,2,14,'#ffdbd9')
}
sprite(54,13,[
'...........ww...........', '..........wssw..........','..........wssw..........','.........wwssww.........','.........wsbbsw.........','........wwbddbww........','........wsdccdsw........','...r...wwsdccdsww...r...','...w..wwwsbddbswww..w...','..rw.wwwwssbbsswwww.wr..','..rwwwrwbwwsswwbwrwwwr..','.rrwwrsbbwwsswwbbsrwwrr.','.rwwrsbbsswrrwssbbsrwwr.','rwrsbbsswwwrrwwwssbbsrwr','rrsbdssbddbrrbddbssdbsrr','rsbd..b.cc.bbbcc.b..dbsr','rb.....ccc....ccc.....br','.......cwc....cwc.......','.......cwc....cwc.......','........c......c........'
],{r:'#ff425c',w:'#fffdef',s:'#9fc1f6',b:'#3661bd',d:'#1a214d',c:'#31e8ff'},3)
for(let x of [78,99]){glow(x,70,18,'#2ffeff');line(x,67,x,96,'#27d9ff',3);line(x,67,x,81,'white')}
save('orbit')
size()
sky('#602380','#e55398','#ffb066');stars(62);glow(90,54,74,'#ff947e')
function fruit(x,y,s){
 disk(x,y,s,'#881936');disk(x,y-2,s-2,'#ea2942');disk(x-4,y-6,s-6,'#ff533d');disk(x-s*.42,y-9,4,'#ffde97',3)
 line(x-1,y-s+5,x+3,y-s-6,'#592243',3);disk(x+10,y-s-3,7,'#65cb35',4)
}
for(let i=0;i<24;i++)star(r(W),r(H),'#ffedab',r(3)+1)
for(let i of [-1,1]){
 const x=91+i*26
 box(x-24,26,47,63,'#7d1a59');box(x-24,22,47,63,'#ffe79b');box(x-21,25,41,57,'#fff6cf')
 fruit(x,57,17)
}
for(let i of [0,1]){let x=i*158;fruit(x,98,23);disk(x+16,12,11,'#ffb01c');disk(x+11,10,4,'#ffe991')}
star(89,28,'white',6);star(139,80,'white',4);save('pairs')
size()
sky('#2ce1f7','#0863ae','#151854');stars(130)
for(let i=0;i<9;i++)line(i*22,0,i*22-47,95,'#beffff17',9)
for(let i=0;i<30;i++){let x=r(180),y=r(110);disk(x,y,3,'#c3ffff88');disk(x,y,2,'#459fcf')}
for(let i=0;i<60;i++){let x=r(180),h=r(42);line(x,108,x+r(14),100-h,pick(['#084077','#0095a6','#037b96']),3)}
sprite(43,23,['......oooooo......','....oorrrrrroo....','...orrrwwwoorro..o','..orrrrwwwoorrrooo','..owwwrrwwworrrooo','..owddwrrwworrrooo','..owddwrrwworrroo.','..orwwrrrwworrrooo','...orroorwworro.oo','....orrrwwwro....o','.....ooooooo......'],{o:'#442046',r:'#ff812c',w:'#fff3c4',d:'#251942'},5)
save('reef')
size()
sky('#281454','#672389','#202057');stars(65);glow(85,60,73,'#d935bc66')
for(let i=0;i<8;i++)for(let j=0;j<5;j++){
 if((i==3||i==4)&&j>1||r(13)===1)continue
 let x=i*23,y=7+j*11
 box(x,y,21,10,'#2a124f');box(x,y,21,8,colors[j]);box(x+1,y,19,2,'#fff7')
}
line(110,84,82,51,'#ffe7ac66',5);glow(82,52,20,'#ffac27');disk(82,52,6,'#fffce2')
box(87,89,58,8,'#e61a6e');box(89,88,54,4,'#ffa9bf');box(100,88,34,7,'#f2faff')
save('bounce')
size()
sky('#280e59','#5535a2','#bc779d');glow(90,52,63,'#ffb54077');stars(132)
mountain(92,9,'#401256',3);mountain(100,5,'#211037',1)
let prev
for(let [x,y] of [[16,65],[50,40],[91,58],[127,24],[154,39]]){
 if(prev)line(...prev,x,y,'#fff4ae',2)
 prev=[x,y];glow(x,y,19,'#ffb938');star(x,y,'#ffef8b',8);disk(x,y,4,'#fffadc')
}
glow(90,53,36,'#ffbb19')
sprite(54,17,['........yy........','.......ywwy.......','.......ywwy.......','......ywwwwy......','.....ywwwwwwy.....','yyyyyywwwwwwyyyyyy','ywwwwwwwwwwwwwwwwy','.ywwwwwwwwwwwwwwy.','..ywwwdwwwwdwwwy..','...ywwdwwwwdwwy...','....ywdwwwwdwy....','...ywwwwwwwwwwy...','...ywwwwwwwwwwy...','...ywwwyyyywwwy...','..ywwyy....yywwy..','..yyy........yyy..'],{y:'#ff9911',w:'#ffef67',d:'#581453'},4)
save('stars')
})()

return out}