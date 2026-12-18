const galleries = {
  profile: [
    { title: '农业遥感', text: '浙江大学硕士研究项目 · 禾脉作物监测平台，覆盖全省 220 万余块耕地。' },
    { title: '数据分析', text: '迅雷语音社交事业部 · 付费用户分层、行为分析与流失预警。' },
    { title: '校园体育', text: '浙江大学「山水杯」篮球赛冠军、MVP，「卓华杯」排球联赛冠军。' }
  ],
  prompt: [
    { title: 'AI 视频提示词生成', text: '结合剧情、参考图与台词生成分镜计划及视频提示词。', image: 'prompt-master.jpg', alt: '提示词大师产品操作界面', credit: 'https://mcauliffe-yzk.github.io/yzk_portfolio/' },
    { title: '六阶段 Agent 工作流', text: '根据分镜需求检索影视案例，生成提示词并执行十维审查。', graphic: 'workflow' },
    { title: '生成效率评测', text: '30 组对照测试中，平均生成尝试次数从 3.5 次降至 1.5 次，减少约 57%。', graphic: 'comparison' }
  ],
  xunlei: [
    { title: '经营指标看板', text: '按渠道和地区分析新增、活跃、付费及复购表现。', graphic: 'funnel' },
    { title: '流失预警模型', text: '提取 51 个用户行为特征，按付费层级筛选预警阈值。', graphic: 'signals' },
    { title: '召回效果跟踪', text: '自动推送预警名单，回填召回结果，分层跟踪运营效果。', graphic: 'recall' }
  ],
  sports: [
    { title: '篮球 · 山水杯', text: '浙江大学「山水杯」篮球赛冠军、MVP。', graphic: 'basket' },
    { title: '排球 · 卓华杯', text: '浙江大学「卓华杯」排球联赛冠军。', graphic: 'volley' },
    { title: '田径 · 跳高与跳远', text: '院运会跳高冠军，校运会跳远第四名。', graphic: 'track' }
  ]
};

const viewer = document.querySelector('dialog');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function diagram(name) {
  const gold = '#ebbd8a';
  const mint = '#81d6c8';
  const label = (left, top, text, size = 24, color = '#f4efe9') =>
    `<text x="${left}" y="${top}" fill="${color}" font-size="${size}">${text}</text>`;
  const path = (shape, color, weight = 2) =>
    `<path d="${shape}" fill="none" stroke="${color}" stroke-width="${weight}"/>`;
  const node = (left, top, text, color) =>
    `<rect x="${left}" y="${top}" width="158" height="62" rx="12" fill="${color}" fill-opacity=".09" stroke="${color}" stroke-opacity=".55"/>
     <text text-anchor="middle" x="${left + 79}" y="${top + 39}" fill="${color}" font-size="23">${text}</text>`;
  let body = '';
  let background = '#101c2a';
  if (name === 'workflow' || name === 'recall') {
    const product = name === 'workflow';
    const steps = product ? ['理解意图','导演规划','检索案例','生成文稿','十维审查','按需重写'] : ['提取特征','分层预警','推送名单','运营跟进','回填结果','评估召回'];
    const tone = product ? gold : mint;
    if (product) background = '#211c20';
    body = label(34,51,product ? 'Agent 工作流' : '付费用户召回流程',26,tone)
      + path('M192 121h70m158 0h70m-300 126h70m158 0h70M570 152v30H113v34',tone+'99')
      + steps.map((step,index)=>node(34 + index%3*227,90 + Math.floor(index/3)*126,(index+1)+'  '+step,tone)).join('');
  } else if (name === 'comparison') {
    background = '#211c20';
    body = label(38,60,'平均生成尝试次数',27) + label(485,60,'30 组对照',22,gold)
      + label(38,152,'优化前') + label(38,251,'优化后')
      + '<rect x="142" y="118" width="385" height="46" rx="6" fill="#898498"/><rect x="142" y="217" width="165" height="46" rx="6" fill="#e6b885"/>'
      + label(547,152,'3.5 次',27) + label(327,251,'1.5 次',27,gold);
  } else if (name === 'funnel' || name === 'signals') {
    const signals = name === 'signals';
    const items = signals ? ['付费','聊天','送礼','游戏'] : ['新增','活跃','付费','复购'];
    body = label(36,58,signals ? '预警特征' : '经营看板',27,mint)
      + label(36,167,signals ? '51 个特征' : '150+ 项',60)
      + label(38,219,signals ? '4 类行为信号' : '埋点配置与迭代',24,mint)
      + items.map((item,index)=>node(465,27 + index*72,item,mint)).join('');
  } else {
    const [sport, result, event] = {
      basket: ['BASKETBALL','MVP','山水杯篮球赛'],
      volley: ['VOLLEYBALL','冠军','卓华杯排球联赛'],
      track: ['ATHLETICS','第一名','院运会跳高']
    }[name];
    background = '#221d23';
    body = path(name === 'track' ? Array.from({length:9},(_,index)=>`M${270+index*33} 380q0 -320 430 -330`).join(' ') :
      name === 'basket' ? 'M502 0V360M310 180a192 192 0 1 0 384 0a192 192 0 1 0 -384 0M306 180h400M389 20Q585 180 389 340M615 20Q419 180 615 340' :
      'M615 25L375 320M470 0l245 245M373 101l247 247M314 269L543 0M418 338L690 14M394 144L541 291',gold+'70',4)
      + label(35,60,sport,22,gold)+label(34,190,result,72)+label(36,251,event,25,gold);
  }
  return `<svg viewBox="0 0 680 360" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><rect width="680" height="360" fill="${background}"/>${body}</svg>`;
}

function fieldViewer(items, start, sync) {
  let current = start;
  const box = document.createElement('dialog');
  box.className = 'field-view';
  box.setAttribute('aria-label','禾脉实景大图');
  box.innerHTML = '<div class="view-top"><span></span><button class="size"></button><button class="exit" aria-label="关闭大图">×</button></div><div class="view-image"><img alt=""></div><div class="view-bottom"><button aria-label="上一张">‹</button><p aria-live="polite"></p><button aria-label="下一张">›</button></div>';
  document.body.append(box);
  const frame = box.querySelector('.view-image'), photo = frame.firstChild;
  const size = box.querySelector('.size');
  function zoom(active) {
    photo.classList.toggle('native',active);
    size.textContent = active ? '适应窗口' : '查看细节';
    const [x,y] = items[current].focus || [.5,.5];
    frame.scrollLeft = active ? photo.width*x-frame.clientWidth/2 : 0;
    frame.scrollTop = active ? photo.height*y-frame.clientHeight/2 : 0;
  }
  function render(i) {
    current = (i + items.length) % items.length;
    const item = items[current];
    photo.src = item.image;
    photo.alt = item.alt;
    box.querySelector('span').textContent = '0'+(current+1)+' / 0'+items.length+'　'+item.title;
    box.querySelector('p').textContent = item.text;
    const startZoom = innerWidth < 780 && !!item.focus;
    photo.style.aspectRatio=item.image.endsWith(".webp")?"4290/1856":"16/9";
    photo.onload = () => zoom(startZoom);
    zoom(startZoom);
  }
  const [back,forward] = box.querySelectorAll('.view-bottom button');
  back.onclick = () => render(current-1);
  forward.onclick = () => render(current+1);
  size.onclick = photo.onclick = () => zoom(!photo.classList.contains('native'));
  box.querySelector('.exit').onclick = () => box.close();
  box.onkeydown = e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      render(current + (e.key === 'ArrowLeft' ? -1 : 1));
    }
  };
  box.onclick = e => { if (e.target === box) box.close(); };
  box.onclose = () => { box.remove(); sync(current); };
  box.showModal();
  render(start);
}

function createSlide(item) {
  const slide = document.createElement('div');
  slide.className = 'slide';
  if (!item.image) {
    slide.innerHTML = diagram(item.graphic);
    return slide;
  }
  const zoom = document.createElement('button');
  zoom.className = 'zoom';
  zoom.setAttribute('aria-label', '放大查看：' + item.alt);
  const image = new Image();
  image.loading = 'lazy';
  image.alt = item.alt;
  image.src = item.image;
  zoom.append(image);
  slide.append(zoom);
  zoom.addEventListener('click', () => {
    const full = viewer.querySelector('img');
    full.src = item.image;
    full.alt = item.alt;
    viewer.querySelector('p').textContent = item.title;
    viewer.showModal();
  });
  return slide;
}

// Each collection is an ordered gallery with a single, short caption per image.
const fieldCollections = [
  {name:'系统实景', items:[
    {title:'全省总览', label:'浙江 · 11 个地市', text:'汇总浙江 11 市耕地数量与面积，按区县展示地块分布。',image:'fieldpulse-01.jpg',focus:[.15,.6]},
    {title:'区域筛选', label:'省、市、县、乡', text:'支持省、市、县、乡四级筛选，图中为杭州市良渚街道 6,510 块耕地。',image:'fieldpulse-02.jpg',focus:[.16,.62]},
    {title:'作物分布', label:'晚稻面积占比', text:'良渚街道 2026 年下半年晚稻面积占耕地面积的 33.99%，绿色为晚稻田。',image:'fieldpulse-03.jpg',focus:[.16,.7]},
    {title:'长势对比', label:'当期与常年同期', text:'对比当期与常年同期长势，定位长势偏低的地块。',image:'fieldpulse-04.jpg',focus:[.16,.63]},
    {title:'地块查询', label:'单块晚稻田', text:'单地块查询示例 · 2026 年 12 月 6 日，该地块晚稻长势较常年同期低 3.6%。',image:'fieldpulse-05.jpg',focus:[.657,.43]}
  ]},
  {name:'研究图解', items:[
    {title:'卫星观测',label:'S-CCD 2.0',text:'基于 S-CCD 2.0 建模，用卡尔曼滤波逐次更新植被指数曲线。',image:'field-update.svg'},
    {title:'阶段识别',label:'植被指数 EVI',text:'依据 EVI 曲线峰谷划分生长周期，按相对振幅识别作物生长阶段。',image:'field-season.svg'},
    {title:'省域制图',label:'30 米分辨率',text:'浙江省 30 米作物分布图 · 2025 年上半年作物底图（左）与 2026 年 10 月 20 日晚稻分布（右）。',image:'field-atlas.webp'},
    {title:'六期监测',label:'有效长势覆盖率',text:'2026 年六期监测覆盖 220 万余块耕地，各期有效长势覆盖率为 97.50%–98.02%。',image:'field-coverage.svg'}
  ]}
];
for (const set of fieldCollections) for (const item of set.items) item.alt = item.title+'，'+item.text;

function makeShowcase(root,groups) {
  const get = selector => root.querySelector(selector);
  const stage = get('.show-stage'), image = stage.querySelector('img'), list = get('.show-list');
  const play = get('.autoplay'), note = get('figcaption span');
  let choice = 0, current = 0, items, auto = false, inView = true, timer;
  const two = n => String(n).padStart(2,'0');
  function schedule() {
    clearInterval(timer);
    if (auto && inView && !document.hidden) timer = setInterval(()=>select(current+1,true),6200);
  }
  function playback(value) {
    auto = value;
    play.title = auto ? '暂停轮播' : '自动播放';
    play.textContent = auto ? 'Ⅱ' : '▶';
    play.setAttribute('aria-label',play.title);
    note.setAttribute('aria-live',auto?'off':'polite');
    schedule();
  }
  function select(position,automatic=false) {
    if (!automatic) playback(false);
    current = (position+items.length)%items.length;
    const item = items[current];
    image.src = item.image;
    image.alt = item.alt;
    stage.setAttribute('aria-label','放大查看'+item.title);
    stage.classList.toggle('atlas',item.image.endsWith('.webp'));
    get('.count').textContent = two(current+1)+' / '+two(items.length);
    note.textContent = item.text;
    Array.from(list.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
    if (!reduceMotion.matches) image.animate([{opacity:.55},{opacity:1}],{duration:230});
  }
  const sets = groups.map((g,i)=>{
    const btn=document.createElement('button');
    btn.textContent=g.name;
    btn.onclick=()=>openSet(i);
    get('.show-switch').append(btn);
    return btn;
  });
  function openSet(i) {
    choice = i;
    items = groups[i].items;
    sets.forEach((button,k)=>button.setAttribute('aria-pressed',String(k===choice)));
    list.replaceChildren();
    for (const [k,item] of items.entries()) {
      const b = document.createElement('button'),thumb = new Image();
      thumb.alt=''; thumb.src=item.image;thumb.decoding='async';
      const name=document.createElement('strong'),label=document.createElement('small');
      name.textContent=item.title;label.textContent=item.label;
      b.setAttribute('aria-label','第'+(k+1)+'张，'+item.title);
      b.append(thumb,name,label);
      b.onclick=()=>select(k);
      list.append(b);
    }
    select(0);
  }
  function openViewer(){
    playback(false);
    fieldViewer(items,current,select);
  }
  get('.previous').onclick=()=>select(current-1);
  get('.next').onclick=()=>select(current+1);
  play.onclick=()=>playback(!auto);
  stage.onclick=get('.see-full').onclick=openViewer;
  root.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    select(current+(e.key==='ArrowLeft'?-1:1));
  };
  let start;
  stage.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  stage.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>Math.max(38,Math.abs(dy))) {
      e.preventDefault();
      select(current+(dx<0?1:-1));
    }
    start=null;
  },{passive:false});
  document.addEventListener('visibilitychange',schedule);
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{
    inView=entry.isIntersecting; schedule();
  },{threshold:.2}).observe(stage);
  openSet(0);
}

function makeGallery(figure) {
  const group = figure.dataset.gallery;
  if (group === 'field') return makeShowcase(figure,fieldCollections);
  const items = galleries[group];
  const profile = group === 'profile' && !items.every(item => item.image);
  const track = document.createElement('div');
  track.className = 'track';
  if (!profile) items.forEach(item => track.append(createSlide(item)));
  const controls = document.createElement('div');
  controls.className = 'controls';
  controls.innerHTML = `<span class="count"></span><div class="points"></div>
    <button aria-label="上一张"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></button>
    <button aria-label="下一张"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.7"/></svg></button>`;
  const caption = document.createElement('figcaption');
  caption.setAttribute('aria-live', 'polite');
  caption.setAttribute('aria-atomic', 'true');
  if (!profile) figure.append(track);
  figure.append(controls, caption);
  const [previous,next] = controls.querySelectorAll('button');
  const points = items.map((item,position) => {
    const point = document.createElement('button');
    point.className = 'point';
    point.setAttribute('aria-label', '第' + (position+1) + '张：' + item.title);
    point.addEventListener('click', () => goTo(position));
    controls.querySelector('.points').append(point);
    return point;
  });
  let index = -1;
  function display(position) {
    if (index === position) return;
    index = position;
    const item = items[index];
    if (profile) {
      currentScene = index;
      draw(index);
    }
    controls.querySelector('.count').textContent = '0' + (index+1) + ' / 0' + items.length;
    points.forEach((button,number) => button.setAttribute('aria-pressed', String(number === index)));
    const heading = document.createElement('b');
    heading.textContent = item.title;
    caption.replaceChildren(heading, item.text);
    if (item.credit) {
      const credit = document.createElement('a');
      credit.href = item.credit;
      credit.target = '_blank';
      credit.rel = 'noopener noreferrer';
      credit.textContent = ' 截图来源';
      caption.append(credit);
    }
  }
  function goTo(position) {
    const target = (position + items.length) % items.length;
    if (profile) return display(target);
    const stride = track.children[1].offsetLeft - track.children[0].offsetLeft;
    track.scrollTo({left:target*stride, behavior:reduceMotion.matches || Math.abs(index-target)>1 ? 'instant' : 'smooth'});
  }
  previous.addEventListener('click', () => goTo(index-1));
  next.addEventListener('click', () => goTo(index+1));
  figure.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    goTo(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  if (profile) {
    let origin;
    const area = figure.closest('section');
    area.addEventListener('touchstart', event => { origin = event.touches[0]; }, {passive:true});
    area.addEventListener('touchend', event => {
      const end = event.changedTouches[0];
      const distance = origin.clientX - end.clientX;
      if (Math.abs(distance)>Math.max(48, Math.abs(origin.clientY-end.clientY))) goTo(index + (distance>0 ? 1 : -1));
    }, {passive:true});
  } else {
    track.addEventListener('scroll', () => {
      const stride = track.children[1].offsetLeft - track.children[0].offsetLeft;
      if (stride) display(Math.min(items.length-1,Math.max(0,Math.round(track.scrollLeft/stride))));
    }, {passive:true});
  }
  display(0);
}

document.querySelectorAll('figure[data-gallery]').forEach(makeGallery);
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});

const menu = document.querySelector('.menu');
const header = document.querySelector('header');
const anchors = [...document.querySelectorAll('nav a')];
const sections = anchors.map(anchor => document.querySelector(anchor.hash));

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '收起导航' : '打开导航');
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

function trackSection() {
  const bottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
  const current = bottom ? sections.length-1 : sections.reduce((active,section,index) =>
    section.getBoundingClientRect().top < Math.max(header.offsetHeight + 8,window.innerHeight * .35) ? index : active, 0);
  header.classList.toggle('scrolled', scrollY > 36);
  anchors.forEach((anchor, index) => {
    if (index === current) anchor.setAttribute('aria-current','location');
    else anchor.removeAttribute('aria-current');
  });
}
trackSection();
window.addEventListener('scroll',trackSection,{passive:true});
window.addEventListener('resize',trackSection);
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrived');
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.chapter-heading,.panel,.schools').forEach(element => reveal.observe(element));
}
