/* رسومات وكروت الألعاب */
(()=>{
const I='#17142b',W='#fffdf8',Y='#ffc53d',R='#ff5a6e',B='#2b50d8',G='#2fd1b5',P='#8b5cf6';
const r=(x,y,w,h,f,a=10,t='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}" ${t}/>`;
const c=(x,y,q,f)=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
const p=(d,f='none',t='')=>`<path d="${d}" fill="${f}" ${t}/>`;
const tx=(x,y,s,v,f=I)=>`<text x="${x}" y="${y}" font-size="${s}" font-family="Tahoma" font-weight="bold" text-anchor="middle" fill="${f}" stroke="none">${v}</text>`;
const cards=(a,b,m)=>r(48,35,62,90,a,10,'transform="rotate(-12 79 80)"')+r(92,30,62,92,b,10,'transform="rotate(8 123 76)"')+m;
const bubble=(f,m)=>p('M40 30h120v75H95l-30 28v-28H40z',f)+m;
/* الاسم: [اللون، الوصف، الرسمة] */
const A={
'تحدّي المجلس':[Y,'فئات وأسئلة ونقاط',r(40,25,120,100,B,12)+[0,1,2].map(i=>[0,1,2].map(j=>r(50+i*36,35+j*28,28,20,i==1&&j==1?Y:W,4)).join('')).join('')],
'المزاد':[G,'زايد واثبت كلامك',r(60,35,80,42,'#c97b3d',10,'transform="rotate(-35 100 70)"')+p('M108 80l35 55','none','style="stroke-width:16"')+r(40,122,70,20,'#8a4b22',8)],
'المافيا':['#ff7a5c','مين فيكم يكذب؟',p('M38 48Q100 20 162 48Q168 122 128 130Q110 130 100 104Q90 130 72 130Q32 122 38 48Z',I)+p('M58 64q22-10 34 12q-20 16-34-12zM142 64q-22-10-34 12q20 16 34-12z',W)],
'فاميلي فيود':[P,'وش أشهر الإجابات؟',r(35,25,130,105,I,14)+[0,1,2].map(i=>r(47,37+i*29,106,22,i?W:Y,6)+tx(62,54+i*29,15,i+1)).join('')],
'توب 10':[B,'خمنوا العشرة',p('M65 30h70v35q-5 35-35 35t-35-35z',Y)+p('M65 42H45q0 30 28 33M135 42h20q0 30-28 33')+r(90,100,20,22,Y,3)+r(68,120,64,15,Y,5)+tx(100,72,30,'10')],
'الجاسوس':['#6b7280','واحد ما يعرف المكان',p('M45 62Q100 8 155 62Z',I)+r(30,58,140,14,I,7)+c(76,100,20,G)+c(126,100,20,G)+p('M96 98h10')],
'تحدي المفردات':['#19a68c','بدل حرف وكوّن كلمة',cards(W,Y,tx(78,92,38,'ب')+tx(126,90,38,'ح'))],
'خمّنها بسرعة':['#ff8fc7','إيموجي وتخمين',p('M112 18L65 85h30l-12 55 55-75h-32z',Y)],
'اكشفها':['#ffd34d','تلميح ورا تلميح',r(45,25,85,105,W)+p('M60 48h52M60 66h40M60 84h30')+c(122,88,32,G)+p('M144 112l28 26','none','style="stroke-width:14"')+tx(122,100,34,'؟')],
'زايد وورّط':['#ff8a3d','كم تقدر تعد؟',p('M100 18q50 45 30 90q-12 30-35 30q-40-5-38-45q2-22 20-34q0 22 14 26q-8-35 9-67z',R)+p('M98 88q25 22 5 46q-30-4-5-46z',Y)],
'كلمة السر':[P,'تلميح من كلمة',r(55,70,90,65,Y,14)+p('M72 70V50q28-40 56 0v20','none','style="stroke-width:13"')+c(100,98,10,I)+p('M100 100v18')],
'مثّلها':['#ff6b8b','بدون ولا كلمة',p('M45 35h72v45q-6 40-36 42q-30-2-36-42z',W)+p('M100 55h62v42q-5 35-31 36q-26-1-31-36z',Y)+p('M62 62h10M90 62h10M65 92q16 16 32 0M115 80h8M140 80h8M118 112q13-13 26 0')],
'العبارة المخفية':['#c99a5b','أول حرف يكشف السر',p('M50 40h35q-5-25 15-25t15 25h35v35q25-5 25 15t-25 15v30H50z',G)],
'توارد أفكار':['#7cc6ff','نفس التفكير؟',c(72,70,38,Y)+c(128,70,38,R)+r(58,108,28,20,W,5)+r(114,108,28,20,W,5)+p('M95 25l5-14 5 14')],
'وزّع نقاطك':['#35c46f','وين تحط نقاطك؟',[0,1,2].map(i=>[0,1,2,3].slice(0,i+2).map(j=>`<ellipse cx="${55+i*45}" cy="${128-j*17}" rx="22" ry="9" fill="${[Y,R,B][i]}"/>`).join('')).join('')],
'فوق ولا تحت':['#9ae6ff','أعلى أو أقل',p('M70 20l32 42H84v55H56V62H38z',G)+p('M132 138l-32-42h18V42h28v54h18z',R)],
'تعرف خويك؟':['#ffb4a2','وش بيختار؟',p('M100 135C20 85 40 30 75 30q18 0 25 20q7-20 25-20c35 0 55 55-25 105z',R)+tx(100,95,40,'؟',W)],
'بدون صوت وخاطر':['#c3a6ff','خاطر ومثّل',bubble(W,p('M75 45l50 46M125 45l-50 46','none',`style="stroke:${R};stroke-width:14"`))],
'من أنا؟':['#b4429a','اعرف شخصيتك',c(100,88,48,'#f4c99a')+r(55,28,90,34,W,6)+tx(100,54,26,'؟؟؟')+c(82,92,5,I)+c(118,92,5,I)+p('M82 112q18 14 36 0')],
'جرس السرعة':['#ff5a36','الأسرع يجاوب',p('M45 115q0-70 55-70t55 70z',Y)+r(35,113,130,18,I,8)+c(100,36,11,R)+p('M35 50L18 38M165 50l17-12M100 16V4')],
'كأس الديوانية':[Y,'',p('M65 25h70v35q-5 40-35 40T65 60z',Y)+r(90,100,20,22,Y,3)+r(68,120,64,15,Y,5)]};
const url=n=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150" stroke="${I}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${A[n][2]}</svg>`)}")`;
const find=t=>Object.keys(A).find(n=>t.trim().endsWith(n));
function paint(){const app=document.getElementById('app'),home=app.querySelector('.shelf');
if(home)home.querySelectorAll('button').forEach((b,i)=>{if(b.classList.contains('tc'))return;const n=find(b.textContent.replace('!',''));if(!n)return;b.classList.add('tc');b.dataset.d=A[n][1];b.style.setProperty('--art',url(n));b.style.setProperty('--c',A[n][0]);b.style.animationDelay=i*35+'ms'});
const b=document.body,t=b.dataset.t;
let n=typeof cur!='undefined'&&A[cur]?cur:'';if(!n&&t&&typeof TH!='undefined')n=Object.keys(TH).find(k=>TH[k]==t&&A[k])||'';
if(!home&&n&&!b.classList.contains('mafia')){b.style.setProperty('--hero',url(n));b.dataset.hero=1}else delete b.dataset.hero}
new MutationObserver(paint).observe(document.getElementById('app'),{childList:true});paint();
window.THEMEART=A;
})();
