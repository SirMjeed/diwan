/* خريطة الجريمة: شاشة كبيرة + 4 جوالات */
(()=>{
const QN=['الشمال','الشرق','الغرب','الجنوب'],CL=['#60a5fa','#f87171','#facc15','#4ade80'],TG=[1,5,12],PC=['#f472b6','#22d3ee','#a3e635','#fb923c'];
const N=[0,['الميناء',0,430,235],['الجسر',0,540,315],['المستودع',0,240,300],['المحطة',0,385,385],['البورصة',1,665,385],['السجل',1,735,530],['البرج',1,665,685],['الفندق',2,265,495],['المقهى',2,120,540],['النفق',2,155,690],['المحكمة',3,510,735],['الإذاعة',3,590,890],['السوق',3,420,890],['الحي القديم',3,305,790]];
const E='1-2,1-3,2-4,3-4,2-5,4-8,4-11,5-6,6-7,7-12,8-9,9-10,10-14,11-12,11-13,12-13,13-14,3-9,6-11'.split(',').map(e=>e.split('-').map(Number));
const DIE=['تتبّع','تشويش','إغلاق','انقلاب'];
const ALL=N.map((v,i)=>i).filter(Boolean),key=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b),adj=n=>E.filter(e=>e.includes(n)).map(e=>e[0]+e[1]-n);
const open=(n,cl)=>adj(n).filter(m=>!cl.includes(key(n,m)));
/* BFS: العقد على بعد خطوتين كحد أقصى بدون الخطوط المغلقة */
function within(from,cl,max=2){const d={[from]:0},q=[from];while(q.length){const a=q.shift();if(d[a]<max)for(const b of open(a,cl))if(d[b]==null){d[b]=d[a]+1;q.push(b)}}return d}
const shuffle=a=>[...a].sort(()=>Math.random()-.5),nm=n=>N[n][0];
function map(me,o={}){const cl=o.closed||[];return `<svg class="jm" viewBox="0 0 864 1152"><image href="images/jarima-map.webp" width="864" height="1152"/>${E.map(([a,b])=>`<line x1="${N[a][2]}" y1="${N[a][3]}" x2="${N[b][2]}" y2="${N[b][3]}" class="${cl.includes(key(a,b))?'x':''}"/>`).join('')}${ALL.map(n=>{const [t,q,x,y]=N[n],s=(o.seen||[]).filter(p=>p.pos==n);return `<g data-n="${n}" class="${o.pick&&o.pick.includes(n)?'can':''}">${n==me?`<circle cx="${x}" cy="${y}" r="48" class="me"/>`:''}<circle cx="${x}" cy="${y}" r="29" fill="#0b1220" stroke="${CL[q]}" stroke-width="7"/><text x="${x}" y="${y+10}">${TG.includes(n)?'★':n}</text><text x="${x}" y="${y+56}" class="nm">${t}</text>${s.length?`<text x="${x}" y="${y-40}" class="who">👮 ${s.map(p=>p.name).join(' ')}</text>`:''}</g>`}).join('')}</svg>`}
/* ===== المضيف ===== */
let G=null;
const closedNow=()=>Object.keys(G.closed).filter(k=>G.closed[k]>=G.round);
let ac;
function radio(t,jam){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();const b=ac.createBuffer(1,ac.sampleRate*(jam?1.6:.3),ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*.2;const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start()}catch(e){}
const S=window.speechSynthesis;if(!S)return;S.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ar-SA';u.pitch=jam?.4:.85;u.rate=jam?.8:1;S.speak(u)}
const note=t=>G.log.push(`ج${G.round}: ${t}`);
const say=h=>{cur='خريطة الجريمة';show(h);document.body.dataset.t='crime'};
const quit=()=>{G=null;window.speechSynthesis&&speechSynthesis.cancel();stopNet();home()};
function setup(){stopNet();G=null;if(!hosted())return say(`<h1>خريطة الجريمة</h1><div class="q">تحتاج رابط موقعك المرفوع (https) عشان تنضم الجوالات.</div>${btn('الرئيسية',home)}`);
G={p:[],on:false,log:[]};say('<h2>جاري فتح غرفة العمليات…</h2>'+btn('الرئيسية',quit));
peer=new Peer();peer.on('error',()=>{if(G&&!G.url)say(`<h2>تعذر الاتصال</h2>${btn('حاول مرة ثانية',setup,'main')}${btn('الرئيسية',quit)}`)});
peer.on('open',id=>{G.url=location.href.split('#')[0]+'#j-'+id;host()});
peer.on('disconnected',()=>{if(peer&&!peer.destroyed)peer.reconnect()});peer.on('connection',joined)}
function joined(c){c.on('data',d=>{if(!G||!d)return;
if(d.join){const n=esc(String(d.join).trim().slice(0,12));let p=G.p.find(p=>p.id==d.id);if(p)p.c=c;else{if(G.on||G.p.length>=4)return c.send({err:'الغرفة مليانة'});if(G.p.some(p=>p.n==n))return c.send({err:'الاسم مأخوذ'});G.p.push({id:d.id,n,c})}return host()}
const p=G.p.find(p=>p.c==c);if(!p||!G.on||G.over)return;
if(d.talk)return pulse(G.p.indexOf(p));
if(p.dead||d.r!=G.round)return;
if(d.shoot!=null)return shoot(p,d.shoot);
if(d.act&&!p.act){p.act=d.act;if(G.p.every(p=>p.dead||p.act))return resolve();host()}})}
function pulse(i){const e=$('rad'+i);if(!e)return;e.classList.remove('on');void e.offsetWidth;e.classList.add('on')}
function start(){const s=shuffle([0,1,2,3]);G.mm=s[0];const dets=shuffle(ALL).slice(0,3);
const far=ALL.filter(n=>!TG.includes(n)&&dets.every(d=>within(d,[])[n]==null));const mmPos=shuffle(far.length?far:ALL.filter(n=>!TG.includes(n)&&!dets.includes(n)))[0];
let k=0;G.p.forEach((p,i)=>{p.pos=i==G.mm?mmPos:dets[k++];p.dead=false;p.info='';p.wait=0});
Object.assign(G,{on:true,over:null,round:0,closed:{},ops:[],ch:2,shot:true,log:[]});next()}
function next(){if(G.round>=8)return finish(false,'صمد العقل المدبر 8 جولات');G.round++;G.die=Math.floor(Math.random()*4);G.p.forEach(p=>p.act=null);
const m=G.p[G.mm];let t=`الجولة ${G.round}. الحالة: ${DIE[G.die]}`;if(!open(m.pos,closedNow()).length){const x=`المشتبه محاصر في ${nm(m.pos)}`;note('🚨 '+x);t+='. '+x}radio(t);host()}
function resolve(){const m=G.p[G.mm],a=m.act||{},cl=closedNow(),out=[];
if(a.op&&TG.includes(m.pos)&&!G.ops.includes(N[m.pos][1])){G.ops.push(N[m.pos][1]);out.push('تم تنفيذ عملية')}else if(open(m.pos,cl).includes(a.move))m.pos=a.move;
if(G.ops.length>=2)return finish(false,'أتم العقل المدبر عمليتين');
let hop=null;if(G.die==3&&open(m.pos,cl).includes(a.hop)){m.pos=a.hop;hop=N[a.hop][1]}
let fake=null;if(G.die==0&&G.ch&&adj(m.pos).includes(a.fake)){fake=a.fake;G.ch--}
if(G.ch&&ALL.includes(a.plant)){G.ch--;out.push(`بلاغ ميداني: حركة مريبة قرب ${nm(a.plant)}`)}
const dets=G.p.filter(p=>p!=m&&!p.dead);let shut=null;
for(const p of dets){const x=p.act||{};if(open(p.pos,cl).includes(x.move))p.pos=x.move;p.info='';
if(G.die==2&&!shut&&Array.isArray(x.close)&&adj(x.close[0]).includes(x.close[1]))shut=x.close;
if(p.wait){p.wait=0;continue}
if([p.pos,...adj(p.pos)].includes(x.target)&&(x.kind=='raid'||x.kind=='search')){const hit=x.target==m.pos;
if(x.kind=='raid'){if(hit)return finish(true,`${p.n} داهم ${nm(x.target)} وقبض عليه`);p.wait=1;out.push(`مداهمة فاشلة في ${nm(x.target)}`);p.info='مداهمتك فشلت، ما تقدر تفتش أو تداهم الجولة الجاية'}
else p.info=`تفتيش ${nm(x.target)}: ${hit?'المشتبه هنا! 🚨':'ما فيه أحد'}`}}
if(G.die==0)out.push(`تتبّع: المشتبه رُصد في ${nm(fake||m.pos)}`);
if(G.die==1)out.push(`بلاغ ميداني: حركة مريبة قرب ${nm(shuffle(ALL)[0])}`);
if(shut){G.closed[key(...shut)]=G.round+2;out.push(`أُغلق الخط بين ${nm(shut[0])} و${nm(shut[1])}`)}
if(G.die==3)out.push(hop==null?'انقلاب فاشل':`انقلاب: المشتبه انتقل إلى قطاع ${QN[hop]}`);
out.forEach(note);next();if(!G.over&&out.length)radio('غرفة العمليات. '+out.join('. ')+`. الجولة ${G.round}، ${DIE[G.die]}`,G.die==1)}
function shoot(p,i){const t=G.p[i];if(!G.shot||p==G.p[G.mm]||!t||t==p||t.dead)return;G.shot=false;
if(i==G.mm)return finish(true,`الطلقة أصابت العقل المدبر (${t.n})`);
t.dead=true;t.act=null;G.ch++;const x=`الطلقة أصابت محققاً: ${t.n}. خرج من الخريطة`;note('💥 '+x);radio(x);if(G.p.every(p=>p.dead||p.act))return resolve();host()}
function finish(det,why){G.over={det,why};const t=det?'فاز المحققون':'فاز العقل المدبر';radio(t+'. '+why);window.beep&&beep('win');host()}
function view(p,i){const m=G.p[G.mm],isM=p==m,cl=G.on?closedNow():[],s={i,name:p.n,on:G.on,r:G.round,die:G.die,closed:cl,over:G.over&&{...G.over,mm:m.n}};
if(!G.on)return s;s.dead=p.dead;if(p.dead)return s;
s.pos=p.pos;s.role=isM?'mm':'det';s.done=!!p.act;s.info=p.info;s.wait=p.wait;
if(isM){const d=within(p.pos,cl);s.seen=G.p.filter(q=>q!=p&&!q.dead&&d[q.pos]!=null).map(q=>({pos:q.pos,name:q.n}));s.ch=G.ch;s.ops=G.ops}
else{s.shot=G.shot;s.targets=G.p.map((q,j)=>({j,n:q.n,d:q.dead})).filter(q=>q.j!=i&&!q.d)}return s}
function host(){if(!G)return;G.p.forEach((p,i)=>{if(p.c&&p.c.open)p.c.send(view(p,i))});
const radar=`<div class="radar">${G.p.map((p,i)=>`<div id="rad${i}" style="--c:${PC[i]}"><i></i>${p.n}${p.dead?' 💀':G.on&&p.act?' ✓':''}</div>`).join('')}</div>`,exit=btn('الرئيسية',quit);
if(!G.on)return say(`<h1>خريطة الجريمة</h1>${qr(G.url).replace(/<p>.*?<\/p>/,'')}<p>4 لاعبين بالضبط (${G.p.length}/4). الأدوار تتوزع سراً.</p>${radar}${G.p.length==4?btn('ابدأ المطاردة',start,'main tile'):''}<br>${exit}`);
if(G.over)return say(`<h1>${G.over.det?'🚔 فاز المحققون':'🎭 فاز العقل المدبر'}</h1><h3>${G.over.why}</h3><p>العقل المدبر: ${G.p[G.mm].n}، وكان في ${nm(G.p[G.mm].pos)}</p>${map(G.p[G.mm].pos,{closed:closedNow()})}${btn('مطاردة جديدة',start,'main tile')}<br>${exit}`);
say(`<p class="hud">الجولة ${G.round}/8 · ${DIE[G.die]} · العمليات ${G.ops.length}/2 · الطلقة ${G.shot?'🔫':'✖'}</p>${radar}${map(0,{closed:closedNow()})}<div class="jlog">${G.log.slice(-3).reverse().map(l=>`<div>${l}</div>`).join('')}</div>${btn('إنهاء الجولة للمتأخرين',resolve)}${exit}`)}
/* ===== جوال اللاعب ===== */
function player(){const hostId=location.hash.slice(3);let conn,s=null,a={},step=0,name='',id;
try{id=localStorage.pid||(localStorage.pid=Math.random().toString(36).slice(2))}catch(e){id=Math.random().toString(36).slice(2)}
const send=d=>conn&&conn.open&&conn.send({...d,r:s.r});
const go=n=>{step=n;draw()};
function draw(){const talk=btn('🎙️ أنا أتكلم',()=>send({talk:1}),'talk');
if(!s.on)return say(`<h2>${s.name}</h2><h3>دخلت ✅ انتظر البداية</h3>${talk}`);
if(s.over)return say(`<h1>${s.over.det?'🚔 فاز المحققون':'🎭 فاز العقل المدبر'}</h1><p>${s.over.why}</p><p>العقل المدبر: ${s.over.mm}</p>`);
if(s.dead)return say(`<h1>💀</h1><h2>أنت مراقب صامت</h2><p>تابع الشاشة الكبيرة بدون كلام</p>`);
const mm=s.role=='mm',head=`<p class="hud">${mm?'🎭 أنت العقل المدبر':'👮 أنت محقق'} · الجولة ${s.r} · ${DIE[s.die]}</p>${s.info?`<div class="q">${s.info}</div>`:''}`;
const M=(pick,me,cb)=>{setTimeout(()=>document.querySelectorAll('.jm [data-n]').forEach(e=>{const n=+e.dataset.n;if(cb&&pick.includes(n))e.onclick=()=>cb(n)}));return map(me,{closed:s.closed,seen:s.seen,pick})+(cb?`<div class="grid">${pick.map(n=>btn(nm(n),()=>cb(n),'tile')).join('')}</div>`:'')};
const submit=()=>{send({act:a});s.done=true;draw()};
if(s.done)return say(head+M([],s.pos)+`<h3>أرسلت حركتك، انتظر الباقين</h3>${talk}${shotBtn()}`);
const here=a.move||s.pos;
if(step==0){a={};const mv=open(s.pos,s.closed),canOp=mm&&TG.includes(s.pos)&&!s.ops.includes(N[s.pos][1]);
return say(head+`<h3>${mm?'تحركك':'تحرك خطوة'}</h3>`+M(mv,s.pos,n=>{a.move=n;go(1)})+(canOp?btn('💣 نفّذ عملية',()=>{a.op=1;go(1)},'main'):'')+btn('ابقى مكاني',()=>go(1))+talk+shotBtn())}
if(mm){const at=a.move||s.pos;
if(step==1&&s.die==3&&open(at,s.closed).length)return say(head+'<h3>🔄 انقلاب: اقفز لعقدة</h3>'+M(open(at,s.closed),at,n=>{a.hop=n;go(2)}));
const end=a.hop||at;
if(step<=2&&s.die==0&&s.ch)return say(head+'<h3>مكان وهمي للتتبع؟ (شحنة)</h3>'+M(adj(end),end,n=>{a.fake=n;go(3)})+btn('بدون تمويه',()=>go(3),'main'));
if(s.ch-(a.fake?1:0)>0)return say(head+'<h3>بلاغ كاذب؟ (شحنة)</h3>'+M(ALL,end,n=>{a.plant=n;submit()})+btn('لا، أرسل',submit,'main tile'));
return say(head+M([],end)+btn('أرسل حركتي',submit,'main tile'))}
if(step==1&&!s.wait){const near=[here,...adj(here)];return say(head+`<h3>فتّش أو داهم (عقدتك أو المجاورة)</h3>${M([],here)}${near.map(n=>`<div class="slot"><span>${nm(n)}</span><span>${btn('🔦 تفتيش',()=>{a.kind='search';a.target=n;go(2)})}${btn('🚔 مداهمة',()=>{a.kind='raid';a.target=n;go(2)},'main')}</span></div>`).join('')}${btn('تخطي',()=>go(2))}${btn('↩️ غيّر الحركة',()=>go(0))}`)}
if(s.die==2&&step<3){const sel=ALL.filter(n=>open(n,s.closed).length);return say(head+'<h3>🚧 أغلقوا خطاً: أول طرف</h3>'+M(sel,here,x=>say(head+`<h3>من ${nm(x)} إلى؟</h3>`+M(open(x,s.closed),here,y=>{a.close=[x,y];submit()})))+btn('بدون إغلاق',submit))}
say(head+M([],here)+btn('أرسل حركتي',submit,'main tile')+btn('↩️ غيّر',()=>go(0)))}
const shotBtn=()=>s.role=='det'&&s.shot?btn('🔫 الطلقة الوحيدة',()=>say(`<h2>على مين تطلق؟</h2><p>طلقة وحدة للفريق كله. اتفقوا أول.</p><div class="grid">${s.targets.map(t=>btn(t.n,()=>say(`<h2>متأكد تطلق على ${t.n}؟</h2>${btn('💥 أطلق',()=>{send({shoot:t.j});draw()},'main tile')}${btn('تراجع',draw)}`),'tile')).join('')}</div>${btn('تراجع',draw)}`),'danger'):'';
const form=m=>say(`<h1>🕵️ خريطة الجريمة</h1><h3>${m||''}</h3><input id="jname" maxlength="12" placeholder="اسمك" value="${esc(name)}"><br>${btn('دخول',()=>{name=$('jname').value.trim();if(name)connect()},'main tile')}`);
function connect(){stopNet();say('<h2>جاري الاتصال…</h2>'+btn('إلغاء',()=>form()));peer=new Peer();peer.on('error',()=>form('تعذر الاتصال'));
peer.on('open',()=>{conn=peer.connect(hostId,{reliable:true});conn.on('open',()=>conn.send({join:name,id}));conn.on('data',d=>{if(d.err)return form(d.err);const fresh=!s||d.r!=s.r||d.dead||d.over||!d.on||d.done!=s.done||JSON.stringify([d.shot,d.targets,d.seen,d.info])!=JSON.stringify([s.shot,s.targets,s.seen,s.info]);if(!s||d.r!=s.r){a={};step=0}s=d;if(fresh)draw()});conn.on('close',()=>form('انقطع الاتصال، ادخل بنفس اسمك'))})}
form()}
HELP['خريطة الجريمة']='4 لاعبين بأدوار سرية. كل جولة الكل يرسل حركته. المحقق يتحرك ثم يفتش أو يداهم مكانه أو المجاور. المدبر يشوف المحققين القريبين بخطوتين. طلقة وحدة للمحققين. المدبر يفوز بعمليتين (★) أو بالصمود 8 جولات.';
const st=document.createElement('style');st.textContent=`body[data-t=crime]{background:radial-gradient(circle at 50% 0,#14243a,#05070d 75%) fixed!important;color:#e8f1ff}
.jm{display:block;width:100%;max-width:560px;margin:8px auto;border-radius:18px;border:2px solid #38bdf8;box-shadow:0 0 30px #38bdf855;direction:ltr}.jm line{stroke:#dbeafe;stroke-width:5;opacity:.75;filter:drop-shadow(0 0 5px #38bdf8)}.jm line.x{stroke:#ef4444;stroke-dasharray:16 12;opacity:1}
.jm text{fill:#fff;font:bold 27px Tahoma;text-anchor:middle}.jm .nm,.jm .who{font-size:23px;paint-order:stroke;stroke:#000;stroke-width:6}.jm .who{fill:#7dd3fc}.jm .can{cursor:pointer}.jm .can>circle:not(.me){fill:#1d4ed8;animation:jp 1s infinite alternate}@keyframes jp{to{r:36px}}.jm .me{fill:#ffffff22;stroke:#fff;stroke-width:5}
.radar{display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin:8px}.radar>div{position:relative;border:3px solid var(--c);border-radius:40px;padding:10px 18px}.radar i{position:absolute;inset:-3px;border-radius:40px;border:3px solid var(--c);opacity:0;pointer-events:none}.radar .on i{animation:wave .9s ease-out 3}.radar .on{box-shadow:0 0 30px var(--c)}@keyframes wave{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(1.9)}}
.jlog div{border-inline-start:4px solid #38bdf8;background:#ffffff12;margin:4px;padding:6px 10px;text-align:start}body[data-t=crime] .hud{color:#9fd8ff}body[data-t=crime] button.danger{background:#dc2626;color:#fff}`;document.head.appendChild(st);
window.jarima=setup;window.JARIMA={G:()=>G,N,E,within,joined,start,setG:x=>G=x};
if(location.hash.startsWith('#j-'))player();
})();
