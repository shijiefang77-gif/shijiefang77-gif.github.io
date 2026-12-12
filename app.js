(()=>{
'use strict';

const file=name=>'media/'+name;
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const ext=(url,name)=>'<a href="'+url+'" rel="noreferrer noopener" target="_blank">'+name+'</a>';
const email='shijiefang77@gmail.com',bili='https://space.bilibili.com/31283995/';
const copy={
 replay:['重播','Replay'],watchMore:['浏览作品','Browse films'],
 home:['首页','Home'],works:['作品','Films'],about:['简历','Résumé'],contact:['联系','Contact'],
 role:['AI 影像  /  导演  /  摄影','AI FILMMAKER  /  DIRECTOR  /  DP'],watch:['播放 Showreel','Play showreel'],
 more:['全部作品','All films'],timeline:['实拍时间轴','Explore the reel'],tip:['拖动胶片预览画面','Drag the filmstrip to preview'],playAt:['从这里播放','Play from here'],selected:['精选作品','Selected work'],selectedsub:['SELECTED WORK',''],
 back:['向前浏览','Scroll back'],forward:['向后浏览','Scroll forward'],prior:['上一部','Previous film'],after:['下一部','Next film'],close:['关闭','Close']
};
const cat=[['全部','All'],['AI 影像','AI films'],['商业广告','Commercials'],['纪录片','Documentary'],['社交短片','Social'],['作品集','Showreel']];
const works=[
 ['haze',[1,4],'00:56',['看不到','Can’t See'],['全 AI 音乐短片 · 竖屏','Full AI music video · Vertical'],['全 AI 制作','Fully AI-generated'],['从烟霾中的教室到家里的卧室，飞起的试卷、手机和防毒面具跟着歌词依次出现。','Haze fills the classroom and loose paper swirls through the air. The scene shifts to a bedroom, a phone and a gas mask.']],
 ['future',[1],'00:15',['长大以后','When I Grow Up'],['全 AI 短片','Full AI short'],['全 AI 制作','Fully AI-generated'],['一束顶光下，男孩抬头，望见戴着同一顶帽子的摄影师。两个年龄，一次对视。','Under a single light, a boy looks up at a cameraman wearing the same cap. Two ages meet in one glance.']],
 ['crowd',[1],'00:32',['人群','The Crowd'],['全 AI 短片','Full AI short'],['全 AI 制作','Fully AI-generated'],['镜头从一个人的脸退到整齐排列的人群。一个动作传到后排，几百件条纹衫连成一片。','The camera pulls back from a single face to rows of striped shirts. A movement travels from the front row to the back.']],
 ['stage',[1,4],'00:15',['聚光灯下','In the Spotlight'],['全 AI 短片 · 竖屏','Full AI short · Vertical'],['全 AI 制作','Fully AI-generated'],['镜头推近看台上的一张脸，转到人物背后。顺着他的视线，舞台上的另一张脸渐渐清晰。','A close-up in the stands gives way to an over-the-shoulder view. Across the crowd, another face comes into focus.']],
 ['breath',[2],'01:21',['出口成“香”','A Breath of Freshness'],['品牌广告','Commercial'],['导演、分镜与剪辑 · 主创','Direction, storyboards and editing · Lead creator'],['借一场电影院里的约会，将难以启齿的尴尬转化为一支牙膏广告，以对视、反应镜头和停顿铺垫结尾反转。2022 年 7 月获第 14 届全国大学生广告艺术大赛云南赛区一等奖。','A cinema date turns into an awkward test of fresh breath. Glances and pauses set up the final reveal. First prize in the Yunnan division of the 14th National Advertising Art Design Competition for College Students, July 2022.']],
 ['noir',[1,2],'00:35',['NOIR NOODLES','NOIR NOODLES'],['AI 概念广告 · 三部曲','AI spec campaign · Three films'],['独立创作 · UKM 硕士实践项目','Independent production · UKM master’s project'],['同一款虚构产品，三次拍摄构想。把杯身文字、面条被提起的动作和切镜前后的构图放在一起比较，观察生成画面在哪些地方失去连续性。','Three takes on a fictional noodle brand. Compare the label, the lift of the noodles and the framing across cuts to see where AI-generated shots lose continuity.']],
 ['laos',[3],'03:13',['6·26 湄公河流域六国禁毒合作论坛纪录片','6·26 Mekong Six-Nation Anti-Drug Forum Film'],['老挝 · 论坛开幕片','Laos · Opening film'],['项目经理、导演、剪辑 · 论坛官方开幕片','Project manager, director & editor · Official opening film'],['从跨境合作的背景进入当地村落，跟随农户走进田间。影片把实地调研、人物访谈和区域合作的背景放在同一条叙事线上，用于论坛开幕。','The film follows local farmers into their fields in Laos. Location research and interviews bring the regional cooperation programme down to a human scale.']],
 ['festival',[3],'01:22',['景颇·目瑙纵歌','Manau Festival'],['人文纪录 · 节选','Cultural documentary · Excerpt'],['本科毕业作品','Graduation film'],['翻动的书页引出云南山间的村落。镜头越过云海，来到舞场上方，队伍在俯拍中汇成流动的曲线。','A turning page leads into the hills of Yunnan. Aerial views of the dance ground reveal patterns made by the moving crowd.']],
 ['river',[3],'02:28',['大河安澜','Along the Mekong'],['6·26 湄公河流域六国禁毒合作论坛专题片 · 节选','Forum companion film · Excerpt'],['编导、剪辑','Director & editor'],['河流连接沿岸的城镇和村庄。航拍交代空间，采访和田间的劳动把视线带回具体的人。此处选取原片中的一段。','Aerial views trace the river between towns and villages. Interviews and scenes of work in the fields bring the focus back to the people living along its banks.']],
 ['reel',[5,2,3],'02:00',['实拍作品集锦','Live-action reel'],['品牌、人物与现场','Brands, people and live events'],['导演、摄影与后期 · 分项目参与','Direction, camera and post across selected projects'],['从汽车漆面的反光到网球场上的发球，再到舞台演出现场。选择章节可跳到对应片段。','From light on a car bonnet to a tennis serve and a live performance. Jump to a sequence using the chapter links.']],
].map(([id,cats,time,title,type,role,desc])=>({id,cats,time,title,type,role,desc}));
// Vertical shorts: id, group, length, date, title, type, description, Instagram views [zh, en], post, related project
const shorts=[
 ['s-hazeabcd',0,'00:53','2026.10',['一声 SORRY 都没有','Not Even a Sorry'],['AI 歌曲改编','AI song parody'],['把《甲乙丙丁》改写成烟霾版。艺人实拍口型表演，烟雾、歌词字幕与声音后期合成。','A haze version of a Mandarin ballad. Live lip-sync performance with smoke, lyrics and music added in post.'],['165 万','1.65M'],'DeT7I1hCNcm','jaspers'],
 ['s-hazegugu',0,'00:46','2026.10',['世上最蒙的 MV','The Haziest MV Ever'],['AI 歌曲改编','AI song parody'],['人物从实拍素材中抠出，放进橙色天空下的街道，烟越来越浓，直到把人完全盖住。','The performer is cut out and placed on a street under an orange sky, until the smoke swallows the frame.'],['149 万','1.49M'],'DejmqbAi983','jaspers'],
 ['s-hazeguci',0,'01:24','2026.10',['歌手 HAZEL FEAR','Hazel Fear'],['AI 歌曲改编','AI song parody'],['一个人的灭火现场：纸巾、锅盖和麦克风轮流上场，火光与烟雾跟着歌词出现。','One performer, one fire. Tissues, a pan lid and a microphone take turns while sparks and smoke follow the lyrics.'],0,'DetrewcCc2p','jaspers'],
 ['s-songs',0,'00:50','2026.04',['太阳与地球 × 地球与陨石','Two Songs at Once'],['歌曲改编','Music parody'],['国语与粤语两首歌同时唱，画面左右分色，歌词各走一边。','A Mandarin and a Cantonese song sung together, with split colour and split lyrics.'],0,'DXG_CtpEmnG'],
 ['s-audition',0,'00:57','2026.03',['重看 14 年前的试镜','Watching My 2012 Audition'],['反应视频','Reaction'],['上面是 2012 年的试镜，下面是 2026 年的自己和朋友。','The 2012 audition on top, the 2026 reaction below.'],0,'DWWFfVAklfq'],
 ['s-iprop',1,'01:29','2026.02',['风水师和疯水师','The Feng Shui Master'],['iProperty 品牌短片','iProperty brand film'],['新年请来一位不太靠谱的风水师，指点一圈之后被赶出了家门。','A family invites a questionable feng shui master home for the new year, then chases him out.'],['141 万','1.41M'],'DUYEMsqkkj6'],
 ['s-mum',1,'01:29','2026.05',['天下的妈妈都一样','All Mums Are the Same'],['Nesh 饮水机短片','Nesh water dispenser'],['一间屋子里的妈妈经典语录，最后落在一杯温水上。','A run of classic mum lines around one apartment, ending with a glass of warm water.'],['101 万','1.01M'],'DX_lqPwyF5M','nesh'],
 ['s-bao1',1,'01:29','2026.12',['包栈第二集 · 试吃与工厂','B.O.D Part 2 · Tasting and Factory'],['包栈品牌短片','B.O.D brand film'],['从试吃蒸笼点心，一路拍到生产车间。','From baskets of dim sum to the production floor.'],0,'Dgchw-Piu5p','bao'],
 ['s-bao2',1,'01:29','2026.12',['包栈第三集 · 新年礼包','B.O.D Part 3 · New Year Gift Box'],['包栈品牌短片','B.O.D brand film'],['礼盒、扑克牌和刮刮乐逐一登场，讨论过程本身就是笑点。','Gift box, playing cards and scratch cards, with the product meeting as the joke.'],0,'Dgm77dViyyZ','bao'],
 ['s-bao3',1,'01:14','2026.12',['包栈 · 新年礼包上市','B.O.D · New Year Gift Box Launch'],['包栈品牌短片','B.O.D brand film'],['暴牙菇来到包栈门店，把礼包里的点心、扑克牌和麻将一件件亮出来。','In character at a B.O.D outlet, Jaspers shows off the food, playing cards and mahjong set in the gift box.'],0,'Dgr9qdPiXIu','bao'],
 ['s-unbox',1,'01:54','2026.09',['香港购物节开箱','Hong Kong Shopping Festival'],['电商品牌短片','E-commerce film'],['先讲清楚“便宜、快、好”怎么选，再把一箱商品逐件开完。','Cheap, fast or good? A quick argument, then a box of products opened one by one.'],0,''],
 ['s-nesh2',1,'00:59','2026.02',['靠男人不如靠自己','Better to Rely on Yourself'],['Nesh 饮水机短片','Nesh water dispenser'],['偶像剧式的靠近与推开，转场后才发现是饮水机广告。','A soap-opera romance that turns out to be a water dispenser commercial.'],0,'DUnbHJoEqi2','nesh'],
 ['s-nesh',1,'00:58','2025.11',['Nesh 代言拍摄日','Nesh Shoot Day'],['Nesh 饮水机短片','Nesh water dispenser'],['跟拍代言照拍摄现场，化妆、看片与产品镜头穿插。','A day at the campaign shoot: make-up, monitors and product shots.'],0,'DQtke3Yku71','nesh'],
 ['s-overalls',1,'01:27','2026.04',['Nesh Ocean Smart Tap','Nesh Ocean Smart Tap'],['Nesh 饮水机短片','Nesh water dispenser'],['从一杯发黄的水讲起，走到滤水系统与智能龙头。','Starts with a glass of yellow water and ends at the filter and smart tap.'],0,'','nesh'],
 ['s-clinic',1,'01:30','2026.04',['Hero 99 洗衣液 · 诊所篇','Hero 99 Detergent · The Clinic'],['洗衣液品牌短片','Detergent brand film'],['同一位病人一次次回到诊所，医生最后开出的“药方”是洗衣液。','A patient keeps coming back to the clinic, until the doctor prescribes a detergent.'],0,''],
 ['s-quiz',2,'01:30','2026.06',['和任贤齐玩猜歌','Guess the Song with Richie Jen'],['演唱会宣传','Concert promotion'],['艺人唱两句，任贤齐猜是自己的哪首歌，歌词逐字打出。','Jaspers sings a line and Richie Jen names his own song.'],0,'','concert'],
 ['s-richie',2,'00:41','2026.05',['任贤齐 × 赖宇涵改歌','Richie Jen × Jaspers Lai'],['演唱会宣传','Concert promotion'],['后台沙发上的改歌对唱，背景一路换到宫殿与金表。','A rewritten duet on a backstage sofa, with the background jumping to palaces and gold watches.'],0,''],
 ['s-stagechair',2,'01:00','2026.06',['怎么看演唱会','How to Watch a Concert'],['演唱会宣传','Concert promotion'],['空场里的一个人，和开场后的舞台对切。','One fan in an empty arena, cut against the show itself.'],0,'','concert'],
 ['s-stage05',2,'00:59','2026.05',['古晋现场','Live in Kuching'],['活动现场','Live event'],['航拍进场，观众上台，最后全场合照。','An aerial arrival, fans on stage and a group photo with the whole crowd.'],0,''],
 ['s-tour',2,'01:01','2026.02',['新春巡演 · 三城同屏','Festive Tour · Three Cities'],['活动现场','Live event'],['新山、吉隆坡、槟城三场活动，用全景镜头同时入场。','Johor Bahru, Kuala Lumpur and Penang entering together on 360 cameras.'],0,''],
 ['s-horseh',2,'00:40','2025.12',['HORSEH · MV 与拍摄现场','HORSEH · MV and On Set'],['幕后花絮','Behind the scenes'],['上面是成片，下面是同一刻的片场。','The finished video on top, the same moment on set below.'],0,'DSZuGD8j02z','bts'],
 ['s-lucky',2,'01:18','2026.01',['槟城马戏团','Circus in Penang'],['演出宣传','Show promotion'],['艺人登上马戏团舞台，先当飞刀靶子，再亲手掷飞刀。','Jaspers joins a circus act, first as the target and then as the knife thrower.'],0,'DT-VjJ9kmhV'],
 ['s-trip1',2,'01:17','2026.07',['古晋 · So High Fashion','Kuching · So High Fashion'],['旅行短片','Travel'],['从古晋的市区地标一路玩过去，最后换上传统服装拍大片。','Past the city landmarks of Kuching to a portrait shoot in traditional dress.'],0,'DbQgYNSCzHr'],
 ['s-trip3',2,'01:25','2026.09',['古晋动物园','Kuching Zoo'],['旅行短片','Travel'],['360 相机贴身跟拍，怕鸡的人逛动物园。','A man afraid of chickens visits a zoo, shot up close on a 360 camera.'],0,'DdMF6xqqIGh'],
 ['s-coffee',2,'01:29','2025.10',['云南咖啡园','Yunnan Coffee'],['旅行短片','Travel'],['一台拍不出画面的相机，和一整片咖啡山谷。','A camera that will not focus, and a whole valley of coffee.'],0,'DQT6pK0kmRS'],
].map(([id,group,time,date,title,type,desc,views,post,parent])=>({id,group,time,date,title,type,desc,views,post,parent,role:parent==='jaspers'?['独立制作 · 艺人出镜','Independent production · Performed by Jaspers Lai']:['拍摄与剪辑','Camera and editing']}));
Object.assign(works.find(w=>w.id==='haze'),{date:'2026.10',views:['120 万','1.2M'],post:'DebvVMtiaLy'});
const byId=id=>works.find(w=>w.id===id)||shorts.find(w=>w.id===id),intro=$('#intro'),viewer=$('#viewer'),film=$('#film'),reach=$('#reach'),rail=$('#rail');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let en=0,filter=0,current='',part=1,page='',paused=reduce,order=[],lastTile=null;
const say=(zh,eng)=>en?eng:zh,txt=t=>t[en],label=(el,s)=>{el.setAttribute('aria-label',s);el.title=s};
const media=(id,p=1)=>id==='noir'&&p>1?'noir'+p:id;
const poster=id=>id, vertical=id=>['stage','haze'].includes(id)||id.startsWith('s-');
works.sort((a,b)=>'haze noir laos future breath crowd festival stage river reel'.indexOf(a.id)-'haze noir laos future breath crowd festival stage river reel'.indexOf(b.id));
const cover=id=>file(({haze:'classroom',stage:'stage-cover',reel:'reel-title'}[id]||id)+'.jpg');
let activeTile=null;
function stopTiles(){if(activeTile)activeTile()}
function tile(w){
 const b=document.createElement('article');b.className='tile'+(vertical(w.id)?' tall':'');b.dataset.film=w.id;
 const title=txt(w.title),sub=txt(w.type),src=cover(w.id);
 const watch=say('播放','Play ')+title,info=say('项目详情','Details');
 b.innerHTML='<button class="frame" data-film="'+w.id+'" aria-label="'+watch+'"><img src="'+src+'" alt="" loading="lazy" draggable="false"><span class="hoverplay">'+icon('play')+'</span><time class="duration">'+w.time+'</time><i class="previewLine"></i></button><a class="tileCaption" href="#project/'+w.id+'" aria-label="'+title+' · '+info+'"><span><span class="label">'+title+'</span><span class="sub">'+sub+'</span></span><span class="creditRole">'+txt(w.role)+'</span><span class="toInfo"><span>'+info+'</span>'+icon('next')+'</span></a>';
 let timer,v;
 const stop=()=>{clearTimeout(timer);if(v){v.pause();v.removeAttribute('src');v.load();v.remove();v=null}b.classList.remove('previewing');if(activeTile===stop)activeTile=null};
 const start=()=>{
  if(reduce||document.hidden||viewer.open||finder.open||rail.classList.contains?.('dragging'))return;
  stopTiles();activeTile=stop;
  timer=setTimeout(()=>{
   v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.src=file(w.id+'-p.mp4');
   const preview=v;v.onplaying=()=>{if(v!==preview)return;v.classList.add('ready');b.classList.add('previewing')};
   v.ontimeupdate=()=>{if(v)b.style.setProperty('--preview',(v.currentTime/(v.duration||1))||0)};
   b.firstChild.append(v);v.play().catch(()=>{if(v===preview)stop()})
  },180)
 };
 b.onpointerenter=e=>{if(e.pointerType==='mouse')start()};b.onpointerleave=stop;
 b.onfocusin=e=>{if(e.target.matches(':focus-visible'))start()};b.onfocusout=stop;
 b.onclick=e=>{stop();if(e.target.closest('a'))e.stopPropagation()};b.ondragstart=()=>false;
 return b
}
const proof=()=>[
 ['jaspers',say('4300 万+ 播放','43M+ views'),say('为赖宇涵（Jaspers）拍摄并剪辑短视频，10 支破百万','Short videos shot and edited for Jaspers Lai, 10 past one million')],
 ['noir',say('硕士 CGPA 3.75','Master’s CGPA 3.75'),say('UKM 创意媒体技术在读，研究 AI 商业视频','In progress at UKM, Creative Media Technology, researching AI commercials')],
 ['film1',say('2 部贺岁电影','2 feature films'),say('《一路金喜》《黄金囍事》，2027 年贺岁片，待上映','Camera, aerials and behind the scenes. Unreleased, scheduled for 2027')],
 ['laos',say('官方开幕片','Official opener'),say('6·26 湄公河流域六国禁毒合作论坛，项目经理兼导演','6·26 Mekong six-nation anti-drug forum, managed and directed')],
].map(([id,big,small])=>'<a href="#project/'+id+'"><b>'+big+'</b><span>'+small+'</span></a>').join('');
const degree=()=>'<div class="degree"><h3>'+say('创意媒体技术硕士','Master of Creative Media Technology')+'</h3><p class="uni">'+say('马来西亚国民大学（UKM）· 在读','Universiti Kebangsaan Malaysia (UKM) · In progress')+'</p><dl><div><dt>CGPA</dt><dd>3.75<small> / 4.0</small></dd></div><div><dt>'+say('预计毕业','Expected')+'</dt><dd>2027.02</dd></div></dl><p>'+say('研究 AI 商业视频在语义、视觉与时间上的一致性：识别失败镜头，并通过分镜、视觉参考与提示词迭代加以修正。','Research on semantic, visual and temporal consistency in AI commercials: identifying failed shots and correcting them through storyboards, references and prompt revision.')+'</p></div>';
const steps=()=>'<ol class="steps">'+[
 ['脚本与分镜','Script and boards','歌曲改编、歌词与画面设计','Adaptation, lyrics and visual design'],
 ['参考与关键帧','References','确立人物、产品与光线基准','Define character, product and lighting'],
 ['提示词','Prompts','编写、测试与迭代','Write, test and revise'],
 ['镜头生成','Shots','生成与筛选动态镜头','Generate and select moving shots'],
 ['口型同步','Lip-sync','人声与口型精准匹配','Match vocals to mouth movement'],
 ['成片','Finish','剪辑、调色与交付','Edit, colour and delivery']
].map(([z,e,a,b])=>'<li><b>'+say(z,e)+'</b><span>'+say(a,b)+'</span></li>').join('')+'</ol>';
const kit=()=>'<div class="kit"><p><b>'+say('已用于商业项目','Used in commercial work')+'</b>'+say('即梦、可灵、Higgsfield','Jimeng, Kling, Higgsfield')+'</p><p><b>'+say('可独立使用或已试用','Working knowledge or tested')+'</b>Midjourney, ComfyUI, Seedance, Runway, Veo, Stable Diffusion, Flux, Nano Banana, ElevenLabs, HeyGen</p></div>';
const lab=()=>'<div class="rowtitle"><h2><span>'+say('AI 影像与硕士研究','AI film and research')+'</span></h2><a class="labLink" href="#project/noir">'+say('研究项目','The project')+'</a></div><div class="labTop"><div>'+degree()+kit()+'</div><div class="labFilms">'+[[0,'00:35'],[1,'00:30'],[2,'00:32']].map(([i,t])=>'<button data-film="noir" data-episode="'+(i+1)+'" aria-label="'+say('播放','Play ')+'NOIR NOODLES '+(i+1)+'"><img loading="lazy" alt="" src="'+file('still-noir'+i+'.jpg')+'"><span>'+icon('play')+t+'</span></button>').join('')+'<p>'+say('硕士实践项目 NOIR NOODLES：同一款虚构产品，三支 AI 广告','Master’s project NOIR NOODLES: one fictional product, three AI commercials')+'</p></div></div>'+steps();
function arrows(){
 const pitch=rail.children[1]?.offsetLeft-rail.children[0]?.offsetLeft;
 const at=pitch?Math.max(0,Math.round(rail.scrollLeft/pitch)):0;
 const end=Math.min(works.length,at+(pitch?Math.max(1,Math.round(rail.clientWidth/pitch)):4));
 $('#railCount').textContent=String(at+1).padStart(2,'0')+'–'+String(end).padStart(2,'0')+' / '+works.length;

 const r=$('#railBar');r.style.width=100*rail.clientWidth/Math.max(rail.scrollWidth,1)+'%';r.style.transform='translateX('+100*rail.scrollLeft/Math.max(1,rail.clientWidth)+'%)';
 $('#back').disabled=rail.scrollLeft<3;
 $('#forward').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-3;
}
rail.onscroll=arrows;window.addEventListener('resize',arrows);
for(const [id,dir] of [['back',-1],['forward',1]])$('#'+id).onclick=()=>{
 const cards=rail.children;
 rail.scrollBy({left:dir*(cards[1].offsetLeft-cards[0].offsetLeft)*(innerWidth>900?2:1),behavior:reduce?'instant':'smooth'})
};
function shortCard(id){
 const w=byId(id),title=txt(w.title),views=w.views?'<span class="views">'+w.views[en]+say(' 播放',' views')+'</span>':'';
 return '<button class="shortCard" data-film="'+id+'" aria-label="'+say('播放','Play ')+title+'"><span class="frame"><img loading="lazy" alt="" src="'+file(id+'.jpg')+'">'+views+'<span class="hoverplay">'+icon('play')+'</span><span class="duration">'+w.time+'</span></span><span class="label">'+title+'</span><span class="sub">'+txt(w.type)+(w.date?' · '+w.date:'')+'</span></button>'
}
const wall=ids=>'<div class="shorts">'+ids.map(shortCard).join('')+'</div>';
const groupIds=g=>shorts.filter(s=>s.group===g).map(s=>s.id);
function posts(){
 if(filter===2)return '<h3>'+say('品牌短片 · 竖屏','Brand shorts · Vertical')+'</h3>'+wall(groupIds(1));
 if(!filter)return '<div class="wallHead"><h3>'+say('社交短片','Social shorts')+'</h3><button id="allShorts">'+say('查看全部 '+(shorts.length+1)+' 支','All '+(shorts.length+1)+' shorts')+icon('next')+'</button></div>'+wall(['s-hazeabcd','s-hazegugu','s-iprop','s-mum','s-quiz','s-bao1']);
 return [[say('喜剧与歌曲改编','Comedy and song parodies'),['haze',...groupIds(0)]],[say('品牌合作','Brand collaborations'),groupIds(1)],[say('演出、活动与旅行','Shows, events and travel'),groupIds(2)]].map(([name,ids])=>'<h3>'+name+'<small>'+ids.length+'</small></h3>'+wall(ids)).join('')
}
function chaptersSection(){
 const list=[['car',12,'理想汽车品牌宣传片','Li Auto','产品摄影与后期','Camera and post'],['tennis',33,'昆明网球俱乐部宣传片','Kunming Tennis Club','项目经理、导演','Project manager and director'],['wedding',99,'婚礼纪实','Wedding film','现场影像','Live event']];
 return '<h3>'+say('实拍集锦 · 章节','Live-action reel · Chapters')+'</h3><div class="chapters">'+list.filter(([art])=>filter!==2||art!=='wedding').map(([art,sec,zh,eng,a,b])=>'<button class="tile" data-film="reel" data-at="'+sec+'"><span class="frame"><img loading="lazy" alt="" src="'+file(art+'.jpg')+'"><span class="duration">'+Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+'</span><span class="hoverplay">'+icon('play')+'</span></span><span class="label">'+say(zh,eng)+'</span><span class="sub">'+say(a,b)+'</span></button>').join('')+'</div>'
}
function catalog(){
 stopTiles();
 $('#filters').replaceChildren(...cat.map((c,i)=>{
  const b=document.createElement('button');b.textContent=txt(c);b.className=i===filter?'chosen':'';b.setAttribute('aria-pressed',String(filter===i));b.onclick=()=>{filter=i;catalog();$('#filters').children[i].focus({preventScroll:true})};return b
 }));
 $('#catalog').replaceChildren(...(filter===4?[]:(lead=>lead?[byId('reel'),...works.filter(w=>w.id!=='reel')]:works)(!filter||filter===5).filter(w=>!filter||w.cats.includes(filter))).map(tile));$('#catalog').classList.toggle('lead',!filter||filter===5);$('.layoutMode').hidden=filter===4;
 $('#social').innerHTML=([0,2,4].includes(filter)?posts():'')+([0,2].includes(filter)?chaptersSection():'');if($('#allShorts'))$('#allShorts').onclick=()=>{filter=4;catalog();scrollTo(0,0);$('#filters').children[4].focus({preventScroll:true})};
 $('#social').style.marginTop=filter===4?'0':''
}
const moments={"haze": [2.4, 23, 48.5], "reel": [9, 39, 93], "car": [10.9, 12, 14.3], "tennis": [34, 38.6, 40.1], "laos": [60, 110, 183], "breath": [4, 17, 28], "festival": [54, 66, 73], "river": [44, 81, 118], "stage": [1, 7.6, 11], "future": [2.7, 7, 12], "crowd": [5, 17, 28], "noir": [2.25, 13, 17.8]};
const cases=(language=en)=>{
const S=(zh,eng)=>language?eng:zh,txt=pair=>pair[language];
return [
['haze','AI','2026.10',S('看不到','Can’t See'),S('全 AI 音乐短片','All-AI music short'),S('教室被烟霾笼罩，学生戴上防毒面具。镜头转进卧室，校服、手机和飞起来的试卷把两个空间连在一起。','Haze fills a classroom. A student reaches for a gas mask. A uniform, a phone and loose sheets of paper carry the story into a bedroom.'),S('全 AI 制作。人物在教室与卧室间切换，近景表情、口型和蓝白歌词字幕跟随歌曲节奏。','Fully AI-produced. Facial expressions, lip movements and blue-and-white lyric captions follow the song across two settings.'),S('为艺人赖宇涵（Jaspers）制作，发布于其 Instagram，播放 120 万次（截至 2026 年 12 月 12 日）。','Made for entertainer Jaspers Lai and published on his Instagram, with 1.2 million views (12 December 2026).')],
['jaspers','music','2026.10',S('赖宇涵（Jaspers）AI 歌曲改编短视频','Jaspers Lai · Music parodies'),S('歌曲改编与视频制作','Music adaptation & production'),S('为艺人赖宇涵（Jaspers）制作三支音乐短片，其 TikTok、Facebook、Instagram、YouTube 粉丝合计约 124 万（截至 2026 年 12 月 12 日）。艺人出镜完成实拍口型表演，歌曲与影像围绕这段表演展开。','Three shorts built around live-action lip-sync performances by entertainer Jaspers Lai, who has about 1.24 million followers across TikTok, Facebook, Instagram and YouTube (12 December 2026).'),S('方世杰独立改编歌词、完成 AI 编曲，设计脚本与画面，生成动态镜头，完成表演与音乐的口型同步、剪辑和调色。','Shijie adapted the lyrics, arranged the music with AI, wrote the scripts, designed and generated the shots, synced the performance, edited and graded the films.'),S('其中两支的多平台播放量均超过 150 万。自 2025 年 9 月起，为其拍摄并剪辑的短视频在 Instagram、Facebook、TikTok 累计播放超过 4300 万次（截至 2026 年 12 月 12 日）。','Two of the three have each passed 1.5 million views across platforms. Since September 2025, the videos shot and edited for him have drawn more than 43 million views across Instagram, Facebook and TikTok (12 December 2026).')],
['laos','doc','2024.06',S('6·26 湄公河流域六国禁毒合作论坛纪录片','6·26 Mekong Six-Nation Anti-Drug Forum Film'),S('项目经理、导演、剪辑','Project manager, director & editor'),S('为 6·26 湄公河流域六国禁毒合作论坛制作的开幕纪录片。沿着湄公河进入村落和农田，讲述当地农户改种经济作物后的生活与区域合作。','A documentary made on location in Laos for the 6·26 Mekong six-nation anti-drug cooperation forum. It follows the Mekong into villages and farmland, showing how farmers moved to alternative crops and how the region works together.'),S('带队赴老挝实地调研与摄制，协调中、老、缅、泰、柬、越六国相关方，负责叙事结构并统筹后期制作。','Directed the film, led field research, developed the narrative and supervised how interviews and location footage came together in post.'),S('成片获选为论坛官方开幕片，由老挝国家电视台播出并存档。','Selected as the forum’s official opening film, broadcast and archived by Lao National Television.')],
['film1','cinema','2026.07 – 2026.08',S('一路金喜','A Bit Crazy Journey'),S('第三摄像、无人机摄影、幕后记录','Camera C, aerial cinematography & BTS'),S('赖宇涵（Jaspers）首次执导的贺岁电影，由晟创娱乐出品，Filmforce Studio 联合制作。','A festive feature directed by Jaspers Lai, produced by SunStrong Entertainment with Filmforce Studio.'),S('全程跟组并兼任三个岗位：负责第三机位的地面拍摄，为正片拍摄无人机画面，同时记录片场幕后。','On set for the entire shoot. Operated the third camera on the ground, captured aerial footage for the feature and documented production behind the scenes.'),S('2027 年贺岁片，待上映。','Unreleased. Scheduled for 2027.')],
['bao','brand','2026.11 – 2026.12',S('包栈品牌短片','B.O.D brand films'),S('拍摄与剪辑','Camera & editing'),S('赖宇涵（Jaspers）出镜试吃、对谈与探访生产车间的竖屏餐饮品牌系列短片。','Vertical food videos featuring Jaspers Lai tasting products on camera.'),S('拍摄人物对话、食物和反应镜头，剪辑成适合竖屏观看的品牌短片。','Shot the dialogue, products and reactions and edited the sequences for vertical viewing.'),S('本页可直接观看三支成片。','Three finished videos, all playable on this page.')],
['film2','cinema','2026.09 – 2026.10',S('黄金囍事','Gold Marriage'),S('幕后摄影','Behind-the-scenes camera'),S('马来西亚与中国香港合拍的贺岁喜剧，由东方影业及 Enotech Films 出品。','A festive comedy co-produced by Malaysia and Hong Kong, China, directed by Mak Ho Pong.'),S('全程跟组，负责片场幕后摄影，记录电影制作现场与剧组工作过程。','On set for the entire shoot. Captured behind-the-scenes footage of the production and the crew at work.'),S('2027 年贺岁片，待上映。','Unreleased. Scheduled for 2027.')],
['noir','AI','2026.10','NOIR NOODLES',S('独立创作、硕士研究','Independent production & research'),S('以同一款虚构食品品牌为主角，制作三支 AI 概念广告。三次创作都需要让包装文字、食物外观和人物动作在不同镜头中保持一致。','Three AI concept ads for a fictional noodle brand explore how packaging, food and movement stay consistent between shots.'),S('设计分镜与视觉参考，生成和筛选镜头，修订提示词并完成剪辑。研究记录了包装文字漂移、动作中断等问题，以及每次调整对成片的影响。','Designed boards and references, generated and selected shots, revised prompts and edited the films. The research tracked label drift and broken motion across revisions.'),S('共三支独立成片，可分别播放。','Three individual films. Each frame opens a different one.')],
['breath','brand','2022.07',S('出口成“香”','A Breath of Freshness'),S('导演、分镜与剪辑','Director, storyboard artist & editor'),S('一支以电影院约会为背景的牙膏广告。两人的距离越近，交谈就越显尴尬。','A toothpaste commercial set on a cinema date. As two people move closer together, speaking becomes increasingly awkward.'),S('担任主创，负责导演、分镜设计与剪辑。通过视线变化、反应镜头与停顿节奏设计喜剧效果。','Lead creator responsible for direction, storyboards and editing. Changes of eyeline, reaction shots and pauses set up the reveal.'),S('2022 年 7 月获第 14 届全国大学生广告艺术大赛云南赛区一等奖。','First prize, Yunnan division of the 14th National Advertising Art Design Competition for College Students, July 2022.')],
['concert','music','2026.05',S('任贤齐《齐迹 2026》巡回演唱会汕头站','Richie Jen · Shantou'),S('演唱会宣发与幕后制作','Concert promotion & BTS'),S('2026 年 5 月 22 日至 24 日，与演唱会主办方合作，为汕头站制作社交媒体内容。','Worked with the concert organiser in Shantou from 22 to 24 May 2026 to produce social coverage of the tour.'),S('现场拍摄演唱会宣发内容与幕后花絮，完成后期制作。','Shot promotional material and backstage footage on location and handled post-production.'),S('交付两支成片，发布于赖宇涵（Jaspers）的 Instagram 账号。','Two finished videos published on Jaspers Lai’s Instagram.')],
['bts','music','2025.12',S('赖宇涵（Jaspers）贺岁歌曲幕后花絮','Jaspers Lai · Music BTS'),S('幕后摄影','Behind-the-scenes camera'),S('拍摄《Lucky Lucky Happy Happy》与《HORSEH》两首贺岁歌曲的个人幕后素材。','Behind-the-scenes coverage of Lucky Lucky Happy Happy and HORSEH.'),S('跟随赖宇涵（Jaspers）在歌曲拍摄现场记录表演及幕后过程。','Filmed Jaspers Lai on set during the two music productions.'),''],
['mcd','brand','2025.11',S('麦当劳商业短片','McDonald’s commercial short'),S('现场摄像与制作协调','Camera & production coordination'),S('为麦当劳（马来西亚）拍摄的商业短片。','A commercial short for McDonald’s in Malaysia.'),S('负责现场摄影机操作，并与制作团队协调拍摄后勤。','Operated the camera on set and coordinated shoot logistics with the production team.'),''],
['nesh','brand','2025.10',S('Nesh 饮水机品牌短片','Nesh water dispenser films'),S('品牌摄像与后期','Commercial camera & post'),S('为马来西亚饮水机品牌 Nesh 制作社交媒体宣传内容。','Social media campaigns for water dispenser brand Nesh in Malaysia.'),S('自 2025 年 10 月起分批完成产品与人物拍摄、剪辑及后期制作。','Product and talent footage, editing and post, delivered in batches since October 2025.'),S('本页可直接观看四支成片。','Four finished videos, all playable on this page.')],
['car','brand','2023.04',S('理想汽车品牌宣传片','Li Auto brand film'),S('产品摄影与后期','Product cinematography & post'),S('云南拍摄的汽车品牌推广项目。公路上的车身从画面一端驶向另一端，随后切到前灯和漆面细节。','An automotive campaign in Yunnan. An overhead road shot gives way to close details of the front light and bodywork.'),S('与汽车营销团队合作，负责产品画面的拍摄与后期制作。','Worked with the automotive marketing team on product cinematography and post-production.'),S('作品集收录品牌推广片段，可直接跳至汽车镜头。','An excerpt is available in the showreel.')],
['tennis','brand','2023.05',S('昆明网球俱乐部宣传片','Kunming Tennis Club film'),S('项目经理、导演','Project manager & director'),S('为昆明网球俱乐部拍摄宣传片。俯拍球场的色块与线条，再贴近球员，呈现挥拍与移动。','A promotional film for a tennis club in Kunming. Overhead court patterns give way to players’ footwork and swings.'),S('负责项目管理与导演工作，独立完成创意构思、主体拍摄和最终剪辑。','Managed and directed the project, developing the concept, shooting the principal footage and editing the final film.'),S('作品集收录网球场与球员片段。','The reel includes an excerpt from the club film.')],
['river','doc','2024.06',S('大河安澜','Along the Mekong'),S('编导、剪辑','Director & editor'),S('与论坛开幕片同属一个项目的专题片，从河流与城镇的空间关系，转向沿岸居民的日常生活。','A companion film to the forum opener, moving from riverside towns into the daily lives of residents.'),S('实习期间参与编导工作并完成剪辑。播放器内可查看原片片尾署名。','Worked on direction and edited the film during an internship. The end credit is available in the player.'),''],
['festival','doc','2023.07',S('景颇·目瑙纵歌','Manau Festival'),S('本科毕业作品','Graduation film'),S('书页翻开，镜头越过云雾中的群山，来到舞场上空。人群沿着弯曲的队列前进。回到地面，能看清舞步和服饰。','A page turns, revealing cloud-covered hills and then a dance ground. Overhead patterns resolve into individual steps and costumes.'),S('本科毕业作品，以动画与实拍结合的形式记录云南景颇族目瑙纵歌节。节选呈现节庆场面的航拍全景与地面人群。','An undergraduate graduation film combining animation and live action. The excerpt combines aerial and ground views of the Jingpo festival in Yunnan.'),''],
['fraud','doc','2025.01 – 2025.05',S('反诈公益片','Anti-fraud campaign'),S('联合导演、摄像与后期','Co-director, camera & post'),S('在云南留白文化传播实习期间，参与云南广播电视台合作的反诈公益项目。','A public information campaign with Yunnan TV during an internship at Liubai.'),S('参与脚本策划，联合执导并完成现场拍摄，参与后期叙事剪辑。','Contributed to the script, co-directed the production, shot on location and worked on the edit.'),''],
['paint','brand','2023.03',S('防水涂料品牌广告','Waterproof coating commercial'),S('导演与摄像','Director & camera'),S('云南防水涂料品牌的产品演示广告。','A product demonstration for a waterproof coating brand in Yunnan.'),S('负责导演和摄像，将产品实拍演示与数字视觉效果结合，呈现涂料性能。','Directed and shot the product demonstration, combining live footage and visual effects to show how the coating works.'),''],
...['crowd','stage','future'].map(k=>{const w=byId(k);return [k,'AI',{crowd:'2026.09',stage:'2026.10',future:'2026.08'}[k],txt(w.title),txt(w.type),txt(w.desc),S('全 AI 制作。','Fully AI-generated.'),S('完整短片','Full short film')+' · '+w.time+' · '+(vertical(k)?'9:16':'16:9')]}),
['reel','reel','2026.03','Showreel',S('导演、摄影与后期','Direction, camera & post'),S('一组实拍项目，包含品牌广告、运动、演出、纪录片和婚礼。','A selection of brand, sports, performance, documentary and wedding work.'),S('方世杰按项目分别担任导演、摄影和后期制作。','Shijie contributed direction, camerawork and post-production across different projects.'),S('原版作品集。','Original reel.')+' · 1920 × 1080']
].map(p=>{const at=places[p[0]]||['马来西亚','Malaysia'];return p[0]==='reel'?p:[p[0],p[1],txt(at)+' · '+p[2].split(/ [–\/] /)[0],...p.slice(3)]}) };
const YN=['中国云南','Yunnan, China'],LA=['老挝','Laos'],places={laos:LA,river:LA,festival:YN,breath:YN,car:YN,tennis:YN,paint:YN,fraud:YN,concert:['中国广东','Guangdong, China']};
const notes={
haze:[
 ['一句歌词，双重语义','One line, two meanings','“看不到”首次出现时，指烟霾遮蔽教室；试卷飞起后，同一句歌词转而指向消失的作业。前半段以近景保证口型清晰，随后切至俯拍，让空课桌与散落的试卷同时入画。','The first “can’t see” is about haze filling the room. Once the papers take off, it is about the homework. Close-ups keep the lips readable before a high angle reveals the empty desks.']],
jaspers:[
 ['真人表演 + 生成画面','Live performance, generated world','艺人负责实拍口型表演，其余环节由方世杰独立完成：改编歌词，使笑点与节拍对应；将歌词划分为“真人出镜”与“生成镜头”两类；最后以人声为基准剪辑，在保证口型同步的同时，为笑点预留反应时间。','Jaspers filmed the lip-sync. Shijie rewrote the lyrics so the punchlines fall on the beat, split the lines between performance and generated shots, then cut everything to the vocal.'],
 ['数据说明','About the numbers','“超过 150 万”按多平台播放量合计，仅指真人出镜的歌曲改编短片，不含全 AI 作品；“4300 万”为 2025 年 9 月以来其拍摄剪辑的全部短视频合计。','The 1.5 million figure combines platforms and covers the live-performance parodies only, not the fully generated work. The 43 million figure covers every video shot and edited for him since September 2025.']],
laos:[
 ['以人物承载议题','From policy to people','影片需在三分钟内阐明一项跨国议题。叙事从边境巡逻与农田展开，逐步聚焦当地农户的生计，以具体人物呈现区域合作。','Three minutes to explain a cross-border issue. The film starts with river patrols and farmland, then narrows to local farmers and their livelihoods.']],
noir:[
 ['三支广告，一套方法','Three films, one method','第一支建立流程，把失败样本整理成九条制作指南；第二支重点检查夹面动作在切镜前后是否连贯；第三支重新聚焦包装，检验杯身文字在不同景别中是否一致。','Film 01 set up the process and turned failed takes into nine production guidelines. Film 02 tested whether the noodle lift stays continuous across cuts. Film 03 returned to the pack to check the label at every shot size.'],
 ['复核流程','Review','生成前固定视觉参考，生成时逐镜比对，成片后进行连续审看。问题按语义、视觉、时间三类记录。','References are fixed before generation, compared shot by shot, then reviewed in sequence. Issues are logged as semantic, visual or temporal.']],
breath:[
 ['将口气可视化','Making bad breath visible','口气无法直接拍摄，但可以通过人物反应呈现。从购票、落座到近距离交谈，两人的距离逐步缩短，观众先看到对方的表情，再理解尴尬的来源。全片使用 RED 电影机拍摄。','Bad breath cannot be filmed directly, but a reaction can. The distance between two people closes from ticket window to whisper, and the face gives it away first. Shot on RED.']],
crowd:[
 ['群体动作控制','Directing a generated crowd','难点在于群体动作的同步。前后排依次俯身，条纹方向随之变化，任何不同步之处都会格外明显。','The hard part is the group. Rows bend in turn and the stripes shift with them, so any figure out of sync shows immediately.']],
future:[
 ['同一顶帽子','The same cap','男孩和摄影师戴着同一顶帽子，站在同一束顶光下。直到最后一个镜头，摄影机和无人机才清晰可见，揭示他长大后的职业。','The boy and the cameraman share a cap and a single top light. The camera and drone only come into focus in the last shot, which tells you what he grew up to do.']]
};
const employers=[
[['云南广播电视台国际频道','Yunnan TV International'],['编导 / 摄像 / 后期实习','Directing, camera & post intern'],'2023.12 – 2024.12',
 ['面向国际观众制作新闻与纪录片，完成选题策划、外景拍摄与剪辑输出；作品包括老挝第二十一届木棉节专题纪录片（2024.01）与第四届 6·26 国际禁毒半程马拉松专题片（2024.06）。','Planned, shot, edited and delivered news and documentaries for international audiences, including films on the 21st Kapok Festival (Jan 2024) and the 4th 6·26 Anti-Drug Half Marathon (Jun 2024) in Laos.'],'river',['大河安澜 · 节选与片尾署名','Along the Mekong · Excerpt and credit']],
[['云南留白文化传播有限公司','Yunnan Liubai Culture Communication'],['摄像 / 后期实习','Camera & post intern'],'2025.01 – 2025.05',
 ['联合执导并拍摄与云南广播电视台合作的反诈公益片，全程参与脚本策划、现场拍摄与后期剪辑；另制作度假酒店推广宣传片与阳宗海旅游度假区 MV。','Co-directed and shot an anti-fraud film made with Yunnan TV, from script planning and camera to the edit. Also made a resort hotel promo and a Yangzonghai resort music video.'],'fraud',['反诈公益片','Anti-fraud campaign']],
[['云南噪影文化传播有限公司','Yunnan Zaoying Culture Communication'],['摄像 / 后期实习','Camera & post intern'],'2023.06 – 2023.12',
 ['参与汽车、电子和教育行业的商业视频，承担拍摄、素材整理、剪辑，以及二维、三维元素与实拍的合成。','Commercial videos for automotive, electronics and education clients: camera, media management, editing, and compositing 2D and 3D elements with live action.']],
[['云南发条文化传播有限公司','Yunnan Fatiao Culture Communication'],['摄像 / 后期实习','Camera & post intern'],'2023.01 – 2023.06',
 ['使用 Blender 搭建场景并完成拍摄预演，参与纪录片和公益广告的三维动画与视效合成。','Built Blender previs for shoots, and worked on 3D animation and effects for documentaries and public service films.']]
];
function paragraph(x){return '<section><h4>'+say(x[0],x[1])+'</h4><p>'+say(x[2],x[3])+'</p></section>'}
function jobRows(){
 return employers.map(([name,role,date,text,key,link],i)=>'<details class="job" '+(!i?'open':'')+'><summary class="listline"><b>'+txt(name)+'</b><span>'+txt(role)+'</span><small>'+date+'</small></summary><div class="jobText"><p>'+txt(text)+'</p></div>'+(key?'<div class="jobLinks"><a href="#project/'+key+'">'+txt(link)+icon('next')+'</a></div>':'')+'</details>').join('')
}
const cueMap={
 haze:[[2,'教室','Classroom'],[23,'试卷','Papers'],[28,'卧室','Bedroom'],[48.7,'防毒面具','Gas mask']],
 breath:[[11,'售票窗','Ticket office'],[32,'影院','Cinema'],[66,'场景转换','Scene change']],
 laos:[[60,'实地场景','Location'],[118,'人物采访','Interview'],[138,'学校','School'],[160,'市场','Market']],
 festival:[[14,'翻页','Pages'],[54,'云海','Clouds'],[66,'舞场','Festival']],
 river:[[26,'河岸','Riverside'],[58,'脚步','Footsteps'],[72,'称重','Weighing'],[123,'黄昏','Dusk']],
 stage:[[1,'正面','Face'],[6,'肩后','Over the shoulder'],[11,'舞台','Stage']],
 future:[[2,'男孩','Boy'],[6,'对视','Eyelines'],[12,'摄影师','Cameraman']],
 crowd:[[1,'近景','Close-up'],[7,'队列','Formation'],[26,'群体动作','Movement']],
 tennis:[[34,'俯拍','Aerial'],[38,'挥拍','Swing'],[40,'场地','Court']],
 car:[[11,'道路','Road'],[14,'车身','Bodywork']],
 noir:[[0,'第一支','Film 01',1],[0,'第二支','Film 02',2],[0,'第三支','Film 03',3]],
 reel:[[12,'汽车','Auto'],[33,'运动','Sport'],[50,'舞台','Stage'],[58,'纪实','Documentary'],[98,'婚礼','Wedding']]
};
function longRead(id){
 const cues=cueMap[id]||[],fid=['tennis','car'].includes(id)?'reel':id;
 const s=cues.map(([at,cn,eng,n])=>'<button data-film="'+fid+'" data-episode="'+(n||1)+'" data-at="'+at+'">'+icon('play')+say(cn,eng)+'<time>'+(n?['00:35','00:30','00:32'][n-1]:clock(at))+'</time></button>').join('');
 return '<section class="notes" id="notes"><div><h3>'+say('创作笔记','Notes')+'</h3>'+(s?'<div class="cueList">'+s+'</div>':'')+'</div><div class="reading">'+notes[id].map(paragraph).join('')+'</div></section>'
}

let group='all',detailId='';
const groups=(say=(zh,eng)=>en?eng:zh)=>({all:say('全部','All'),AI:say('AI 影像','AI films'),cinema:say('电影','Cinema'),brand:say('商业','Commercial'),doc:say('纪录与公益','Documentary'),music:say('艺人与音乐','Music'),reel:'Showreel'});
function profile(){
 const S=say;
 return '<div class="identity"><div class="overline">KUALA LUMPUR　 /　 MALAYSIA</div><h2>'+S('方世杰','Shijie Fang')+'<span>'+S('SHIJIE FANG','方世杰')+'</span></h2><div class="profession">'+S('AI 影像创作者 · 导演 · 摄影师','AI filmmaker · Director · Cinematographer')+'</div><p>'+S('具备独立完成 AI 视频全流程的能力，涵盖歌曲改编、分镜设计、镜头生成、口型同步与调色。自 2025 年 9 月起为艺人赖宇涵（Jaspers）拍摄并剪辑短视频，在 Instagram、Facebook、TikTok 累计播放超过 4300 万次，其中 10 支破百万（截至 2026 年 12 月 12 日）。','Produces AI video end to end, from song adaptation and storyboards to shot generation, lip-sync and colour. Since September 2025, has shot and edited short videos for entertainer Jaspers Lai, with more than 43 million views across Instagram, Facebook and TikTok and 10 past one million (12 December 2026).')+'</p><p>'+S('同时具备扎实的实拍经验：执导 6·26 湄公河流域六国禁毒合作论坛官方开幕片，在电影《一路金喜》中负责第三机位、无人机摄影和幕后记录。','Equally experienced in live action: directed the official opening film for the 6·26 Mekong six-nation anti-drug forum in Laos, and worked on the feature A Bit Crazy Journey as third camera, drone and behind-the-scenes shooter.')+'</p><div class="cv-links"><a class="pdf" href="'+file(S('resume-zh.pdf','resume-en.pdf'))+'" download="'+S('方世杰-AI视频创作与编导-简历.pdf','Shijie-Fang-Resume.pdf')+'">'+S('下载简历 PDF','Download résumé')+'</a>'+ext(mv,'AI MV · Bilibili')+'</div></div><aside class="proof"><button class="cvPlayer" data-film="reel"><img src="'+file('reel-title.jpg')+'" alt=""><b class="whiteplay">'+icon('play')+'</b><span>SHOWREEL　·　02:00</span></button><div class="line-actions">'+ext(original,'Showreel · Google Drive')+ext(ig,'HAZE · Instagram')+'</div></aside>'
}
function drawProjects(){
 const list=cases(),g=groups(),cards=list.filter(p=>group==='all'||p[1]===group);
 const seen=cards.filter(p=>moments[p[0]]),credits=cards.filter(p=>!moments[p[0]]);
 const line=([key,category,date,name,role])=>'<a class="caseLine" href="#project/'+key+'"><span class="caseArt"><img alt="" loading="lazy" src="'+(['haze','stage','breath','laos'].includes(key)?cover(key):file('still-'+key+(key==='noir'||key==='car'?0:1)+'.jpg'))+'"></span><span class="caseName"><b>'+name+'</b><small>'+g[category]+'</small></span><span class="caseRole">'+role+(date?'<span class="when"> · '+date+'</span>':'')+'</span><time>'+date+'</time><i>'+icon('next')+'</i></a>';
 const credit=([key,category,date,name,role])=>'<a class="caseLine credit" href="#project/'+key+'"><span class="caseName"><b>'+name+(category==='cinema'?'<em>'+say('（待上映）',' (unreleased)')+'</em>':'')+'</b><small>'+role+'</small></span><time>'+date+'</time></a>';
 const part=(title,rows,kind='')=>rows.length?'<h3 class="listHead">'+title+'</h3><div class="cases '+kind+'">'+rows.join('')+'</div>':'';
 $('#resumeRows').innerHTML='<div id="genres">'+Object.entries(g).map(([id,title])=>'<button type="button" data-genre="'+id+'" aria-pressed="'+(group===id)+'">'+title+'</button>').join('')+'</div>'+part(say('合作与剧组经历','Credits'),credits.map(credit),'creditGrid')+part(say('可观看的作品','Work to watch'),seen.map(line));
 all('[data-genre]').forEach(b=>b.onclick=()=>{group=b.dataset.genre;drawProjects();$('[data-genre="'+group+'"]')?.focus({preventScroll:true})})
}
function project(id){
 const S=say,g=groups(),items=cases(),c=items.find(x=>x[0]===id);
 if(!c)return;
 const [key,cat,date,name,role,story,craft,result]=c;
 const series=projectOrder?projectOrder.map(key=>items.find(p=>p[0]===key)):items,idx=series.indexOf(c);
 const next=series[(idx+1)%series.length],prev=series[(idx+series.length-1)%series.length];
 const fid=['car','tennis'].includes(key)?'reel':key,has=!!moments[key],t=key==='car'?10.9:key==='tennis'?33:0;
 const play=(time=0,part=1)=>'data-film="'+fid+'" data-at="'+time+'" data-episode="'+part+'"';
 const action=has?'<button class="casePlay" '+play(t)+'>'+icon('play')+S(t?'播放对应片段':'播放作品',t?'Play excerpt':'Play film')+'</button>':key==='bao'?ext('https://www.tiktok.com/@baoyagu/video/7714680554527919368',S('TikTok 第二集','Part 2 on TikTok'))+ext('https://www.tiktok.com/@baoyagu/video/7716483411770101000',S('TikTok 第三集','Part 3 on TikTok')):'';
 const body=has?'<div class="stills '+(vertical(fid)?'verticalShots':'')+'">'+moments[key].map((at,n)=>{
   const cut=key==='noir'?'FILM 0'+(n+1):clock(at);
   return '<button '+play(at,key==='noir'?n+1:1)+' aria-label="'+S('播放','Play ')+name+' · '+cut+'"><img alt="" src="'+file('still-'+key+n+'.jpg')+'"><span>'+icon('play')+cut+'</span></button>'
 }).join('')+'</div>':'';
 const link=(p,dir)=>'<a href="#project/'+p[0]+'"><small>'+S(dir?'下一个项目':'上一个项目',dir?'Next project':'Previous project')+'</small>'+p[3]+'</a>';
 const panel=$('#project');detailId=id;
 panel.innerHTML='<div class="projectTop"><a id="toOrigin" href="#'+originPage+'">'+icon('prev')+(originPage==='home'?S('返回首页','Home'):originPage==='works'?S('返回作品','Films'):(cvTab===1?S('返回工作经历','Experience'):cvTab===2?S('返回教育与技能','Education & skills'):S('返回项目列表','Projects')))+'</a><span>'+g[cat]+(date?'　 /　'+date:'')+'</span></div><article class="caseDetail'+(has?'':' textOnly')+'"><div class="caseText"><div class="caseHead"><div class="overline">'+role+'</div><h2>'+name.replace(/(六国|合作|纪录片|巡回|汕头站|贺岁|幕后|歌曲改编|短视频|品牌|宣传片)/g,'<wbr>$1')+'</h2></div><div><p>'+story+'</p><div class="practice"><h3>'+S(key==='festival'?'影像内容':'负责内容',key==='festival'?'Footage':'Contribution')+'</h3><p>'+craft+'</p></div>'+(result?'<div class="takeaway">'+result+'</div>':'')+'<div class="actions">'+action+(key==='reel'?ext(original,'Google Drive'):key==='haze'?ext(ig,S('Instagram 原帖','Instagram post')):'')+(has&&notes[key]?'<button data-notes aria-controls="notes">'+say('创作笔记','Notes')+'</button>':'')+'</div></div></div>'+body+'</article>'+(shorts.some(s=>s.parent===key)?'<section class="caseShorts"><h3>'+S('成片','Finished videos')+'</h3>'+wall(shorts.filter(s=>s.parent===key).map(s=>s.id))+'</section>':'')+(notes[key]?longRead(key):'')+(series.length>1?'<div class="nextCase">'+link(prev,false)+link(next,true)+'</div>':'');
 document.title=name+' · '+S('方世杰','Shijie Fang');
 if(!reduce&&panel.animate)panel.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'});
}

let cvTab=0;
const mv='https://www.bilibili.com/video/BV11bHt6kEMR/',ig='https://www.instagram.com/reel/DebvVMtiaLy/',original='https://drive.google.com/file/d/1KkCB2DYlBnVW5RoTiXMQkA_Ens1-UVG4/view';
function bio(){
 const S=say,watch=(key,n,t=0)=>'<button data-film="'+key+'" data-at="'+t+'">'+icon('play')+' '+n+'</button>';
 const sections=[[S('项目经历','Projects'),[]],
 [S('工作与实习','Experience'),[
 [S('云南广播电视台国际频道','Yunnan TV International'),S('编导 / 摄像 / 后期实习','Directing, camera & post intern'),'2023.12 – 2024.12',S('为国际受众策划、拍摄和剪辑新闻与纪录片。','Planned, shot and edited news and documentaries for international audiences.'),watch('river',S('大河安澜 · 节选','Along the Mekong · Excerpt'))],
 [S('云南留白文化传播有限公司','Liubai · Yunnan'),S('摄像 / 后期实习','Camera & post intern'),'2025.01 – 05',S('联合执导并拍摄与云南广播电视台合作的反诈公益片，参与脚本和后期制作。','Co-directed and filmed an anti-fraud campaign with Yunnan TV, from script to post.')],
 [S('云南噪影文化传播有限公司','Zaoying · Yunnan'),S('摄像 / 后期实习','Camera & post intern'),'2023.06 – 12',S('参与汽车、电子和教育行业商业片，结合实拍与二维、三维特效。','Commercial production for automotive, electronics and education clients, integrating live action with 2D and 3D effects.')],
 [S('云南发条文化传播有限公司','Fatiao · Yunnan'),S('摄像 / 后期实习','Camera & post intern'),'2023.01 – 06',S('使用 Blender 预演实拍场景，为纪录片和公益广告制作动画与视效。','Blender previsualisation, animation and effects for documentaries and public service ads.')]
 ]],
 [S('教育与技能','Education & skills'),[
 [S('马来西亚国民大学','Universiti Kebangsaan Malaysia'),S('创意媒体技术硕士 · 在读','Master of Creative Media Technology'),'2025.09 – 2027.02',S('预计 2027 年 2 月毕业，CGPA 3.75 / 4.0。以虚构品牌为案例，研究 AI 广告中的语义、视觉和时间一致性。','Expected February 2027, CGPA 3.75 / 4.0. Research on semantic, visual and temporal consistency in AI commercials using a fictional brand.'),watch('noir','NOIR NOODLES')],
 [S('昆明理工大学','Kunming University of Science and Technology'),S('动画学士','Animation'),'2019.09 – 2023.07',S('动画、摄影、剪辑、合成、网页设计与多媒体制作。','Animation, photography, editing, compositing, web design and multimedia production.')],
 [S('AI 视频制作','AI video'),S('脚本、分镜、生成与合成','Script to delivery'),'AI',S('商业项目使用即梦、可灵与 Higgsfield。独立完成参考图和关键帧设计、镜头筛选、口型同步及后期制作。','Jimeng, Kling and Higgsfield in commercial work. Reference design, keyframes, shot selection, lip-sync and post.'),watch('haze',S('看不到','Can’t See'))],
 [S('拍摄与后期','Production'),S('摄影、航拍、剪辑与调色','Camera, aerials, edit & colour'),'POST',S('熟练使用 DaVinci Resolve、Premiere Pro 和 CapCut。使用 After Effects 制作动效，使用 Blender 进行预演与视效制作。','DaVinci Resolve, Premiere Pro and CapCut. After Effects for motion graphics, Blender for previsualisation and effects.')],
 [S('语言','Languages'),S('中文、英语','Chinese & English'),'IELTS',S('中文母语，英语雅思 5.5。','Native Chinese, English IELTS 5.5.')]
 ]]];
 $('#about').innerHTML='<div class="profile">'+profile()+'</div><section id="creds">'+degree()+'<div>'+steps()+kit()+'</div></section><div class="cv-tabs"></div><div id="resumeRows"></div>';
 function rows(){
  [...$('.cv-tabs').children].forEach((b,i)=>{b.classList.toggle('chosen',i===cvTab);b.setAttribute('aria-pressed',String(i===cvTab))});
  if(!cvTab){drawProjects();return}if(cvTab===1){$('#resumeRows').innerHTML=jobRows();return}
  $('#resumeRows').innerHTML=sections[cvTab][1].map(([a,b,c,p,actions],i)=>'<details '+(i===0?'open':'')+'><summary class="listline"><b>'+a+'</b><span>'+b+'</span><small>'+c+'</small></summary><p>'+p+'</p><div class="line-actions">'+(actions||'')+'</div></details>').join('')
 }
 $('.cv-tabs').replaceChildren(...sections.map(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>{cvTab=i;rows()};return b}));rows()
}
if(window.history&&'scrollRestoration' in window.history)window.history.scrollRestoration='manual';
let inView=true;
function buttons(){
 $('#motion').innerHTML=icon(intro.paused?'play':'pause');$('#sound').innerHTML=icon(intro.muted?'mute':'volume');
 label($('#motion'),intro.paused?say('播放背景','Play background'):say('暂停背景','Pause background'));
 label($('#sound'),intro.muted?say('开启声音','Unmute'):say('关闭声音','Mute'));
 document.body.classList.toggle('still',intro.paused)
}
function sync(){
 if(page==='home'&&!viewer.open&&!reach.open&&!finder.open&&!paused&&!document.hidden&&inView)intro.play().catch(buttons);else intro.pause();
 buttons()
}
intro.onplay=buttons;intro.onpause=buttons;
$('#motion').onclick=()=>{paused=!intro.paused;sync()};
$('#sound').onclick=()=>{intro.muted=!intro.muted;if(!intro.muted)paused=false;sync()};
document.addEventListener('visibilitychange',sync);
function render(){
 document.documentElement.lang=en?'en':'zh-CN';$('#lang').textContent=en?'中':'EN';label($('#lang'),en?'切换中文':'Switch to English');
 all('[data-t]').forEach(e=>e.textContent=txt(copy[e.dataset.t]));
 for(const k of ['back','forward','prior','after'])label($('#'+k),txt(copy[k]));
 all('.dismiss').forEach(b=>label(b,txt(copy.close)));
 $('#proof').innerHTML=proof();$('#lab').innerHTML=lab();rail.replaceChildren(...works.map(tile));catalog();bio();dashboard();buttons();translateTools();requestAnimationFrame(arrows);
}
function route(){
 const tag=location.hash.slice(1);
 const id=tag.startsWith('project/')?tag.slice(8):'';
 const next=id&&cases().some(p=>p[0]===id)?'project':['home','works','about'].includes(tag)?tag:'home';
 const was=page;
 stopTiles();
 if(finder.open)finder.close();
 if(next==='project'&&was!=='project'){originPage=was||'about';originTop=scrollY;originId=id}

 if(next==='project'&&was!=='project'){
  projectOrder=was==='works'?all('#catalog article').map(el=>el.dataset.film):
    was==='home'?works.map(w=>w.id):was==='about'&&!cvTab?all('a.caseLine').map(a=>a.hash.slice(9)):null;
 }
 if(viaSearch||!projectOrder?.includes(id))projectOrder=null;
 viaSearch=false;
 if(next==='project')project(id);else document.title='方世杰 · Shijie Fang — Film & AI';
 
 if(viewer.open){viewer.close();lastTile=null}if(reach.open)reach.close();
 page=next;inView=true;all('main').forEach(m=>m.hidden=m.id!==page);all('nav a').forEach(a=>{a.classList.toggle('active',a.hash==='#'+(page==='project'?originPage:page));a.classList.contains('active')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 const restoring=was==='project'&&next===originPage;
 window.scrollTo(0,restoring?originTop:0);sync();requestAnimationFrame(()=>{arrows();moveNav();scrollState()});
 if(next==='project')$('#project').focus({preventScroll:true});
 if(restoring)$('#'+page+' a[href="#project/'+originId+'"]')?.focus({preventScroll:true});
}
window.addEventListener('hashchange',route);
$('#lang').onclick=()=>{en=1-en;render();if(page==='project')project(detailId)};
$('#contact').onclick=()=>{
 $('#reachContent').innerHTML='<p class="overline">SHIJIE FANG</p><h2>'+say('项目与工作联系','Get in touch')+'</h2><a id="email" href="mailto:'+email+'">'+email+'</a><button id="copyMail">'+icon('copy')+'</button><div id="copyNotice" role="status"></div><div class="links">'+ext(bili,'Bilibili')+ext('https://www.instagram.com/faj0529/','Instagram')+'</div>';
 label($('#copyMail'),say('复制邮箱','Copy email'));
 $('#copyMail').onclick=async()=>{try{await navigator.clipboard.writeText(email);$('#copyNotice').textContent=say('邮箱已复制','Email copied')}catch{const range=document.createRange();range.selectNodeContents($('#email'));getSelection().removeAllRanges();getSelection().addRange(range);$('#copyNotice').textContent=say('邮箱已选中，可手动复制','Address selected. Copy to clipboard.')}};
 reach.setAttribute('aria-label',txt(copy.contact));reach.showModal();sync()
};
reach.onclick=e=>{if(e.target===reach){const r=reach.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)reach.close()}};
reach.onclose=sync;
all('.dismiss').forEach(b=>b.onclick=()=>b.closest('dialog').close());
function details(){
 const w=byId(current);let actions='';$('#nowPlaying').textContent=txt(w.title);
 const home=w.group===undefined?current:w.parent;
 if(home&&(page!=='project'||detailId!==home))actions+='<a href="#project/'+home+'">'+say('项目详情','Project details')+'</a>';
 if(w.post)actions+=ext('https://www.instagram.com/reel/'+w.post+'/',say('Instagram 原帖','Instagram post'));
 const chapters=current==='reel'?stops:[];
 for(const [time,zh,eng] of chapters)actions+='<button data-seek="'+time+'">'+clock(time)+' '+say(zh,eng)+'</button>';
 if(current==='noir')for(let i=1;i<=3;i++)actions+='<button data-part="'+i+'" class="'+(part===i?'chosen':'')+'">Film 0'+i+' · '+['00:35','00:30','00:32'][i-1]+'</button>';
 if(current==='reel')actions+=ext('https://drive.google.com/file/d/1KkCB2DYlBnVW5RoTiXMQkA_Ens1-UVG4/view',say('高清原片','Original file'));
 if(current==='river')actions+='<button id="credit">'+say('查看原片署名','View film credit')+'</button>';
 $('#prior').disabled=$('#after').disabled=order.length<2;$('#counter').innerHTML='<b>'+String(order.indexOf(current)+1).padStart(2,'0')+'</b> / '+String(order.length).padStart(2,'0');
 $('#details').innerHTML='<div><div class="category">'+txt(w.type)+'</div><h2>'+txt(w.title)+'</h2><div class="meta">'+txt(w.role)+'</div></div><div><p>'+txt(w.desc)+(w.views?say('Instagram 播放 '+w.views[0]+'（截至 2026 年 12 月 12 日）。',' '+w.views[1]+' views on Instagram (12 December 2026).'):'')+'</p><div class="links">'+actions+'</div></div>';
 if($('#credit'))$('#credit').onclick=()=>{const img=document.createElement('img');img.className='cover';img.alt='剪辑 方世杰（实习）';img.src=file('credit.jpg');$('#credit').replaceWith(img)};
 viewer.setAttribute('aria-label',txt(w.title));film.setAttribute('aria-label',txt(w.title));
}
function show(id,num=1){
 const entering=!viewer.open;
 if(entering){
  stopTiles();const wallOf=lastTile?.closest('.shorts')&&lastTile.closest('main');
  order=wallOf?[...wallOf.querySelectorAll('.shortCard')].map(x=>x.dataset.film):id.startsWith('s-')?shorts.map(s=>s.id):page==='works'&&filter!==4?all('#catalog .tile').map(x=>x.dataset.film):works.map(w=>w.id);
  if(!order.includes(id))order=[id,...order.filter(k=>k!==id)];
  viewer.showModal();sync()
 }
 if(!order.includes(id))order.push(id);
 current=id;part=num;film.onloadedmetadata=null;details();$('#encore').hidden=true;
 $('#trouble').hidden=true;viewer.classList.toggle('portrait',vertical(id));
 film.poster=file((id==='reel'?'reel-title':media(id,num))+'.jpg');film.src=file(media(id,num)+'.mp4');
 openMotion(entering);
 film.play().catch(()=>{});viewer.scrollTop=0;
}
viewer.onclose=()=>{if(viewer.open)return;film.onloadedmetadata=null;touch=null;setTheater(false);$('#encore').hidden=true;film.pause();film.removeAttribute('src');film.load();current='';sync();if(lastTile&&lastTile.isConnected&&!lastTile.closest('main[hidden]'))lastTile.focus({preventScroll:true})};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-film],[data-seek],[data-part]');if(!b)return;
 if(b.dataset.film){if(!viewer.open)lastTile=b;show(b.dataset.film,Number(b.dataset.episode||1));if(b.dataset.at)seekFilm(Number(b.dataset.at))}
 else if(b.dataset.part)show(current,Number(b.dataset.part));
 else{seekFilm(Number(b.dataset.seek));film.play().catch(()=>{})}
});
function seekFilm(time){
 film.onloadedmetadata=null;
 if(film.readyState)film.currentTime=time;
 else film.onloadedmetadata=()=>{film.onloadedmetadata=null;if(viewer.open)film.currentTime=time};
}
function step(d){if(order.length<2)return;show(order[(order.indexOf(current)+d+order.length)%order.length])}
$('#prior').onclick=()=>step(-1);$('#after').onclick=()=>step(1);
document.addEventListener('keydown',e=>{
 if(finder.open||!viewer.open||e.altKey||e.metaKey||e.ctrlKey)return;
 if(['ArrowUp','ArrowDown'].includes(e.key)&&e.target!==film){e.preventDefault();step(e.key==='ArrowDown'?1:-1)}
});
let touch;
film.addEventListener('touchstart',e=>{if(e.touches.length!==1){touch=null;return}const p=e.touches[0];touch=p.clientY<film.getBoundingClientRect().bottom-52?[p.clientX,p.clientY]:null},{passive:true});
film.addEventListener('touchcancel',()=>{touch=null},{passive:true});
film.addEventListener('touchend',e=>{if(!touch||document.fullscreenElement||film.webkitDisplayingFullscreen||e.touches.length){touch=null;return}
 const p=e.changedTouches[0],dy=p.clientY-touch[1];if(Math.abs(dy)>58&&Math.abs(dy)>1.45*Math.abs(p.clientX-touch[0]))step(dy<0?1:-1);touch=null},{passive:true});
const features=['future','crowd','noir','festival'];
const stops=[[0,'片头','Titles'],[6,'城市与汽车','City & auto'],[15,'产品与工艺','Product & craft'],[33,'运动','Sport'],[50,'舞台','Stage'],[58,'纪实','Documentary'],[98,'婚礼','Wedding'],[103,'人物与品牌','People & brands']];
const pad=n=>String(n).padStart(2,'0'),clock=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
let scene=0,position=12,ready=false;
const slider=$('#slider'),inspect=$('#inspect'),screenBox=$('#screen'),spot=$('#spot');
function sceneLabel(){
 const id=features[scene],title=txt(byId(id).title);
 $('#feature').textContent=title;
 for(const el of [spot,$('.source')]){el.dataset.film=id;label(el,say('播放','Play ')+title)}
 for(const [i,b] of [...$('#scenes').children].entries()){
  b.setAttribute('aria-pressed',String(i===scene));b.classList.toggle('on',i===scene)
 }
}
function selectScene(i){
 scene=(i+features.length)%features.length;
 const id=features[scene];
 sceneLabel();

 if(ready&&!reduce&&intro.animate){
  if(intro.currentSrc&&intro.readyState>=2){
   const swap=document.createElement('canvas');
   swap.width=intro.videoWidth;swap.height=intro.videoHeight;
   const ctx=swap.getContext('2d');
   if(ctx){ctx.drawImage(intro,0,0);swap.className='old';swap.dataset.shot=screenBox.dataset.shot;screenBox.append(swap);
    const a=swap.animate([{opacity:1},{opacity:0}],{duration:410,easing:'cubic-bezier(.26,.6,.28,1)'});a.onfinish=()=>swap.remove()}
  }
 }
 screenBox.dataset.shot=id;
 intro.poster=file(id+'-hero.jpg');intro.src=file(id+'-hero.mp4');
 ready=true;sync()
}
function jump(t){
 position=Math.max(0,Math.min(119.5,Math.round(t*2)/2));slider.value=position;
 inspect.dataset.at=position;$('#stamp').textContent=clock(position);
 $('#sample').style.backgroundPosition=sprite(position);
 const preview=$('#sharp');
 if(preview&&($('#explore').getBoundingClientRect().top<innerHeight||preview.getAttribute('src'))){
  preview.classList.remove('visible');
  clearTimeout(preview.timer);
  preview.timer=setTimeout(()=>{
   if(!preview.getAttribute('src')){preview.preload='auto';preview.src=file('reel.mp4')}
   preview.onseeked=()=>{if(Math.abs(preview.currentTime-position)<.2)preview.classList.add('visible')};
   preview.currentTime=position
  },165)
 }
 $('#needle').style.left=(position/119.5*100)+'%';
 slider.setAttribute('aria-valuetext',clock(position));
 const chosen=chapter(position);
 [...$('#stops').children].forEach((b,i)=>{b.classList.toggle('chosen',i===chosen);b.setAttribute('aria-pressed',String(i===chosen))})
}
function chapter(time){return stops.reduce((active,s,i)=>s[0]<=time?i:active,0)}
function sprite(t){const i=Math.floor(Math.min(t,119.5)*2);return (i%12*100/11)+'% '+(Math.floor(i/12)*100/19)+'%'}
function dashboard(){
 $('#scenes').replaceChildren(...features.map((id,i)=>{
  const b=document.createElement('button');b.innerHTML='<img alt="" src="'+file(id+'-hero.jpg')+'"><i></i>';label(b,say('切换到','Show ')+txt(byId(id).title));b.onclick=()=>selectScene(i);return b
 }));
 sceneLabel();
 $('#stops').replaceChildren(...stops.map(([time,zh,eng])=>{
  const b=document.createElement('button');b.innerHTML='<time>'+clock(time)+'</time><span>'+say(zh,eng)+'</span>'+icon('next');
  b.onclick=()=>jump(time);return b;
 }));
 label(slider,say('预览实拍作品集','Preview showreel'));
 const sheet='url("'+file('timeline.jpg')+'")';
 $('#sample').style.backgroundImage=sheet;
 $('#strip').replaceChildren(...Array.from({length:14},(_,i)=>{
  const f=document.createElement('span');f.style.backgroundImage=sheet;f.style.backgroundPosition=sprite(4+i*8.5);return f
 }));
 jump(position);
}
slider.oninput=()=>jump(+slider.value);
intro.ontimeupdate=()=>{
 const node=$('#scenes').children[scene];if(node)node.style.setProperty('--time',100*intro.currentTime/(intro.duration||1)+'%')
};
film.ontimeupdate=()=>{
 if(current!=='reel')return;
 const n=chapter(film.currentTime);all('#details [data-seek]').forEach((b,i)=>b.classList.toggle('chosen',i===n))
};
film.onerror=()=>{if(!viewer.open||!current)return;const el=$('#trouble');el.hidden=false;el.textContent=say('影片暂时无法加载，请检查网络后重试。','Playback unavailable. Check your connection and try again.')};
function openMotion(entering){
 if(reduce||!film.animate)return;
 const b=lastTile?.getBoundingClientRect(),a=film.getBoundingClientRect();
 if(!entering||!b||!a.width){film.animate([{opacity:.35,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:250});return}
 const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2;
 film.animate([{opacity:.16,transform:'translate('+dx+'px,'+dy+'px) scale('+Math.min(.84,b.width/a.width)+')',borderRadius:'30px'},{opacity:1,transform:'none',borderRadius:'0'}],{duration:470,easing:'cubic-bezier(.18,.83,.22,1)'})
}
function drag(el,isRail){
 let gesture=null,skip=false,reset;
 el.addEventListener('pointerdown',e=>{
  if(e.button!==0||isRail&&e.pointerType!=='mouse')return;
  clearTimeout(reset);skip=false;gesture={x:e.clientX,y:e.clientY,id:e.pointerId,offset:el.scrollLeft};
 });
 el.addEventListener('pointermove',e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  if(e.pointerType==='mouse'&&!e.buttons){end(e);return}
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
  if(!gesture.moved&&(Math.abs(dx)<7||Math.abs(dx)<Math.abs(dy)))return;
  if(!gesture.moved){stopTiles();gesture.moved=true;el.setPointerCapture(e.pointerId);el.classList.add('dragging')}
  if(isRail)el.scrollLeft=gesture.offset-dx;
  else if(!reduce)screenBox.style.transform='translateX('+Math.max(-50,Math.min(50,dx*.16))+'px)'
 });
 function end(e){
  if(!gesture||gesture.id!==e.pointerId)return;
  if(gesture.moved){
   skip=true;reset=setTimeout(()=>skip=false,300);
   const dx=e.clientX-gesture.x;
   el.classList.remove('dragging');screenBox.style.transform='';
   if(!isRail&&e.type==='pointerup'&&Math.abs(dx)>40)selectScene(scene+(dx<0?1:-1));
   if(isRail){const pitch=rail.children[1].offsetLeft-rail.children[0].offsetLeft;if(pitch)rail.scrollTo({left:Math.round(rail.scrollLeft/pitch)*pitch,behavior:reduce?'instant':'smooth'})}
  }
  gesture=null
 }
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('lostpointercapture',end);
 el.addEventListener('click',e=>{if(skip){e.stopPropagation();e.preventDefault();skip=false}},true)
}
drag(spot,false);drag(rail,true);
document.addEventListener('keydown',e=>{
 if(finder.open)return;
 if(page==='project'&&!viewer.open&&!reach.open&&e.key==='Escape'){location.hash='#'+originPage;return}
 if(e.altKey||e.metaKey||e.ctrlKey||reach.open||e.target===slider||e.target===film)return;
 const dir=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
 if(viewer.open){
  if(dir){e.preventDefault();step(dir)}
  if(e.code==='KeyK'||(e.code==='Space'&&e.target.tagName!=='BUTTON')){e.preventDefault();film.paused?film.play().catch(()=>{}):film.pause()}
 }else if(page==='home'&&inView&&dir&&!rail.contains(e.target)){
  e.preventDefault();selectScene(scene+dir)
 }
});
function scrollState(){
 document.body.classList.toggle('down',scrollY>32);
 const next=page==='home'&&scrollY<$('.hero').offsetHeight-64;
 if(!next&&inView&&page==='home')jump(position);if(next!==inView){inView=next;sync()}
 if(!reduce)screenBox.style.translate='0 '+Math.min(Math.max(0,scrollY)*.08,36)+'px'
}
window.addEventListener('scroll',scrollState,{passive:true});
if(!reduce&&typeof IntersectionObserver!=='undefined'){
 const reveal=new IntersectionObserver(entries=>entries.forEach(x=>{
  if(x.isIntersecting){x.target.animate([{opacity:0,transform:'translateY(36px)'},{opacity:1,transform:'none'}],{duration:690,easing:'cubic-bezier(.2,.82,.2,1)'});reveal.unobserve(x.target)}
 }),{threshold:.08});
 reveal.observe($('#explore'))
}
let projectOrder=null,viaSearch=false;
let originPage='about',originTop=0,originId='',rowsView=false;
const finder=$('#finder'),query=$('#query');
const moveNav=(item=$('nav a.active'))=>{
 const ink=$('#navInk');if(!item?.offsetWidth){ink.style.opacity='0';return}
 ink.style.opacity='1';ink.style.width=item.offsetWidth+'px';ink.style.transform='translateX('+item.offsetLeft+'px)'
};
all('nav a').forEach(b=>{b.onpointerenter=()=>moveNav(b);b.onfocus=()=>moveNav(b);b.onblur=()=>moveNav()});
$('#navigation').onpointerleave=()=>moveNav();
window.addEventListener('resize',()=>moveNav());
function switchView(rows){
 rowsView=rows;$('#catalog').classList.toggle('listView',rows);
 $('#asGrid').setAttribute('aria-pressed',!rows);$('#asRows').setAttribute('aria-pressed',rows);
 if(!reduce)all('#catalog article').forEach((b,i)=>b.animate?.([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320,delay:Math.min(i*32,168),fill:'backwards',easing:'ease-out'}))
}
$('#asGrid').onclick=()=>switchView(false);$('#asRows').onclick=()=>switchView(true);
function translateTools(){
 label($('#find'),say('查找项目','Find projects')+'  ⌘ K');label($('#asGrid'),say('封面视图','Cover view'));label($('#asRows'),say('列表与职责','List and credits'));
 label(finder,say('项目搜索','Project search'));query.placeholder=say('搜索作品、公司或职责','Search work, companies or roles');label(query,query.placeholder);
 label($('#navigation'),say('主导航','Main navigation'));label($('#contact'),txt(copy.contact));switchView(rowsView);setTheater(false);requestAnimationFrame(()=>moveNav())
}
function normal(s){return s.normalize('NFKC').toLowerCase().replace(/[\s·’'.-]/g,'')}
function results(raw){
 const terms=raw.trim().split(/\s+/).map(normal).filter(Boolean);
 const alias={film1:'航拍 空拍 无人机 BTS aerials drone cinematic',film2:'BTS 电影',haze:'看不到 HAZE AI MV',jaspers:'Jaspers Lai 暴牙菇 赖宇涵 口型 改歌 对口型',noir:'硕士研究 一致性 UKM 食品 广告',car:'理想汽车 Li Auto 产品',breath:'纳爱斯 大广赛 牙膏 一等奖',reel:'集锦 实拍 混剪',concert:'任贤齐 齐迹 舞台 幕后'};
 const other=cases(1-en),local=groups(),alternate=groups((zh,eng)=>en?zh:eng);
 const items=cases().map(([id,k,d,n,r,story,craft,result],i)=>({id,title:n,sub:r,kind:local[k],text:[n,r,local[k],alternate[k],...other[i].slice(3),d,k,alias[id]||'',story,craft,result].join(' ')}));
 employers.forEach(([name,role,date,text],i)=>items.push({id:'job'+i,title:txt(name),kind:say('工作与实习','Experience'),sub:txt(role),text:[...name,...role,date,...text].join(' ')}));
 shorts.forEach(w=>items.push({id:w.id,title:txt(w.title),sub:txt(w.role),kind:say('社交短片','Social shorts'),text:[...w.title,...w.type,...w.desc,...w.role].join(' ')}));
 const matches=items.filter(e=>terms.every(t=>t==='ai'||t==='aigc'?/(?:^|[^a-z])ai(?:gc)?(?![a-z])/i.test(e.text):normal(e.text).includes(t)));
 return terms.length?matches:items.slice(0,8)
}
function findItems(){
 const list=results(query.value);
 $('#found').textContent=query.value.trim()?say('找到 '+list.length+' 项',list.length+' results'):say('精选项目','Selected projects');
 $('#matches').innerHTML=list.length?list.map(({id,title,sub,kind})=>'<button data-result="'+id+'"><span><b>'+title+'</b><small>'+sub+'</small></span><em>'+kind+'</em>'+icon('next')+'</button>').join(''):'<p>'+say('试试“摄影”“AI”或“云南”。','Try “camera”, “AI” or “Yunnan”.')+'</p>';
 all('[data-result]').forEach(b=>b.onclick=()=>openResult(b.dataset.result))
}
function openResult(key){
 finder.close();
 if(key.startsWith('s-')){lastTile=null;show(key);return}
 if(key.startsWith('job')){
  cvTab=1;bio();location.hash='#about';
  const focusJob=()=>{const job=all('.job')[+key.slice(3)];if(job){job.open=true;job.scrollIntoView({block:'start',behavior:reduce?'instant':'smooth'});job.firstChild.focus({preventScroll:true})}};
  if(page==='about')focusJob();else window.addEventListener('hashchange',()=>requestAnimationFrame(focusJob),{once:true});
 }else{
  viaSearch=true;location.hash='#project/'+key;
  if(page==='project'&&detailId===key){viaSearch=false;window.scrollTo(0,0)}
 }
}
function search(){if(viewer.open||reach.open)return;stopTiles();query.value='';findItems();if(!finder.open)finder.showModal();query.focus();sync()}
$('#find').onclick=search;query.oninput=findItems;finder.onclose=sync;
finder.onclick=e=>{if(e.target===finder){const r=finder.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)finder.close()}};
finder.onkeydown=e=>{
 if(e.isComposing)return;
 const bs=all('[data-result]'),i=bs.indexOf(document.activeElement);
 if(e.key==='Enter'&&e.target===query){e.preventDefault();bs[0]?.click()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const next=i+(e.key==='ArrowDown'?1:-1);(next<0?query:bs[next]||bs[0]||query).focus()}
};
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search();return}
 if(e.metaKey||e.ctrlKey||e.altKey||viewer.open||finder.open||reach.open)return;
 if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(e.target.tagName)){e.preventDefault();search()}
 if(page==='project'&&['ArrowLeft','ArrowRight'].includes(e.key)){
  const links=all('.nextCase a');if(links.length){e.preventDefault();links[e.key==='ArrowRight'?1:0].click()}
 }
 if(rail.contains(e.target)&&['ArrowLeft','ArrowRight'].includes(e.key)){
  const t=e.target.closest('article');if(!t)return;
  const adj=e.key==='ArrowLeft'?t.previousElementSibling:t.nextElementSibling;
  if(adj){e.preventDefault();adj.querySelector(e.target.closest('a')?'a':'button').focus()}
 }
});
document.addEventListener('click',e=>{
 const jump=e.target.closest('[data-notes]');
 if(jump){$('#notes').scrollIntoView({behavior:reduce?'instant':'smooth'});$('#notes').setAttribute('tabindex','-1');$('#notes').focus({preventScroll:true})}
 const home=e.target.closest('header a,footer a');
 if(home?.hash&&home.hash===location.hash)window.scrollTo({top:0,behavior:reduce?'instant':'smooth'})
});
function setTheater(on){
 viewer.classList.toggle('wide',on);$('#theater').setAttribute('aria-pressed',String(on));
 label($('#theater'),on?say('显示作品介绍','Show film notes'):say('专注观看','Theater mode'));
 viewer.scrollTop=0
}
$('#theater').onclick=()=>setTheater($('#theater').getAttribute('aria-pressed')!=='true');
function nextFilm(){
 const other=order[(order.indexOf(current)+1)%order.length];
 return current==='noir'&&part<3?{id:'noir',n:part+1}:{id:other,n:1}
}
film.onended=()=>{
 if(!viewer.open)return;
 const {id,n}=nextFilm();
 $('#upNext').hidden=!id||id===current&&n===part;
 if(id){$('#nextName').textContent=txt(byId(id).title)+(id==='noir'?' · 0'+n:'');$('#nextImage').src=id==='noir'?file(media(id,n)+'.jpg'):cover(id)}
 $('#encore').hidden=false
};
film.onplay=()=>$('#encore').hidden=true;
film.onseeking=()=>$('#encore').hidden=true;
$('#replay').onclick=()=>{film.currentTime=0;film.play().catch(()=>{})};
$('#upNext').onclick=()=>{const {id,n}=nextFilm();if(id)show(id,n)};
const hero=$('.hero');
spot.onpointermove=e=>{
 if(reduce||e.pointerType!=='mouse')return;
 const box=spot.getBoundingClientRect();
 $('#cursorPlay').style.left=Math.min(box.width-44,Math.max(44,e.clientX-box.left))+'px';
 $('#cursorPlay').style.top=Math.min(box.height-44,Math.max(44,e.clientY-box.top))+'px'
};
spot.onpointerleave=()=>{$('#cursorPlay').style.left='';$('#cursorPlay').style.top=''};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopTiles()});

intro.muted=true;
render();selectScene(0);route();scrollState();


})();