const canvas=document.querySelector('canvas'), context=canvas.getContext('2d');
const {sin,cos,exp,PI}=Math;
function draw(scene=0){
  const width=canvas.clientWidth,height=canvas.clientHeight,scale=Math.min(2,devicePixelRatio);
  canvas.width=width*scale;canvas.height=height*scale;context.scale(scale,scale);
  const mobile=width<=760, size=mobile?Math.min(width*1.46,height*.78):Math.min(width*.69,height*1.17);
  const center=width*(mobile?.62:.756), horizon=mobile?height-204:height*.47;
  context.translate(center,horizon);context.scale(size,size);
  let seed=3421;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  function glow(horizontal,vertical,radius,colors){
    const gradient=context.createRadialGradient(horizontal,vertical,0,horizontal,vertical,radius);
    colors.forEach(([stop,color])=>gradient.addColorStop(stop,color));context.fillStyle=gradient;context.fillRect(horizontal-radius,vertical-radius,2*radius,2*radius);
  }
  glow(0,0,.65,[[0,'#305460'],[.53,'#103043'],[1,'#07131e00']]);
  glow(0,-.05,.34,[[0,'#ff986699'],[.55,'#ff926423'],[1,'#ff976000']]);
  for(let index=0;index<470;index++){
    const horizontal=random()*1.6-1,vertical=random()*.7-.62;
    context.fillStyle=`rgba(193,243,255,${random()*.7})`;context.beginPath();context.arc(horizontal,vertical,random()*.00125,0,2*PI);context.fill();
  }
  const sun=context.createLinearGradient(0,-.211,0,.04);sun.addColorStop(0,['#ffe4b9','#dbfff6','#ffeaff'][scene]);sun.addColorStop(1,['#ff896a','#59daca','#a699ef'][scene]);context.fillStyle=sun;
  context.save();context.beginPath();context.arc(0,-.085,.126,0,2*PI);context.clip();context.fillRect(-.13,-.22,.26,.132);
  for(let index=0;index<16;index++)context.fillRect(-.13,-.088+index*.009,.26,.0086-index*.00038);
  context.restore();
  const peak=(value)=>exp(-value*value);
  for(let row=0;row<155;row++){
    const depth=row/154,points=[];
    for(let column=0;column<=780;column++){
      const across=column/600-.77, offset=across+.085*sin(depth*8+across*5+scene*2);
      const ridge=.19*peak((offset+.235)*7)*peak((depth-.24)*5)+.22*peak((offset-.24)*6)*peak((depth-.36)*4)+.145*peak((offset+.06)*6)*peak((depth-.63)*6)+.09*peak((offset+.42)*9)*peak((depth-.55)*5);
      const folds=.012*sin(28*across+depth*14)+.008*cos(42*offset-depth*7)+.004*sin(93*offset+depth*18)+.002*sin(174*offset-depth*30);
      points.push([across,.04+depth*depth*.53-ridge+folds*(.45+ridge*6)+.025*sin(across*10-depth*9)]);
    }
    context.beginPath();for(const point of points)context.lineTo(...point);
    context.strokeStyle=`rgba(${80+depth*40},${180+65*depth},${207+25*depth},${.36+.52*sin(depth*PI)})`;context.lineWidth=.85/size;
    context.fillStyle=`rgb(6,${24+depth*15},${38+depth*13})`;context.lineTo(.53,1);context.lineTo(-.77,1);context.fill();context.stroke();
    for(let index=0;index<12;index++){
      const point=points[Math.floor(random()*780)];context.fillStyle='#b0fff2';context.fillRect(...point,.0016,.0016);
    }
  }
  const fade=context.createLinearGradient(0,.17,0,(height-horizon)/size);fade.addColorStop(0,'#07131e00');fade.addColorStop(1,'#07131e');context.fillStyle=fade;context.fillRect(-1,.17,2,1);
}
let currentScene=0;
draw();window.addEventListener('resize',()=>draw(currentScene));
const anchors=[...document.querySelectorAll('nav a')];
anchors.at(-1).textContent='运动生活';
function track(){
  const current=anchors.filter(link=>document.querySelector(link.hash).getBoundingClientRect().top<innerHeight*.4).pop();
  for(const link of anchors)link.classList.toggle('active',link===current);
}
track();window.addEventListener('scroll',track,{passive:true});
