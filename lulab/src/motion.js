const c=document.querySelector('canvas'),ctx=c.getContext('2d');

function draw(t){
 const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;
 const d=Math.min(devicePixelRatio,2),k=Math.min(w/710,h/440);
 if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
 ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);ctx.translate(w/2,h/2);ctx.scale(k,k);
 const nodes=[],edges=[],S=Math.sin,C=Math.cos;
 function add(x,y,z,r,color){let a=.24*S(.46*t),xx=x*C(a)-z*S(a),zz=x*S(a)+z*C(a),p=940/(950-zz);nodes.push({x:xx*p,y:(y+9*S(x*.012+t))*p,z:zz,r:r*p,color});return nodes.length-1}
 for(let row=0;row<3;row++){
 let prev;
 for(let i=0;i<15;i++){
 let ang=i*.68+row*2.09+t*.33,x=(i-7)*40,y=99*S(ang)-x*.22+(i%2)*18,z=106*C(ang);
 let id=add(x,y,z,i%3===0?24:14,['#6248b0','#1b999c','#9683cf'][row]);
 if(i)edges.push([prev,id,0]);prev=id;
 if(i%3===0){let a=add(x+20,y+44*S(ang+1.7),z+48*C(ang+1.7),10,'#b4b8db');edges.push([a,id,0])}
 if(row&&i%4===1)edges.push([id,id-20,1])
 }}
 for(const [i,j,weak] of edges){let a=nodes[i],b=nodes[j];ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=weak?'#756fab66':'#8682ab99';ctx.lineWidth=weak?1.8:5;ctx.setLineDash(weak?[5,6]:[]);ctx.stroke()}
 ctx.setLineDash([]);
 for(const {x,y,z,r,color} of nodes.sort((a,b)=>a.z-b.z)){
 let g=ctx.createRadialGradient(x-r*.38,y-r*.5,0,x,y,r);
 g.addColorStop(0,'#ffffff');g.addColorStop(.25,color+'99');g.addColorStop(.83,color);g.addColorStop(1,'#493876');
 ctx.globalAlpha=.81+z*.0013;ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
 }ctx.globalAlpha=1
}
let clock=0,last=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function tick(now){
 const dt=Math.min(90,now-last);
 if(dt>=32){last=now;if(!reduce.matches&&!document.hidden){clock+=dt/1000;draw(clock)}}
 requestAnimationFrame(tick)
}
new ResizeObserver(()=>draw(clock)).observe(c);
draw(0);requestAnimationFrame(tick);
