import { clamp } from './utils.js';

export const BALL_RADIUS = 10;
const FRICTION = 0.99;
const STOP_EPS = 0.05;

export function rect(x,y,w,h){ return {x,y,w,h}; }
export function water(x,y,w,h){ return {type:'water',...rect(x,y,w,h)}; }
export function slope(x,y,w,h,ax,ay){ return {type:'slope',...rect(x,y,w,h),ax,ay}; }
export function lift(x,y,w,h,minY,maxY){ return {type:'lift',...rect(x,y,w,h),minY,maxY,vy:1.2}; }
export function hole(x,y,r){ return {x,y,r}; }

export function makeBall(x,y){ return {x,y,vx:0,vy:0,startX:x,startY:y}; }
export function resetBall(b){ b.x=b.startX;b.y=b.startY;b.vx=0;b.vy=0; }

export function updateBall(b, canvas){
  b.x += b.vx; b.y += b.vy;
  b.vx *= FRICTION; b.vy *= FRICTION;
  if (Math.hypot(b.vx,b.vy) < STOP_EPS) { b.vx=0; b.vy=0; }
  if (b.x < BALL_RADIUS){ b.x=BALL_RADIUS; b.vx*=-0.7; }
  if (b.x > canvas.width - BALL_RADIUS){ b.x=canvas.width-BALL_RADIUS; b.vx*=-0.7; }
  if (b.y < BALL_RADIUS){ b.y=BALL_RADIUS; b.vy*=-0.7; }
  if (b.y > canvas.height - BALL_RADIUS){ b.y=canvas.height-BALL_RADIUS; b.vy*=-0.7; }
}

export function circleIntersectsRect(cx,cy,cr,r){
  const nx = Math.max(r.x, Math.min(cx, r.x + r.w));
  const ny = Math.max(r.y, Math.min(cy, r.y + r.h));
  const dx = cx - nx, dy = cy - ny;
  return dx*dx + dy*dy <= cr*cr;
}

export const levels = [
  {
    start:{x:80,y:220},
    hole:hole(720,220,14),
    walls:[rect(200,180,20,140)],
    waters:[water(350,180,100,100)],
    slopes:[],
    lifts:[]
  },
  {
    start:{x:100,y:360},
    hole:hole(730,80,14),
    walls:[rect(240,120,20,280),rect(520,0,20,300)],
    waters:[],
    slopes:[slope(0,0,800,120,0.06,0)],
    lifts:[]
  },
  {
    start:{x:80,y:400},
  hole:hole(700,60,14),
  walls:[
    rect(260, 0,   20, 260),
    rect(260, 360, 20, 90),   
    rect(540, 160, 20, 290)  
  ],
  waters:[water(560,280,180,80)],
  slopes:[slope(0,260,260,190,0,-0.05)],
  lifts:[lift(420,280,60,20,120,360)]
  }
];

export function drawLevel(ctx, canvas, level, ball, dragging, dragStart){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#7ec8e3'; level.waters.forEach(w=>ctx.fillRect(w.x,w.y,w.w,w.h));
  level.slopes.forEach(s=>{ ctx.fillStyle='#d6f0a6'; ctx.fillRect(s.x,s.y,s.w,s.h); });
  level.lifts.forEach(l=>{ ctx.fillStyle='#cdb4db'; ctx.fillRect(l.x,l.y,l.w,l.h); });
  ctx.fillStyle='#5b7c4d'; level.walls.forEach(w=>ctx.fillRect(w.x,w.y,w.w,w.h));
  ctx.beginPath(); ctx.arc(level.hole.x,level.hole.y,level.hole.r,0,Math.PI*2);
  ctx.fillStyle='#333'; ctx.fill();
  ctx.beginPath(); ctx.arc(ball.x,ball.y,BALL_RADIUS,0,Math.PI*2);
  ctx.fillStyle='#fff'; ctx.strokeStyle='#999'; ctx.lineWidth=2; ctx.fill(); ctx.stroke();
  if (dragging){ ctx.beginPath(); ctx.moveTo(ball.x,ball.y); ctx.lineTo(dragStart.x,dragStart.y); ctx.strokeStyle='#d22'; ctx.stroke(); }
}

export function updateLevel(level, ball, canvas){
  level.lifts.forEach(l => { l.y += l.vy; if (l.y<l.minY){l.y=l.minY;l.vy=Math.abs(l.vy);} if(l.y>l.maxY){l.y=l.maxY;l.vy=-Math.abs(l.vy);} });
  level.slopes.forEach(s => {
    if (ball.x>=s.x && ball.x<=s.x+s.w && ball.y>=s.y && ball.y<=s.y+s.h) { ball.vx += s.ax; ball.vy += s.ay; }
  });
  level.lifts.forEach(l => { if (circleIntersectsRect(ball.x,ball.y,BALL_RADIUS,l) && Math.abs(ball.vy)<2) ball.y += l.vy; });
  level.walls.forEach(w => {
    if (circleIntersectsRect(ball.x,ball.y,BALL_RADIUS,w)){
      const cx = clamp(ball.x, w.x, w.x+w.w);
      const cy = clamp(ball.y, w.y, w.y+w.h);
      const dx = ball.x - cx, dy = ball.y - cy;
      if (Math.abs(dx) > Math.abs(dy)){ ball.vx*=-0.8; ball.x += Math.sign(dx)*2; }
      else { ball.vy*=-0.8; ball.y += Math.sign(dy)*2; }
    }
  });
  level.waters.forEach(w => { if (ball.x>=w.x && ball.x<=w.x+w.w && ball.y>=w.y && ball.y<=w.y+w.h) { resetBall(ball); } });
  updateBall(ball, canvas);
  const d = Math.hypot(ball.x-level.hole.x, ball.y-level.hole.y);
  return d < level.hole.r - 2;
}
