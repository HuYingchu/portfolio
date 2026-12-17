const galleries=[
  ['.hero',[
    ['遥感里的我','读研时，我把一年里的卫星观测连起来，看一块田怎样从播种走到收获。'],
    ['业务里的我','在迅雷，我关注付费用户离开之前，聊天、送礼和游戏行为发生了什么变化。'],
    ['球场上的我','离开电脑，我会换上球鞋。篮球之外，我也参加排球和触式橄榄球比赛。']]],
  ['#work article:first-of-type>div',[
    ['先看清用户行为','从新增到复购，我把 150 余项埋点配置与迭代串进日常分析。','150+','埋点配置与迭代'],
    ['寻找流失信号','从付费、聊天、送礼和游戏中提取特征，再按消费层级寻找预警阈值。','51','行为特征'],
    ['把预警交给运营','高付费样本的识别 Lift 达 2.06。名单定时推送，召回结果回填到看板。','2.06','高付费样本 Lift']]],
  ['#work article:last-of-type>div',[
    ['先理解创作意图','先规划镜头，再检索参考模板，最后检查人物和台词有没有遗漏。','6','Agent 工作阶段'],
    ['逐组比较生成效果','对照测试里，我重点检查漏台词、首帧提前揭示剧情等问题。','30','对照测试组数'],
    ['减少重复尝试','经过检索和审查策略调整，平均生成尝试次数从 3.5 次降到 1.5 次。','3.5 → 1.5','平均尝试次数']]],
  ['#study article>div',[
    ['从全省找到一块田','地图覆盖浙江省约 220 万个地块，可以从省级统计查到乡镇。','220 万','浙江省地块数 · 约'],
    ['读懂作物的生长曲线','曲线的峰谷帮助划分生长周期，上升和下降的幅度则用来判断生长阶段。','EVI','增强型植被指数'],
    ['跟踪变化','每周更新观测。当地表信号持续偏离原来的规律，系统会重新识别种植类型。','S-CCD','时序变化检测']]],
  ['#life article>div',[
    ['篮球 · 山水杯','和队友一起拿下浙江大学山水杯篮球赛冠军，我也获得了 MVP。','MVP','山水杯篮球赛'],
    ['排球 · 卓华杯','从篮球场换到排球场，和队友一起拿下校内排球联赛冠军。','冠军','卓华杯排球联赛'],
    ['田径 · 跳高与跳远','院运会跳高冠军，校运会跳远第四名。','第 1 名','院运会跳高']]]
];
function artwork(group,index,value,label){
  const color=['','#67e0cd','#ffbc96','#97dbaf','#9cbeff'][group];
  const paths=Array.from({length:24},(_,line)=>{
    const shift=line*6+index*23;
    if(group===4)return `<circle cx="475" cy="${145+index*35}" r="${shift+20}"/>`;
    if(group===2)return `<rect x="${310+line*5}" y="${shift-60}" width="205" height="160" rx="24" transform="rotate(${index*8-18} 410 130)"/>`;
    return `<path d="M-10 ${210+shift} Q220 ${300+shift} 330 ${135+shift/2} T550 ${shift-65}"/>`;
  }).join('');
  return `<svg viewBox="0 0 512 288" role="img" aria-label="${label} ${value}"><g fill="none" stroke="${color}" opacity=".48">${paths}</g><text x="32" y="134" font-size="${value.length>7?48:65}" fill="${color}" font-weight="600">${value}</text><text x="34" y="181" font-size="22" fill="white">${label}</text></svg>`;
}
galleries.forEach(([selector,slides],group)=>{
  const figure=document.createElement('figure');
  figure.innerHTML='<div class="picture"></div><div class="controls"><small></small><button aria-label="上一张">‹</button><button aria-label="下一张">›</button></div><figcaption aria-live="polite"></figcaption>';
  document.querySelector(selector).append(figure);
  let index=0,start;
  function show(step){
    index=(index+step+slides.length)%slides.length;
    const [title,caption,value,label,image]=slides[index];
    if(!group){currentScene=index;draw(index)}
    figure.querySelector('.picture').innerHTML=image?`<img src="${image}" alt="${title}">`:group?artwork(group,index,value,label):'';
    figure.querySelector('small').textContent=`0${index+1} / 0${slides.length}`;
    figure.querySelector('figcaption').innerHTML=`<b>${title}</b>${caption}`;
  }
  figure.querySelectorAll('button').forEach((button,position)=>button.onclick=()=>show(position?1:-1));
  figure.onkeydown=event=>{if(['ArrowLeft','ArrowRight'].includes(event.key))show(event.key==='ArrowRight'?1:-1)};
  const swipeArea=group?figure:figure.parentElement;
  swipeArea.ontouchstart=event=>start=event.touches[0];
  swipeArea.ontouchend=event=>{const end=event.changedTouches[0],delta=start.clientX-end.clientX;if(Math.abs(delta)>Math.max(45,Math.abs(start.clientY-end.clientY)))show(delta>0?1:-1)};
  show(0);
});
