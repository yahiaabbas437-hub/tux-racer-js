window.addEventListener('error',function(e){var r=document.getElementById('reply');if(r)r.textContent='⚠️ '+e.message});
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=960,H=540,HOR=202;
const el=id=>document.getElementById(id);
const envs=[
{name:'🌃 طوكيو النيون • TOKYO NEON',sky:['#12002e','#5b21b6','#ec4899'],sun:'#fde68a',ground:'#160b38',road:'#1f2438',road2:'#252b45',edge:'#22d3ee',edge2:'#f472b6',mtn:'#2e1065'},
{name:'🌅 صحراء الغروب • DESERT SUNSET',sky:['#2b1055','#b45309','#f97316'],sun:'#fff7ad',ground:'#7c2d12',road:'#292524',road2:'#33302e',edge:'#facc15',edge2:'#fb7185',mtn:'#581c87'},
{name:'🌌 الشفق القطبي • AURORA ALPS',sky:['#02131f','#064e3b','#0ea5e9'],sun:'#ecfeff',ground:'#dbeafe',road:'#1e293b',road2:'#27364a',edge:'#4ade80',edge2:'#22d3ee',mtn:'#0f3b57'},
{name:'🌊 ساحل المحيط • OCEAN COAST',sky:['#082f49','#0369a1','#38bdf8'],sun:'#fef08a',ground:'#0e7490',road:'#1f2937',road2:'#283548',edge:'#fde047',edge2:'#34d399',mtn:'#155e75'}];
const comments=[['انطلاقة نارية من كاقوزا!','KAQOZA launches into the neon night!'],['تجاوز رائع على المنعطف!','What an overtake through the corner!'],['السرعة ترتفع والجمهور يشتعل!','The speed climbs and the crowd goes wild!'],['من مدينة إلى مدينة حول العالم!','City to city, racing around the world!'],['قيادة ذاتية ناعمة بلا توقف!','Smooth self-driving, non-stop action!'],['النيون يلمع وكاقوزا في الصدارة!','Neon lights, KAQOZA in front!']];
const replies=['💬 أهلاً بكم! اكتبوا بلدكم في الشات 🌍','💬 الشات للتعليق فقط، والسيارة تقود نفسها 🚗✨','💬 من أي مدينة تتابعوننا الليلة؟','💬 شكراً لدعمكم يا أبطال كاقوزا ❤️','💬 اكتبوا: كاقوزا! إذا أعجبكم السباق 🏁','💬 الصوت والموسيقى معنا، والحماس عليكم 🎧🔥'];
const rivals=[];for(let i=0;i<9;i++)rivals.push({z:.38+i*.09,lane:[-.55,0,.55][i%3],col:['#ef4444','#f59e0b','#22c55e','#3b82f6','#e879f9','#f8fafc'][i%6],sp:.75+((i*37)%40)/100});
const stars=[];for(let i=0;i<110;i++)stars.push([(i*173)%W,(i*97)%185,1+(i%3)]);
let start=performance.now(),last=start,dist=0,frames=0,fps=60,fpsT=start,overtakes=0,hudT=0;
function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function trap(cx1,w1,y1,cx2,w2,y2,col){g.fillStyle=col;g.beginPath();g.moveTo(cx1-w1/2,y1);g.lineTo(cx1+w1/2,y1);g.lineTo(cx2+w2/2,y2);g.lineTo(cx2-w2/2,y2);g.closePath();g.fill()}
function roadC(t,time){return W/2+Math.sin(dist*.0016+t*2.4)*230*(1-t)*(1-t)+Math.sin(time*.55)*34*t}
function roadW(t){return 26+900*Math.pow(t,1.75)}
function car(cx,cy,w,col,player,tilt,flame){const h=w*.42;g.save();g.translate(cx,cy);g.rotate(tilt||0);
g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.ellipse(0,h*.48,w*.52,h*.16,0,0,7);g.fill();
if(player&&flame>0){for(const s of[-1,1]){g.fillStyle=s<0?'#22d3ee':'#f472b6';g.beginPath();g.moveTo(s*w*.22,h*.34);g.lineTo(s*w*.30,h*.34+h*(.35+flame*.25));g.lineTo(s*w*.13,h*.34);g.closePath();g.fill()}}
g.fillStyle='#0b0b14';for(const s of[-1,1]){rr(s*w*.50-w*.09,-h*.02,w*.18,h*.50,w*.05);g.fill()}
g.fillStyle=col;rr(-w/2,-h*.38,w,h*.78,w*.13);g.fill();
g.fillStyle='rgba(255,255,255,.28)';rr(-w*.46,-h*.38,w*.92,h*.16,w*.08);g.fill();
g.fillStyle='#111827';rr(-w*.34,-h*.72,w*.68,h*.48,w*.12);g.fill();
g.fillStyle='#7dd3fc';rr(-w*.28,-h*.66,w*.56,h*.30,w*.08);g.fill();
g.fillStyle='#0f172a';rr(-w*.46,-h*.70,w*.92,h*.13,w*.05);g.fill();
g.fillStyle=col;for(const s of[-1,1]){g.fillRect(s*w*.36-w*.035,-h*.66,w*.07,h*.30)}
g.fillStyle='#fff';g.font='900 '+Math.max(9,w*.13)+'px Arial';g.textAlign='center';if(player)g.fillText('KAQOZA',0,h*.10);
g.fillStyle='#ff1744';g.shadowColor='#ff1744';g.shadowBlur=player?22:8;for(const s of[-1,1]){rr(s*w*.38-w*.15,-h*.12,w*.30,h*.13,w*.05);g.fill()}g.shadowBlur=0;
g.fillStyle='#111';for(const s of[-1,1]){g.beginPath();g.arc(s*w*.22,h*.34,w*.055,0,7);g.fill()}
g.restore()}
function draw(now){
const dt=Math.min(.033,Math.max(.001,(now-last)/1000));last=now;const time=(now-start)/1000;
const boost=.5+.5*Math.sin(time*.7);const kmh=Math.round(226+boost*72+Math.sin(time*2.3)*8);
dist+=dt*(260+boost*190);
const env=envs[Math.floor(time/18)%envs.length];
let gr=g.createLinearGradient(0,0,0,HOR+30);gr.addColorStop(0,env.sky[0]);gr.addColorStop(.62,env.sky[1]);gr.addColorStop(1,env.sky[2]);g.fillStyle=gr;g.fillRect(0,0,W,HOR+2);
g.fillStyle='rgba(255,255,255,.9)';for(const s of stars){g.globalAlpha=.35+.65*Math.abs(Math.sin(time+s[0]));g.fillRect(((s[0]-dist*.012)%W+W)%W,s[1],s[2],s[2])}g.globalAlpha=1;
const sx=W*.72+Math.sin(time*.12)*45,sy=92;g.fillStyle=env.sun;g.shadowColor=env.sun;g.shadowBlur=45;g.beginPath();g.arc(sx,sy,46,0,7);g.fill();g.shadowBlur=0;
g.fillStyle=env.mtn;g.beginPath();g.moveTo(0,HOR);for(let i=0;i<=12;i++){g.lineTo(i*W/12,HOR-38-((i*53)%78)-Math.sin(i*1.7+dist*.0007)*16)}g.lineTo(W,HOR);g.closePath();g.fill();
g.fillStyle='rgba(5,0,25,.72)';for(let i=0;i<28;i++){const bw=26+(i*29)%42,bh=24+(i*47)%82,bx=((i*83-dist*.05)%(W+80)+(W+80))%(W+80)-40;g.fillRect(bx,HOR-bh,bw,bh);g.fillStyle='rgba(253,224,71,.9)';for(let j=0;j<5;j++)if((i+j)%2)g.fillRect(bx+5+(j*11)%Math.max(8,bw-10),HOR-bh+8+j*13,4,5);g.fillStyle='rgba(5,0,25,.72)'}
g.fillStyle=env.ground;g.fillRect(0,HOR,W,H-HOR);
const N=64,phase=Math.floor(dist/72);
for(let i=0;i<N;i++){const t0=i/N,t1=(i+1)/N,y0=HOR+(H-HOR)*Math.pow(t0,2.05),y1=HOR+(H-HOR)*Math.pow(t1,2.05)+1,c0=roadC(t0,time),c1=roadC(t1,time),w0=roadW(t0),w1=roadW(t1),alt=((i+phase)%2===0);
trap(c0,w0*1.13,y0,c1,w1*1.13,y1,alt?env.edge:env.edge2);
trap(c0,w0,y0,c1,w1,y1,alt?env.road:env.road2);
if(alt){for(const lane of[-.25,0,.25])trap(c0+lane*w0,Math.max(2,w0*.018),y0,c1+lane*w1,Math.max(3,w1*.018),y1,lane===0?'#fef08a':'#e0f2fe')}
if(t1>.16&&((i+phase)%7===0)){for(const s of[-1,1]){const px=c1+s*w1*.66,ph=105*t1;g.fillStyle=s<0?env.edge:env.edge2;g.shadowColor=g.fillStyle;g.shadowBlur=12;g.fillRect(px-3*t1,y1-ph,6*t1,ph);g.beginPath();g.arc(px,y1-ph,9*t1,0,7);g.fill();g.shadowBlur=0}}}
rivals.sort((a,b)=>b.z-a.z);
for(const r of rivals){r.z-=dt*.16*r.sp*(0.75+boost*.55);if(r.z<.06){r.z=1+Math.random()*.35;r.lane=[-.55,0,.55][Math.floor(Math.random()*3)];overtakes++}
const t=1-Math.max(0,r.z);if(t>0&&t<1){const y=HOR+(H-HOR)*Math.pow(t,2.05),x=roadC(t,time)+r.lane*roadW(t)*.34,w=12+165*Math.pow(t,2.35);car(x,y-w*.10,w,r.col,false,Math.sin(time*2+r.lane*5)*.02,0)}}
g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=3;for(let i=0;i<18;i++){const yy=(i*67+dist*2.2)%H,xx=(i*211)%W,len=28+(i%5)*14;g.beginPath();g.moveTo(xx,yy);g.lineTo(xx-len,yy+8);g.stroke()}
const px=W/2+Math.sin(time*.55)*150+Math.sin(time*1.65)*24,py=H-138+Math.sin(time*9)*3;
car(px,py,268,'#7c3aed',true,Math.cos(time*.55)*.055,.55+.45*Math.sin(time*17));
frames++;if(now-fpsT>=1000){fps=frames;frames=0;fpsT=now}
if(now-hudT>240){hudT=now;el('fps').textContent=fps+' FPS';el('speed').textContent=kmh+' km/h';el('pos').textContent='P'+Math.max(1,12-(overtakes%12))+' • LAP '+(1+Math.floor(time/45))+' • OVERTAKES '+overtakes;el('env').textContent=env.name;const cm=comments[Math.floor(time/4)%comments.length];el('comment').innerHTML=cm[0]+'<small>'+cm[1]+' • '+fps+' FPS • '+kmh+' km/h</small>';el('reply').textContent=replies[Math.floor(time/7)%replies.length]}}
draw(performance.now());
setInterval(function(){draw(performance.now())},16);
let audio=null,note=0;function music(){try{if(!audio){audio=new(window.AudioContext||window.webkitAudioContext)();const gain=audio.createGain();gain.gain.value=.025;gain.connect(audio.destination);setInterval(()=>{if(!audio||audio.state!=='running')return;const o=audio.createOscillator(),gn=audio.createGain();o.type='triangle';o.frequency.value=[220,261.6,329.6,392,523.3,392][note++%6];gn.gain.setValueAtTime(.7,audio.currentTime);gn.gain.exponentialRampToValueAtTime(.01,audio.currentTime+.34);o.connect(gn);gn.connect(gain);o.start();o.stop(audio.currentTime+.36)},360)}if(audio.state==='suspended')audio.resume()}catch(e){}}
addEventListener('pointerdown',music);addEventListener('keydown',music);setInterval(music,5000);music();
