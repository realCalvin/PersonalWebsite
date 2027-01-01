// Crayon kit: the code that drew the crayon slides by @tech.withcalvin. Free to use and change.
// Call start(canvas) first. Everything is drawn with many wobbly strokes, then paper grain is knocked out.
const TAU=Math.PI*2;let _s=7;const seed=n=>_s=n>>>0,R=()=>{_s=_s+0x6D2B79F5|0;let t=Math.imul(_s^_s>>>15,1|_s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},J=a=>(R()-.5)*2*a;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c};
let GR;const INK='#2b2a33',RED='#e0382f',BLU='#2466c9',GRN='#2f9a4b',YEL='#f6b91c',ORG='#f07a1e',PUR='#7b46b8',PNK='#ee6fa0',BRN='#8a5230',SKY='#62b5e8',GRY='#8b8b93';
function grain(){const c=mk(700,700),g=c.getContext('2d'),d=g.createImageData(700,700),a=new Float32Array(490000),b=new Float32Array(490000);for(let i=0;i<490000;i++)a[i]=R();
 for(let y=0;y<700;y++)for(let x=0;x<700;x++){let s=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)s+=a[(y+j+700)%700*700+(x+i+700)%700];b[y*700+x]=s/9}
 for(let i=0;i<490000;i++){const v=(b[i]-.5)*3.2+(a[i]-.5)*.5;d.data[i*4+3]=v>.3?215:v>.08?(v-.08)/.22*170:0}g.putImageData(d,0,0);return c}
function lay(c,x,y,w,h,f,k=1){x=Math.floor(x);y=Math.floor(y);const o=mk(w,h),g=o.getContext('2d');g.translate(-x,-y);f(g);g.globalCompositeOperation='destination-out';g.globalAlpha=k;const pt=g.createPattern(GR,'repeat');pt.setTransform(new DOMMatrix([1.5,.25,-.2,1.3,0,0]));g.fillStyle=pt;g.fillRect(x,y,w,h);c.save();c.globalCompositeOperation='multiply';c.drawImage(o,x,y);c.restore()}
const bb=P=>{const X=P.map(p=>p[0]),Y=P.map(p=>p[1]);return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};
const ell=(x,y,rx,ry=rx,a=0,n=26)=>Array.from({length:n},(_,i)=>{const t=i/n*TAU,X=Math.cos(t)*rx,Y=Math.sin(t)*ry;return[x+X*Math.cos(a)-Y*Math.sin(a)+J(rx*.02),y+X*Math.sin(a)+Y*Math.cos(a)+J(ry*.02)]});
const rect=(x,y,w,h)=>[[x+J(5),y+J(5)],[x+w+J(5),y+J(5)],[x+w+J(5),y+h+J(5)],[x+J(5),y+h+J(5)]];
function curve(g,P,close){g.beginPath();if(close){const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(P[P.length-1],P[0]);g.moveTo(...s);P.forEach((p,i)=>g.quadraticCurveTo(...p,...m(p,P[(i+1)%P.length])));g.closePath()}else{g.moveTo(...P[0]);for(let i=1;i<P.length-1;i++)g.quadraticCurveTo(...P[i],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);g.lineTo(...P[P.length-1])}}
const poly=(g,P)=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath()};
// fill a shape with back-and-forth scribble
function fill(c,P,col,o={}){o={a:-.9,gap:11,w:13,soft:1,base:.3,...o};const[x0,y0,x1,y1]=bb(P),m=24;lay(c,x0-m,y0-m,x1-x0+2*m,y1-y0+2*m,g=>{g.save();o.soft?curve(g,P,1):poly(g,P);g.fillStyle=col;g.globalAlpha=o.base;g.fill();g.globalAlpha=1;g.lineWidth=10;g.strokeStyle='#000';g.clip();
  const cx=(x0+x1)/2,cy=(y0+y1)/2,r=Math.hypot(x1-x0,y1-y0)/2+10;g.translate(cx,cy);g.rotate(o.a);g.strokeStyle=col;g.lineCap=g.lineJoin='round';g.globalAlpha=.78;g.beginPath();let s=1;for(let y=-r;y<r;y+=o.gap*(.6+R()*.8)){g.lineTo(s*(r-R()*8),y+J(4));s=-s}g.lineWidth=o.w;g.stroke();g.restore()},o.g??1)}
function line(c,P,col,w=12,o={}){const[x0,y0,x1,y1]=bb(P),m=w+16;lay(c,x0-m,y0-m,x1-x0+2*m,y1-y0+2*m,g=>{g.strokeStyle=col;g.lineCap=g.lineJoin='round';for(let k=0;k<4;k++){const ox=J(w*.22),oy=J(w*.22);g.globalAlpha=k?.55:.9;g.lineWidth=w*(k?.5:.72);const Q=P.map(p=>[p[0]+ox+J(w*.12),p[1]+oy+J(w*.12)]);o.hard?(g.beginPath(),Q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p)),o.close&&g.closePath()):curve(g,Q,o.close);g.stroke()}},o.g??.85)}
const shape=(c,P,col,o={})=>{c.save();c.fillStyle=o.bg||'#fbf3df';o.soft===0?poly(c,P):curve(c,P,1);c.fill();c.restore();fill(c,P,col,o);if(o.ol!==0)line(c,P,o.ol||INK,o.lw||10,{close:1,hard:o.soft===0})};
// the cat
function cat(c,x,y,s=1,o={}){const q=(P)=>P.map(([a,b])=>[x+a*s*(o.f||1),y+b*s]);const C=o.col||ORG;
 line(c,q([[70,-30],[130,-40],[150,-100],[120,-150],[140,-180]]),C,26*s);shape(c,q([[-70,0],[-80,-90],[-40,-150],[30,-150],[78,-90],[80,0],[0,8]]),C,{lw:9*s+2});
 for(const a of[-45,45])line(c,q([[a,-20],[a,20]]),INK,10*s);
 shape(c,q([[-90,-200],[-95,-300],[-45,-262],[30,-262],[85,-300],[82,-200],[50,-140],[-50,-140]]),C,{lw:9*s+2,a:.4});
 const e=o.eye||'dot';for(const a of[-38,34])e=='x'?(line(c,q([[a-12,-222],[a+12,-198]]),INK,8*s,{hard:1}),line(c,q([[a+12,-222],[a-12,-198]]),INK,8*s,{hard:1})):e=='shut'?line(c,q([[a-16,-212],[a,-202],[a+16,-212]]),INK,8*s):fill(c,ell(x+a*s*(o.f||1),y-212*s,10*s,13*s),INK,{base:1});
 fill(c,q([[-10,-190],[8,-190],[0,-178]]),PNK,{base:.8});line(c,q([[-20,-170],[-8,-162],[0,-174],[10,-162],[22,-170]]),INK,7*s);for(const k of[-1,1])for(const d of[-6,10])line(c,q([[k*55,-184+d*.5],[k*118,-188+d*1.6]]),INK,5*s,{hard:1})}
function crayon(c,x,y,a,col,s=1){const r=P=>P.map(([u,v])=>[x+(u*Math.cos(a)-v*Math.sin(a))*s,y+(u*Math.sin(a)+v*Math.cos(a))*s]);// tip at x,y; body runs along +u
 shape(c,r([[0,-7],[60,-30],[60,30],[0,7]]),col,{soft:0,lw:8,base:.6});shape(c,r([[60,-44],[330,-44],[330,44],[60,44]]),col,{soft:0,lw:9,base:.5,a:a+.3});for(const u of[92,298])line(c,r([[u,-42],[u,42]]),INK,7,{hard:1});line(c,r([[130,0],[165,-14],[200,12],[235,-12],[262,4]]),INK,7)}
function flower(c,x,y,col,s=1){line(c,[[x,y],[x+6,y-50*s],[x,y-100*s]],GRN,10);for(let i=0;i<5;i++){const t=i/5*TAU;fill(c,ell(x+Math.cos(t)*24*s,y-104*s+Math.sin(t)*24*s,17*s),col)}fill(c,ell(x,y-104*s,13*s),YEL,{base:1})}
function cloud(c,x,y,s=1){line(c,[[x-110*s,y],[x-130*s,y-50*s],[x-70*s,y-70*s],[x-40*s,y-120*s],[x+30*s,y-110*s],[x+50*s,y-65*s],[x+115*s,y-50*s],[x+100*s,y],[x,y+6]],SKY,13,{close:1});}
const tree=(c,x,y,s=1,col=GRN)=>{line(c,[[x,y],[x+3,y-130*s],[x,y-240*s]],BRN,26*s);shape(c,ell(x,y-310*s,105*s,118*s),col,{ol:'#1e6e34',lw:9})};
const house=(c,x,y,w,r,d,s=1)=>{shape(c,rect(x,y,300*s,170*s),w,{soft:0,base:.5});shape(c,[[x-40*s,y+4],[x+150*s,y-120*s],[x+340*s,y+4]],r,{soft:0,base:.5,a:.3});shape(c,rect(x+120*s,y+66*s,62*s,104*s),d,{soft:0,base:.7,lw:8});for(const a of[28,216])shape(c,rect(x+a*s,y+46*s,56*s,52*s),'#fff6c9',{soft:0,lw:7})};
const sun=(c,x,y,r=80)=>{shape(c,ell(x,y,r),YEL,{ol:ORG});for(let k=0;k<11;k++){const t=k/11*TAU;line(c,[[x+Math.cos(t)*(r+22),y+Math.sin(t)*(r+22)],[x+Math.cos(t)*(r+62),y+Math.sin(t)*(r+62)]],ORG,13,{hard:1})}};
const rainbow=(c,x,y,r)=>[RED,ORG,YEL,GRN,BLU,PUR].forEach((k,i)=>{const P=[];for(let t=0;t<=20;t++){const a=Math.PI*(1+t/20);P.push([x+Math.cos(a)*(r-i*27),y+Math.sin(a)*(r-i*27)])}line(c,P,k,25,{hard:1})});
// paper first. n = which version: a new number gives the same drawing with new wobbles
function start(canvas,n=7){seed(n);GR=grain();const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.fillStyle='#fbf3df';c.fillRect(0,0,w,h);c.save();c.globalAlpha=.045;c.fillStyle=c.createPattern(GR,'repeat');c.fillRect(0,0,w,h);c.restore();return c}
