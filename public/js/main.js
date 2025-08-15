import { isValidName, BestStore } from './utils.js';
import { levels, makeBall, resetBall, drawLevel, updateLevel, BALL_RADIUS } from './game.js';
import { loadBest, saveBest } from './storage.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const nameInput = document.getElementById('playerName');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const levelSelect = document.getElementById('levelSelect');
const strokesEl = document.getElementById('strokes');
const helpBtn = document.getElementById('helpBtn');
const helpBox = document.getElementById('helpBox');
const bestInfo = document.getElementById('bestInfo');

window.addEventListener('resize', _.throttle(() => {
  console.log('resize', window.innerWidth);
}, 500));

const bestStore = new BestStore();
const finishedLevels = new Set();

let levelIndex = 0;
let level = levels[levelIndex];
let ball = makeBall(level.start.x, level.start.y);
let strokes = 0;
let dragging = false;
let dragStart = { x: 0, y: 0 };
let playerName = '';

$('#helpBtn').on('click', () => { $('#helpBox').toggleClass('hidden'); });

function updateStrokes(){ strokesEl.textContent = String(strokes); }

function loadLevel(i){
  levelIndex = i;
  level = JSON.parse(JSON.stringify(levels[i]));
  ball = makeBall(level.start.x, level.start.y);
  strokes = 0; updateStrokes();
}

function screenToCanvas(e){
  const r = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - r.left) * (canvas.width / r.width),
    y: (e.clientY - r.top) * (canvas.height / r.height),
  };
}

canvas.addEventListener('mousedown', (e) => {
  const {x:mx,y:my} = screenToCanvas(e);
  const d = Math.hypot(mx - ball.x, my - ball.y);
  if (d <= BALL_RADIUS + 2 && ball.vx === 0 && ball.vy === 0){
    dragging = true; dragStart.x = mx; dragStart.y = my;
  }
});
canvas.addEventListener('mousemove', (e) => {
  if (!dragging) return;
  const p = screenToCanvas(e); dragStart.x = p.x; dragStart.y = p.y;
});
window.addEventListener('mouseup', () => {
  if (!dragging) return;
  dragging = false;
  let dx = ball.x - dragStart.x, dy = ball.y - dragStart.y;
  const len = Math.hypot(dx,dy)||1;
  const power = Math.min(7, len/15);
  dx = (dx/len)*power; dy=(dy/len)*power;
  ball.vx = dx; ball.vy = dy;
  strokes++; updateStrokes();
});

resetBtn.addEventListener('click', () => { resetBall(ball); strokes=0; updateStrokes(); });
levelSelect.addEventListener('change', (e) => { loadLevel(Number(e.target.value)); });

startBtn.addEventListener('click', async () => {
  const n = nameInput.value.trim();
  if (!isValidName(n)) { alert('Ім’я: 2–16 символів, лише літери/цифри/_'); return; }
  playerName = n;
  const bestAll = await loadBest();
  bestInfo.textContent = bestAll[playerName] != null ? `${playerName}: ${bestAll[playerName]} ⛳` : '—';
});

function loop(){
  if (updateLevel(level, ball, canvas)){
    finishedLevels.add(levelIndex);
    const newBest = bestStore.update(playerName || 'Anonymous', strokes);
    bestInfo.textContent = `${playerName || 'Anonymous'}: ${newBest}`;
    saveBest(Object.fromEntries(bestStore.entries()));
    alert('Влучив у лунку! Обери інший рівень або перезапусти.');
    resetBall(ball); strokes = 0; updateStrokes();
  }
  drawLevel(ctx, canvas, level, ball, dragging, dragStart);
  requestAnimationFrame(loop);
}
loop();
