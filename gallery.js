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
    { title: '浙江有多少块耕地？', text: '禾脉收录了浙江省约 220 万块耕地。地图上颜色越深，这个区县的耕地块数就越多。', image: 'fieldpulse-01.jpg', alt: '浙江省 2,203,312 块耕地的区县分布图', focus: [.15,.60] },
    { title: '把范围缩小到良渚', text: '依次选择杭州、余杭区和良渚街道，统计范围缩小到 6,510 块耕地。放大地图，各地块的颜色标出了作物的生长阶段。', image: 'fieldpulse-02.jpg', alt: '良渚街道耕地统计和生长阶段图层', focus: [.16,.60] },
    { title: '晚稻种在哪里？', text: '切换到种植类型，绿色标出晚稻田。2026 年下半年，晚稻占良渚街道耕地面积的 33.99%。', image: 'fieldpulse-03.jpg', alt: '晚稻种植分布与当期作物面积占比', focus: [.16,.69] },
    { title: '今年长得怎么样？', text: '我用历年卫星观测估算作物在这个时节的长势，再与当期观测对比。左侧是差异的分布，右侧可以查看哪些田块长势偏弱。', image: 'fieldpulse-04.jpg', alt: '作物长势相对模型预期的偏差分布与分级地图', focus: [.16,.63] },
    { title: '点开一块晚稻田', text: '2026 年 12 月 6 日的观测显示，红框里这块田的晚稻处于休眠期，长势比常年同期低 3.6%。信息卡还列出了生长阶段判断的置信度。', image: 'fieldpulse-05.jpg', alt: '晚稻地块观测卡，生长阶段为休眠期，长势较常年偏弱 3.6%', focus: [.657,.43] }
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
    const [x,y] = items[current].focus;
    frame.scrollLeft = active ? photo.width*x-frame.clientWidth/2 : 0;
    frame.scrollTop = active ? photo.height*y-frame.clientHeight/2 : 0;
  }
  function render(i) {
    current = (i + items.length) % items.length;
    const item = items[current];
    photo.src = item.image;
    photo.alt = item.alt;
    box.querySelector('span').textContent = '0'+(current+1)+' / 05　'+item.title;
    box.querySelector('p').textContent = item.text;
    zoom(innerWidth < 780);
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

function createSlide(item, open) {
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
    if (open) return open();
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
  const field = group === 'field';
  let timer, autoplay = false, visible = false;
  if (!profile) items.forEach((item,i) => track.append(createSlide(item, field ? () => {
    togglePlay(false);
    fieldViewer(items,i,goTo);
  } : null)));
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
    if (field) Array.from(track.children).forEach((slide,i) => {
      slide.querySelector('button').tabIndex = i === index ? 0 : -1;
    });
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
  function schedule() {
    clearInterval(timer);
    if (visible && autoplay && !document.hidden)
      timer = setInterval(() => goTo(index+1,true),7500);
  }
  function togglePlay(value) {
    autoplay = value;
    play.textContent = value ? 'Ⅱ' : '▶';
    play.title = value ? '暂停轮播' : '自动播放';
    play.setAttribute('aria-label', play.title);
    caption.setAttribute('aria-live', value ? 'off' : 'polite');
    schedule();
  }
  let play;
  if (field) {
    play = document.createElement('button');
    play.className = 'autoplay';
    controls.insertBefore(play,previous);
    play.onclick = () => togglePlay(!autoplay);
    togglePlay(false);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio > .25;
        schedule();
      }, {threshold:[0,.26]}).observe(figure);
    } else visible = true;
    document.addEventListener('visibilitychange',schedule);
    track.addEventListener('pointerdown',() => togglePlay(false));
    track.addEventListener('wheel',e => { if (e.deltaX) togglePlay(false); },{passive:true});
    const stamp = document.createElement('small');
    stamp.className = 'field-source';
    stamp.textContent = '禾脉系统实景 · 数据更新于 2026 年 12 月 17 日';
    figure.append(stamp);
  }
  function goTo(position, auto = false) {
    if (field && !auto) togglePlay(false);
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
