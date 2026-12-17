const galleries = {
  profile: [
    { title: '遥感里的我', text: '读研时，我把一年里的卫星观测连起来，看一块田怎样从播种走到收获。' },
    { title: '业务里的我', text: '在迅雷，我关注付费用户离开之前，聊天、送礼和游戏行为发生了什么变化。' },
    { title: '球场上的我', text: '离开电脑，我会换上球鞋。篮球之外，我也参加排球和触式橄榄球比赛。' }
  ],
  prompt: [
    { title: '从一句想法到一组镜头', text: '创作者提供剧情、参考图和台词，助手把这些要求整理成可用于生成视频的提示词。', image: 'prompt-master.jpg', alt: '提示词大师产品操作界面', credit: 'https://mcauliffe-yzk.github.io/yzk_portfolio/' },
    { title: '为什么先规划，再检索？', text: '先确定镜头和叙事节奏，才能按时长和风格找案例。通过全部审查的文稿直接交付，无需重写。', graphic: 'workflow' },
    { title: '每次定稿平均少试两次', text: '在 30 组对照测试中，平均尝试次数从 3.5 次降至 1.5 次，减少约 57%。', graphic: 'comparison' }
  ],
  xunlei: [
    { title: '先看清用户行为', text: '从新增到复购，统一埋点口径后，就能按渠道和地区对比各环节的表现。', graphic: 'funnel' },
    { title: '寻找流失信号', text: '从付费、聊天、送礼和游戏中提取特征，再按消费层级寻找预警阈值。', graphic: 'signals' },
    { title: '把预警交给运营', text: '名单定时推送到钉钉文档，召回结果回填到看板，便于复盘各档用户的表现。', graphic: 'recall' }
  ],
  field: [
    { title: '从全省找到一块田', text: '地图覆盖浙江省约 220 万个地块，可以从省级统计查到乡镇。', graphic: 'plots' },
    { title: '读懂作物的生长曲线', text: '曲线的峰谷帮助划分生长周期，上升和下降的幅度则用来判断作物的生长阶段。', graphic: 'season' },
    { title: '跟踪变化', text: '当地表信号持续偏离原来的规律，系统会重新识别种植类型。', graphic: 'change' }
  ],
  sports: [
    { title: '篮球 · 山水杯', text: '和队友一起拿下浙江大学山水杯篮球赛冠军，我也获得了 MVP。', graphic: 'basket' },
    { title: '排球 · 卓华杯', text: '从篮球场换到排球场，和队友一起拿下校内排球联赛冠军。', graphic: 'volley' },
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
  } else if (name === 'plots') {
    background = '#112321';
    body = '<g transform="translate(425 -90) rotate(28)">'+Array.from({length:36},(_,index)=>
      `<rect x="${index%6*70}" y="${Math.floor(index/6)*79}" width="66" height="74" rx="5" fill="${['#6ab69e','#859d5e','#3c806e','#35675b','#dab775'][index*13%5]}" opacity=".82"/>`).join('')+'</g>'
      + label(34,60,'地块示意',23,mint)+label(34,166,'约 220 万',46)+label(34,215,'浙江省监测地块',21,mint);
  } else if (name === 'season' || name === 'change') {
    const season = name === 'season';
    background = '#102421';
    body = label(36,57,season ? 'EVI 生长曲线 · 示意' : '结构断点 · 示意',26,mint)
      + path('M42 95V278H638','#66877f')
      + path(season ? 'M43 254C176 254 195 92 335 98S493 242 634 251' : 'M43 190Q118 50 193 190T343 190T493 190T638 190',mint,5)
      + (season ? label(86,155,'生长') + label(507,155,'收获') : path('M342 86V275M343 190L365 251L449 231L532 254L636 233',gold,4)+label(374,212,'持续偏离',22,gold));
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

function makeGallery(figure) {
  const group = figure.dataset.gallery;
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
