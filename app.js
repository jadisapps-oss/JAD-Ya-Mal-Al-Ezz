'use strict';
const SCHOOL='مدارس جاد العالمية';
const PARTS=['التحية','الشكر','الدعاء','الختام'];
const PART_HELP=['اختر بداية رسالتك.','اختر عبارة الشكر والامتنان.','اختر دعاءً من القلب.','اختر خاتمة رسالتك.'];
const RELATIONS=['أبي','زوجي','أخي','عمي','خالي','جدي'];
const HERO_PHRASES=[
 ['السلام عليك ورحمة الله وبركاته، أبعث إليك تحيةً ملؤها الفخر والوفاء.','من مقعدي في المدرسة أرسل إليك كلمات تقديرٍ من القلب.','إلى البطل الذي يبذل جهده ليظل وطننا آمنًا، لك مني أصدق التحايا.','يا حارس الوطن، أكتب لك وأنا أعتزّ بما تبذله من عطاء.','أبدأ رسالتي بفخرٍ كبير بك وبكل من يسهر على أمن بلادنا.'],
 ['لك الشكر على إخلاصك في حماية وطننا، وعلى ما تبذله لنعيش بأمان.','شكرًا لجهودك وتضحياتك التي تجعل أيامنا أكثر طمأنينة.','بفضل الله ثم بجهودك، نتعلّم ونحلم ونكبر في وطنٍ آمن.','أتعلّم منك أن البطولة إخلاصٌ وشجاعة وعطاء لا ينتظر المقابل.','أعتزّ بك وبعزمك، وأشكرك على كل ما تقدّمه لأجل هذا الوطن.'],
 ['أسأل الله أن يحفظك من كل سوء، وأن يعيدك إلى أهلك سالمًا.','اللهم احفظ أبطال وطننا، وبارك في جهودهم، وأدم علينا نعمة الأمن.','أسأل الله أن يثبّت خطاك ويجزيك خيرًا على إخلاصك وعطائك.','أرفع دعائي لك بأن يحفظك الله ويرعاك ويبارك في قوتك وعزيمتك.','حفظك الله وأدام على المملكة أمنها وشموخها، وعلى أهلك الطمأنينة.'],
 ['سأظلّ أعتزّ بك، وسأجتهد في دراستي لأخدم وطني بالعلم والعمل.','دام عزّ وطننا، ولك مني عهد الوفاء والاعتزاز.','لك مني أصدق المحبة والتقدير، يا مال العز.','سأحمل حب الوطن في قلبي، وأجعل الاجتهاد طريقي لخدمته.','نفتخر بك وبكل أبطال وطننا، ونبقى أوفياء لعطائكم.']
];
const FAMILY_PHRASES=[
 ['السلام عليكم ورحمة الله وبركاته، لكم مني تحيةً تليق بصبركم وعطائكم.','من مدرستي أبعث إليكم كلمات محبةٍ واعتزاز.','إلى أسرةٍ قدّمت للوطن بطلًا، أرسل أجمل التحايا وأصدقها.','أكتب إليكم تعبيرًا عن تقديري لما تبذلونه من صبرٍ ووفاء.','إلى أهل البطل، لكم مني تحية إجلال وعرفان من القلب.'],
 ['شكرًا لكم على ما تقدّمونه من دعمٍ وصبرٍ لأحد أبطال الوطن.','نقدّر صبركم على غياب بطلكم؛ فعطاؤكم جزءٌ من أمننا.','لكم الفضل بعد الله في دعم بطلٍ يخدم وطنه بإخلاص.','بكل امتنان نشكر لكم عزيمتكم ووقوفكم خلف بطل الوطن.','شكرًا لقلوبكم الوفية التي تساند أبطالنا وتمنحهم القوة.'],
 ['أسأل الله أن يحفظ لكم بطلكم ويجمعكم به في صحةٍ وأمان.','اللهم بارك في أسرة البطل وأدم عليها السعادة والطمأنينة.','أدعو الله أن يجزيكم خيرًا، ويحفظ لكم من تحبّون.','أسأل الله أن يبدّل كل لحظة انتظارٍ فرحًا، وأن يحفظ أبطالنا سالمين.','حفظكم الله وحفظ بطلكم، وأدام على وطننا الأمن والعزّة.'],
 ['لكم مني خالص الاحترام والوفاء، ودام عزّ وطننا.','أنتم أهل الفخر والوفاء، فشكرًا لكم من القلب.','نحمل في قلوبنا تقديرًا لكل أسرةٍ تساند بطل الوطن.','سنواصل بالعلم والعمل خدمة الوطن الذي تحبّونه.','لكم منا الدعاء والامتنان، يا مال العز.']
];
const LOYALTY_QUOTES=[
 '«يَا مَالَ الْعِزِّ» كَلِمَةٌ نُرَدِّدُهَا بِفَخْرٍ، وَيُجَسِّدُهَا جُنُودُنَا بِالشَّجَاعَةِ وَالْعَطَاءِ.',
 'هُنَاكَ، عَلَى حُدُودِ وَطَنِنَا، يَقِفُ أَبْطَالٌ لَا تَنَامُ أَعْيُنُهُمْ، لِنَنَامَ نَحْنُ بِأَمَانٍ.',
 'وَبِفَضْلِ اللَّهِ، ثُمَّ بِجُهود أبطالنا، نَذْهَبُ إِلَى مَدَارِسِنَا مُطْمَئِنِّينَ، وَنَعِيشُ بَيْنَ أُسَرِنَا آمِنِينَ، وَنَحْلُمُ بِمُسْتَقْبَلٍ مُشْرِقٍ.'
];
const GRADES={'رياض الأطفال':['KG1','KG2','KG3'],'الابتدائية':['الأول','الثاني','الثالث','الرابع','الخامس','السادس'],'المتوسطة':['الأول','الثاني','الثالث'],'الثانوية':['الأول','الثاني','الثالث']};
const STAGE_SUFFIX={'الابتدائية':'الابتدائي','المتوسطة':'المتوسط','الثانوية':'الثانوي'};
const initialState=()=>({name:'',gender:'',stage:'',grade:'',childGender:'',childName:'',mode:'general',relation:'',parts:[null,null,null,null],tab:0,quote:null});
function gradeLabel(s){return s.stage==='رياض الأطفال'?'رياض الأطفال – '+s.grade:'الصف '+s.grade+' '+(STAGE_SUFFIX[s.stage]||'')}
function isParent(role){return role==='ولي أمر'||role==='ولية أمر'}
function isFeminine(s){return s.gender==='طالبة'||s.gender==='ولية أمر'}
// Parent gender and child's gender are independent: both are determined by their respective choices.
function participantDetail(s){
 if(!isParent(s.gender))return gradeLabel(s);
 const parentTitle=isFeminine(s)?'ولية أمر':'ولي أمر';
 const childTitle=s.childGender==='طالبة'?'الطالبة':'الطالب';
 return parentTitle+' '+childTitle+' '+s.childName;
}
function recipientLabel(s){return {'طالب':'للطالب','طالبة':'للطالبة','ولي أمر':'لولي الأمر','ولية أمر':'لولية الأمر'}[s.gender]||'للمشارك'}
function isParentName(s){return s.length<=75&&/\p{L}.*\p{L}/u.test(s)&&/^[\p{L}\p{M} .’'\-]+$/u.test(s)}
function heroTitle(s){return s.mode==='family'?'رسالة إلى البطل '+s.relation+' العزيز':s.mode==='hero-family'?'رسالة إلى أسرة البطل':'رسالة إلى بطل'}
function greeting(s){return s.mode==='family'?'إلى '+s.relation+' العزيز، بطل أسرتي ووطننا،':s.mode==='hero-family'?'إلى أسرة البطل،':'إلى بطل الوطن،'}
const PARENT_HERO_PHRASES=HERO_PHRASES.map((part,i)=>part.map((phrase,j)=>{
 if(i===0&&j===1)return 'من مدارس جاد العالمية أرسل إليك كلمات تقديرٍ من القلب.';
 if(i===3&&j===0)return 'سأظلّ أعتزّ بك، وأغرس في أبنائي حبّ الوطن والوفاء لأبطاله.';
 return phrase;
}));
const PARENT_FAMILY_PHRASES=FAMILY_PHRASES.map((part,i)=>part.map((phrase,j)=>i===0&&j===1?'من أسرة مدارس جاد العالمية أبعث إليكم كلمات محبةٍ واعتزاز.':phrase));
function phrasesFor(s){return s.mode==='hero-family'?(isParent(s.gender)?PARENT_FAMILY_PHRASES:FAMILY_PHRASES):isParent(s.gender)?PARENT_HERO_PHRASES:HERO_PHRASES}
function chosenPhrases(s){return s.parts.map((n,i)=>n===null?'':phrasesFor(s)[i][n])}
function allChosen(s){return s.parts.every(n=>Number.isInteger(n)&&n>=0&&n<5)}
function isArabicName(s){const v=s.trim().split(/\s+/);return v.length>=2&&v.length<=3&&v.every(w=>/\p{L}/u.test(w)&&Array.from(w).every(c=>/[\p{L}\p{M}]/u.test(c)&&(/[\p{Script=Arabic}]/u.test(c)||/\p{M}/u.test(c))))&&s.length<=75}
function normalizeStudentName(s){return s.trim().replace(/\s+/g,' ')}
function randomParts(){return PARTS.map(()=>Math.floor(Math.random()*5))}
const C={deep:'#193d30',olive:'#365746',gold:'#b49652',palegold:'#e3c78a',cream:'#fbf6e9',paper:'#fffdf6',text:'#263e32',muted:'#677664',light:'#f5ebd7'};
function font(ctx,size,bold=false){ctx.font=(bold?'700 ':'400 ')+size+'px JadArabic, Arial, sans-serif'}
function line(ctx,x1,y1,x2,y2,color,width=1){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function rect(ctx,x,y,w,h,fill,stroke=null,sw=1){if(fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=sw;ctx.strokeRect(x,y,w,h)}}
function textAt(ctx,txt,x,y,sz,bold=false,color=C.text,align='center'){font(ctx,sz,bold);ctx.fillStyle=color;ctx.textAlign=align;ctx.direction='rtl';ctx.textBaseline='middle';ctx.fillText(txt,x,y)}
function wrap(ctx,text,width){
 let result=[];
 for(const para of String(text).split('\n')){
  if(!para.trim()){result.push('');continue}
  let row='';
  for(const word of para.split(/\s+/)){
   const candidate=row?row+' '+word:word;
   if(row&&ctx.measureText(candidate).width>width){result.push(row);row=word}else row=candidate
  }
  if(row)result.push(row)
 }return result
}
function fitLines(ctx,txt,maxWidth,maxHeight,startSize,minSize=14,bold=false,leading=1.58){
 for(let sz=startSize;sz>=minSize;sz--){
  font(ctx,sz,bold);let lines=wrap(ctx,txt,maxWidth);
  if(lines.length*sz*leading<=maxHeight&&lines.every(l=>ctx.measureText(l).width<=maxWidth))return{size:sz,lines,step:sz*leading}
 }
 font(ctx,minSize,bold);return{size:minSize,lines:wrap(ctx,txt,maxWidth),step:minSize*leading}
}
function multiline(ctx,txt,x,y,width,height,size,min=14,bold=false,color=C.text,align='center',leading=1.58,centerVertical=false){
 const f=fitLines(ctx,txt,width,height,size,min,bold,leading);let start=y+f.step/2;
 if(centerVertical)start=y+(height-f.lines.length*f.step)/2+f.step/2;
 for(let i=0;i<f.lines.length;i++)textAt(ctx,f.lines[i],x,start+i*f.step,f.size,bold,color,align);
 return f.lines.length*f.step
}
function detailAt(ctx,s,x,y,width,height,size,bold,color,align='center'){
 const detail=participantDetail(s);
 if(!isParent(s.gender)){textAt(ctx,detail,x,y,size,bold,color,align);return}
 const f=fitLines(ctx,detail,width,height,size,10,bold,1.22);
 const step=f.step; const top=y-(f.lines.length-1)*step/2;
 font(ctx,f.size,bold);ctx.fillStyle=color;ctx.textAlign=align;ctx.direction='rtl';ctx.textBaseline='middle';
 for(let i=0;i<f.lines.length;i++)ctx.fillText(f.lines[i],x,top+i*step,width);
}
function imageContain(ctx,img,x,y,w,h){if(!img||!(img.naturalWidth||img.width))return;const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height;const r=Math.min(w/iw,h/ih),ww=iw*r,hh=ih*r;ctx.drawImage(img,x+(w-ww)/2,y+(h-hh)/2,ww,hh)}
function photoCover(ctx,img,x,y,w,h,focusX=.36,focusY=.53){if(!img||!(img.naturalWidth||img.width))return;const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,r=Math.max(w/iw,h/ih),sw=w/r,sh=h/r;ctx.drawImage(img,(iw-sw)*focusX,(ih-sh)*focusY,sw,sh,x,y,w,h)}
function goldRule(ctx,x1,x2,y){line(ctx,x1,y,x2,y,C.gold,1.4);ctx.fillStyle=C.gold;ctx.save();ctx.translate((x1+x2)/2,y);ctx.rotate(Math.PI/4);ctx.fillRect(-3,-3,6,6);ctx.restore()}
function paperBase(ctx,w,h){rect(ctx,0,0,w,h,C.cream);rect(ctx,13,13,w-26,h-26,null,C.gold,2);rect(ctx,19,19,w-38,h-38,null,'#dccaa3',.7)}
function photoBand(ctx,hero,w,h,bandHeight=110){
 const y=h-bandHeight;ctx.save();ctx.beginPath();ctx.rect(20,y,w-40,bandHeight-20);ctx.clip();photoCover(ctx,hero,20,y,w-40,bandHeight-20,.36,.56);
 const grad=ctx.createLinearGradient(0,y,0,h);grad.addColorStop(0,'rgba(38,65,48,.17)');grad.addColorStop(1,'rgba(18,43,29,.53)');rect(ctx,20,y,w-40,bandHeight-20,grad);ctx.restore();line(ctx,20,y,w-20,y,C.gold,1.5)
}
function drawLetter(ctx,s,a,w=600,h=850){
 paperBase(ctx,w,h);imageContain(ctx,a.jad,33,31,222,74);imageContain(ctx,a.campaign,w-251,33,218,68);goldRule(ctx,35,w-35,120);
 multiline(ctx,heroTitle(s),w/2,134,w-90,75,31,21,true,C.deep,'center',1.30,true);
 const bodyX=w-55,bodyW=w-110;
 let y=215;
 const opening=greeting(s);const gh=multiline(ctx,opening,bodyX,y,bodyW,54,21,17,true,C.deep,'right',1.6);y+=gh+10;
 const chunks=chosenPhrases(s).filter(Boolean);
 if(chunks.length===0){multiline(ctx,'ستظهر العبارات المختارة هنا.',bodyX,y,bodyW,110,20,17,false,'#879182','right',1.5)}
 else {
  const body=chunks.join(' ');const fit=fitLines(ctx,body,bodyW,355,21,17,false,1.82);
  for(let i=0;i<fit.lines.length;i++){
   const yy=y+fit.step/2+i*fit.step;line(ctx,49,yy+fit.step*.43,w-49,yy+fit.step*.43,'#e4dfcf',.6);textAt(ctx,fit.lines[i],bodyX,yy,fit.size,false,C.text,'right')
  }
 }
 line(ctx,42,656,w-42,656,'#d7c89d',1);
 multiline(ctx, isFeminine(s)?'المرسلة: '+s.name:'المرسل: '+s.name,w-50,664,w-100,37,17,13,true,C.deep,'right',1.36,true);
 detailAt(ctx,s,w-50,718,w-100,31,15,false,C.muted,'right');
 photoBand(ctx,a.hero,w,h,115);textAt(ctx,'يا مال العز',w/2,h-43,18,true,C.cream)
}
function drawCertificate(ctx,s,a,w=600,h=850){
 paperBase(ctx,w,h);imageContain(ctx,a.jad,90,40,w-180,105);goldRule(ctx,55,w-55,158);
 textAt(ctx,'شهادة شكر وتقدير',w/2,204,34,true,C.deep);
 textAt(ctx,'تتقدم مدارس جاد العالمية بالشكر والتقدير',w/2,260,18,false,C.muted);
 textAt(ctx,recipientLabel(s),w/2,298,17,false,C.muted);
 multiline(ctx,s.name,w/2,319,w-100,100,35,21,true,C.deep,'center',1.27,true);goldRule(ctx,78,w-78,428);
 detailAt(ctx,s,w/2,458,w-100,48,18,true,C.olive);
 multiline(ctx, 'لمشاركت'+(isFeminine(s)?'ها':'ه')+' المتميزة في مبادرة «يا مال العز»،\nوتعبير'+(isFeminine(s)?'ها':'ه')+' عن الفخر والاعتزاز بأبطال الوطن وأسرهم.',w/2,482,w-96,95,19,15,false,C.text,'center',1.62,true);
 imageContain(ctx,a.campaign,143,593,w-286,75);
 photoBand(ctx,a.hero,w,h,160);textAt(ctx,'حين يكون الوفاء لأهل الوفاء',w/2,h-49,20,true,C.cream)
}
function medal(ctx,cx,cy,rx,ry){
 ctx.fillStyle='#395944';ctx.beginPath();ctx.moveTo(cx-rx*.47,cy+ry*.55);ctx.lineTo(cx-rx*.7,cy+ry*1.49);ctx.lineTo(cx-rx*.19,cy+ry*1.22);ctx.lineTo(cx,cy+ry*.75);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(cx+rx*.47,cy+ry*.55);ctx.lineTo(cx+rx*.7,cy+ry*1.49);ctx.lineTo(cx+rx*.19,cy+ry*1.22);ctx.lineTo(cx,cy+ry*.75);ctx.closePath();ctx.fill();
 const gd=ctx.createLinearGradient(cx-rx,cy-ry,cx+rx,cy+ry);gd.addColorStop(0,'#ebd29a');gd.addColorStop(.42,'#af8c40');gd.addColorStop(.68,'#f3dfab');gd.addColorStop(1,'#a98237');
 ctx.fillStyle=gd;ctx.beginPath();ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);ctx.fill();ctx.fillStyle=C.deep;ctx.beginPath();ctx.ellipse(cx,cy,rx-10,ry-10,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#e8cc86';ctx.lineWidth=1.1;ctx.beginPath();ctx.ellipse(cx,cy,rx-17,ry-17,0,0,Math.PI*2);ctx.stroke()
}
function drawLoyalty(ctx,s,a,w=600,h=850){
 paperBase(ctx,w,h);imageContain(ctx,a.jad,95,32,w-190,101);goldRule(ctx,60,w-60,148);
 imageContain(ctx,a.campaign,105,168,w-210,102);
 medal(ctx,w/2,363,179,87);
 multiline(ctx,s.name||'اسم المشارك',w/2,313,305,56,27,17,true,'#fff5dd','center',1.25,true);
 detailAt(ctx,s,w/2,388,265,48,18,false,'#e9d4a1');
 goldRule(ctx,70,w-70,491);
 const quote=s.quote===null?'اختر عبارة الولاء لتظهر هنا.':LOYALTY_QUOTES[s.quote];
 multiline(ctx,quote,w/2,510,w-94,174,26,19,true,C.deep,'center',1.65,true);
 photoBand(ctx,a.hero,w,h,156);textAt(ctx,'حين يكون الوفاء لأهل الوفاء',w/2,h-49,20,true,C.cream)
}
function renderDocument(canvas,s,a,type,large=false){
 let width,height;
 if(type==='sheet'){width=large?3508:1404;height=large?2480:992}
 else {width=large?2480:744;height=large?3508:1052}
 canvas.width=width;canvas.height=height;const ctx=canvas.getContext('2d');
 if(type==='sheet'){
  const hw=width/2;ctx.save();ctx.scale(hw/600,height/850);drawCertificate(ctx,s,a);ctx.restore();
  ctx.save();ctx.translate(hw,0);ctx.scale(hw/600,height/850);drawLetter(ctx,s,a);ctx.restore();
  ctx.save();ctx.setLineDash([10,10]);line(ctx,hw,0,hw,height,'#b4ad97',large?3:1);ctx.restore();
 }else {ctx.save();ctx.scale(width/600,height/850);if(type==='card')drawLoyalty(ctx,s,a);else drawLetter(ctx,s,a);ctx.restore()}
 return canvas;
}

const HERO_ASSET="assets/hero-background.png";
const $=id=>document.getElementById(id);
const state=initialState(),screens=['home','profile','relationScreen','composeScreen','loyaltyScreen','resultScreen'];
const stepNodes=Array.from(document.querySelectorAll('#navsteps .step'));
let page='home',resultType=null,activeZoomCanvas=null,editReturn=null,assets={jad:null,campaign:null,hero:null};
function imageReady(src){return new Promise((resolve,reject)=>{let i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=src})}
const assetsReady=Promise.all([
 imageReady(document.querySelector('header .logo').src),
 imageReady(document.querySelector('header .campaign-logo').src),
 imageReady(HERO_ASSET),
 document.fonts?document.fonts.load('700 22px JadArabic'):Promise.resolve(),
 document.fonts?document.fonts.load('400 22px JadArabic'):Promise.resolve()
]).then(([jad,campaign,hero])=>{assets={jad,campaign,hero};refreshPreview()}).catch(err=>{console.error('تعذّر تحميل أحد عناصر التصميم',err)});
function changeScreen(id,step=0){
 for(const name of screens)$(name).hidden=name!==id;
 page=id;$('navsteps').hidden=id==='home';
 const labels=state.mode==='card'?['بياناتي','نوع المشاركة','عبارتي','بطاقتي']:['بياناتي','لمن الرسالة','رسالتي','شهادتي'];
 stepNodes.forEach((el,i)=>{el.classList.toggle('active',i===step);el.classList.toggle('done',i<step);el.replaceChildren();const n=document.createElement('span');n.textContent=i<step?'✓':['١','٢','٣','٤'][i];el.append(n,document.createTextNode(labels[i]))});
 window.scrollTo({top:0,behavior:'auto'});
 document.title=(id==='home'?'يا مال العز':id==='profile'?'عرّفنا بك':id==='relationScreen'?'هوية البطل':id==='composeScreen'?'رسالتي':id==='loyaltyScreen'?'بطاقة الولاء':'المستند جاهز')+' | مدارس جاد العالمية';
}
function refreshPreview(){if(!assets.jad)return;if(page==='composeScreen')renderDocument($('letterPreview'),state,assets,'letter');if(page==='loyaltyScreen')renderDocument($('cardPreview'),state,assets,'card');if(page==='resultScreen'&&resultType)renderDocument($('resultCanvas'),state,assets,resultType,true)}
function setReview(){document.querySelectorAll('[data-review="name"]').forEach(el=>el.textContent=state.name);document.querySelectorAll('[data-review-label="detail"]').forEach(el=>el.textContent=isParent(state.gender)?('صلة '+(isFeminine(state)?'المشاركة':'المشارك')+' '+(state.childGender==='طالبة'?'بالطالبة':'بالطالب')):'الصف');document.querySelectorAll('[data-review="detail"]').forEach(el=>el.textContent=participantDetail(state))}
function restoreGrades(){const st=$('stage').value;const sel=$('grade');const current=sel.value;sel.replaceChildren(new Option('اختر الصف',''));(GRADES[st]||[]).forEach(v=>sel.add(new Option(v,v)));if((GRADES[st]||[]).includes(current))sel.value=current;sel.disabled=!st}
function currentRole(){return document.querySelector('[name="gender"]:checked')?.value||''}
function syncChildLabel(){
 const child=document.querySelector('[name="childGender"]:checked')?.value||'';
 $('childNameLabel').textContent=child==='طالبة'?'اسم الطالبة':child==='طالب'?'اسم الطالب':'اسم الطالب / الطالبة';
}
function syncParticipantFields(){
 const role=currentRole(),parent=isParent(role);
 $('studentFields').hidden=parent;$('stage').disabled=parent;$('stage').required=!parent;
 $('grade').required=!parent;
 if(parent)$('grade').disabled=true;else restoreGrades();
 $('parentFields').hidden=!parent;
 $('parentRoleLabel').textContent=role==='ولية أمر'?'أنا ولية أمر':'أنا ولي أمر';
 document.querySelectorAll('[name="childGender"]').forEach(el=>{el.disabled=!parent;el.required=parent});
 $('childName').disabled=!parent;$('childName').required=parent;
 $('nameLabel').textContent=parent?(role==='ولية أمر'?'اسم ولية الأمر':'اسم ولي الأمر'):'الاسم كما يظهر في الشهادة';
 $('nameHint').textContent=parent?(role==='ولية أمر'?'اكتبي اسمك كما ترغبين في ظهوره (عربي أو إنجليزي).':'اكتب اسمك كما ترغب في ظهوره (عربي أو إنجليزي).'):'الاسم الثنائي أو الثلاثي، بالحروف العربية فقط';
 $('name').setCustomValidity('');$('nameError').hidden=true;
 $('childName').setCustomValidity('');$('childNameError').hidden=true;
 syncChildLabel();
}
$('stage').onchange=restoreGrades;
document.querySelectorAll('[name="gender"]').forEach(el=>el.addEventListener('change',syncParticipantFields));
document.querySelectorAll('[name="childGender"]').forEach(el=>el.addEventListener('change',syncChildLabel));
$('childName').addEventListener('input',()=>{$('childName').setCustomValidity('');$('childNameError').hidden=true});
$('name').addEventListener('input',()=>{$('name').setCustomValidity('');$('nameError').hidden=true});
$('start').onclick=()=>changeScreen('profile',0);
$('back').onclick=()=>{if(editReturn){const ret=editReturn;editReturn=null;ret==='loyaltyScreen'?openLoyalty():openCompose(false)}else changeScreen('home')};
$('profileForm').onsubmit=e=>{
 e.preventDefault();
 const name=normalizeStudentName($('name').value),role=currentRole(),parent=isParent(role);
 const childGender=document.querySelector('[name="childGender"]:checked')?.value||'';
 const childName=normalizeStudentName($('childName').value);
 if(!(parent?isParentName(name):isArabicName(name))){$('nameError').hidden=false;$('nameError').textContent=parent?'يرجى إدخال اسم صحيح باللغة العربية أو الإنجليزية.':'يرجى إدخال اسم ثنائي أو ثلاثي بالحروف العربية فقط.';$('name').setCustomValidity($('nameError').textContent);$('name').reportValidity();return}
 if(parent&&!isParentName(childName)){$('childNameError').hidden=false;$('childNameError').textContent='يرجى كتابة اسم الطالب أو الطالبة بشكل صحيح.';$('childName').setCustomValidity($('childNameError').textContent);$('childName').reportValidity();return}
 const mode=document.querySelector('[name="mode"]:checked').value;
 if(mode!==state.mode){state.relation='';state.parts=[null,null,null,null];state.quote=null;state.tab=0}
 state.name=name;state.gender=role;state.stage=parent?'':$('stage').value;state.grade=parent?'':$('grade').value;state.childGender=parent?childGender:'';state.childName=parent?childName:'';state.mode=mode;
 const ret=editReturn;editReturn=null;
 if(mode==='card'){openLoyalty();return}
 if(mode==='family'&&!state.relation){openRelations();return}
 if(mode==='family'&&ret!=='composeScreen'){openRelations();return}
 openCompose(false)
};
function openRelations(){
 const list=$('relationList');list.replaceChildren();
 for(let i=0;i<RELATIONS.length;i++){const lab=document.createElement('label');lab.className='relation';const input=document.createElement('input');input.type='radio';input.name='relation';input.value=RELATIONS[i];input.required=true;input.checked=state.relation===RELATIONS[i];const span=document.createElement('span');span.textContent=RELATIONS[i];lab.append(input,span);list.append(lab)}
 changeScreen('relationScreen',1)
}
$('relationForm').onsubmit=e=>{e.preventDefault();const r=document.querySelector('[name="relation"]:checked');if(!r)return;state.relation=r.value;openCompose(false)};
$('relationBack').onclick=()=>changeScreen('profile',0);
function createPhrase(parent,name,value,txt,checked,onselect){
 const lab=document.createElement('label');lab.className='phrase-option';const input=document.createElement('input');input.type='radio';input.name=name;input.value=value;input.checked=checked;const span=document.createElement('span');span.className='phrase-label';span.textContent=txt;input.addEventListener('change',()=>{if(input.checked)onselect()});lab.append(input,span);parent.append(lab)
}
function openCompose(resetTab=false){
 if(resetTab)state.tab=0;
 $('composeTitle').textContent=state.mode==='family'?heroTitle(state):state.mode==='hero-family'?'رسالتك إلى أسرة البطل':'رسالتك إلى بطل الوطن';
 changeScreen('composeScreen',2);drawCompose();setReview()
}
function drawCompose(){
 const tabs=$('messageTabs');tabs.replaceChildren();
 for(let i=0;i<PARTS.length;i++){const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.setAttribute('aria-selected',i===state.tab?'true':'false');b.className=(i===state.tab?'active ':'')+(state.parts[i]!==null?'complete':'');const n=document.createElement('span');n.textContent=state.parts[i]!==null?'✓':'0'+(i+1);b.append(n,document.createTextNode(PARTS[i]));b.onclick=()=>{state.tab=i;drawCompose()};tabs.append(b)}
 $('partTitle').textContent=PARTS[state.tab];$('partHelp').textContent=PART_HELP[state.tab];
 const set=$('phraseSet');set.replaceChildren();const part=state.tab;
 phrasesFor(state)[part].forEach((txt,i)=>createPhrase(set,'phrase',i,txt,state.parts[part]===i,()=>{
  state.parts[part]=i;
  if(part<3&&state.parts[part+1]===null){state.tab=part+1;drawCompose()}else drawCompose();
 }));
 $('letterReview').hidden=!allChosen(state);setReview();refreshPreview()
}
$('randomLetter').onclick=()=>{state.parts=randomParts();state.tab=3;drawCompose()};
$('composeBack').onclick=()=>state.mode==='family'?openRelations():changeScreen('profile',0);
$('editLetterData').onclick=()=>{editReturn='composeScreen';changeScreen('profile',0)};
$('issueLetter').onclick=()=>{if(allChosen(state))issue('sheet')};
function openLoyalty(){changeScreen('loyaltyScreen',2);setReview();drawLoyaltyChoices()}
function drawLoyaltyChoices(){const parent=$('loyaltyChoices');parent.replaceChildren();LOYALTY_QUOTES.forEach((txt,i)=>createPhrase(parent,'loyaltyQuote',i,txt,state.quote===i,()=>{state.quote=i;drawLoyaltyChoices()}));$('issueCard').disabled=state.quote===null;refreshPreview()}
$('loyaltyBack').onclick=()=>changeScreen('profile',0);
$('issueCard').onclick=()=>{if(state.quote!==null)issue('card')};
async function issue(type){
 const button=type==='card'?$('issueCard'):$('issueLetter');button.disabled=true;
 await assetsReady;
 if(!assets.jad){alert('تعذّر تحميل عناصر التصميم. يرجى إعادة فتح الملف.');button.disabled=false;return}
 resultType=type;const card=type==='card';
 $('resultEyebrow').textContent=card?'بطاقتي':'شهادتي';$('resultTitle').textContent=card?'شكرًا لك.. بطاقة ولائك جاهزة':'شكرًا لك.. شهادتك جاهزة';
 $('resultDescription').textContent=card?'بطاقة ولاء شخصية بمقاس A4 عمودي، جاهزة للتنزيل والطباعة.':'ورقة A4 أفقية واحدة: نصفها رسالة الإهداء ونصفها شهادة الشكر والتقدير.';
 $('resultPanel').classList.toggle('card-mode',card);$('downloadResult').textContent=card?'تنزيل بطاقة الولاء (PNG)':'تنزيل الشهادة (PNG)';$('resultBack').textContent=card?'تعديل البطاقة':'تعديل الرسالة';$('resultNote').textContent=card?'يمكنك حفظ البطاقة بصيغة PDF من نافذة الطباعة.':'يمكن قصّ الورقة من الخط المتقطع: نصف للرسالة ونصف للشهادة.';
 changeScreen('resultScreen',3);refreshPreview();button.disabled=false
}
$('resultBack').onclick=()=>resultType==='card'?openLoyalty():openCompose(false);
$('again').onclick=()=>{state.parts=[null,null,null,null];state.relation='';state.quote=null;state.tab=0;editReturn=null;changeScreen('profile',0)};
$('downloadResult').onclick=async()=>{
 const canvas=$('resultCanvas');const nice=state.name.replace(/[^\p{L}\p{N}\p{M}]+/gu,'_');const filename=(resultType==='card'?'بطاقة_ولاء_':'رسالة_وشهادة_')+nice+'.png';
 if(canvas.toBlob){canvas.toBlob(blob=>{if(!blob)return;const link=document.createElement('a');const url=URL.createObjectURL(blob);link.href=url;link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),3000)},'image/png')}
 else {const link=document.createElement('a');link.href=canvas.toDataURL('image/png');link.download=filename;link.click()}
};
$('printResult').onclick=()=>{
 const card=resultType==='card';const print=$('printArea');print.classList.toggle('portrait',card);
 $('printPageStyle').textContent='@page{size:A4 '+(card?'portrait':'landscape')+';margin:0}';
 const im=$('printImage');const src=$('resultCanvas').toDataURL('image/png');const invoke=()=>window.print();im.onload=()=>{im.onload=null;invoke()};im.src=src;if(im.complete&&im.naturalWidth){im.onload=null;invoke()}
};
function zoom(canvas){if(!canvas.width)return;activeZoomCanvas=canvas;$('zoomImage').src=canvas.toDataURL('image/png');$('zoomOverlay').hidden=false;$('zoomClose').focus()}
function closeZoom(){$('zoomOverlay').hidden=true;activeZoomCanvas=null}
$('zoomLetter').onclick=()=>zoom($('letterPreview'));$('zoomCard').onclick=()=>zoom($('cardPreview'));
['letterPreview','cardPreview','resultCanvas'].forEach(id=>{$(id).onclick=()=>zoom($(id));$(id).tabIndex=0;$(id).addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom($(id))}})});
$('zoomClose').onclick=closeZoom;$('zoomOverlay').addEventListener('click',e=>{if(e.target===$('zoomOverlay'))closeZoom()});window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('zoomOverlay').hidden)closeZoom()});
syncParticipantFields();window.addEventListener('pageshow',syncParticipantFields);changeScreen('home');
