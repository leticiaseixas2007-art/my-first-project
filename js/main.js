import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  SCORE_PER_INVADER,
  STARTING_LIVES,
} from './utils.js';
import { createPlayer, updatePlayer, drawPlayer, resetPlayer } from './player.js';
import {
  createInvaderState,
  updateInvaders,
  drawInvaders,
  getAliveInvaders,
} from './invaders.js';
import { updateBullets, drawBullets } from './bullets.js';
import { rectsOverlap } from './utils.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.focus();
canvas.addEventListener('click', () => canvas.focus());

const keys = {};
let spacePressed = false;

const state = {
  gameState: 'start',
  score: 0,
  lives: STARTING_LIVES,
  wave: 1,
  player: createPlayer(),
  invaderState: createInvaderState(),
  bullets: [],
};

function drawStars() {
  ctx.fillStyle = '#1a0000';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.fillStyle = '#440000';
  for (let i = 0; i < 50; i++) {
    const x = (i * 137) % CANVAS_WIDTH;
    const y = (i * 89) % CANVAS_HEIGHT;
    ctx.fillRect(x, y, 2, 2);
  }
}

function drawHUD() {
  ctx.fillStyle = '#ff3333';
  ctx.font = '14px "Press Start 2P", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`SCORE ${state.score}`, 16, 28);

  ctx.textAlign = 'right';
  ctx.fillText(`LIVES ${state.lives}`, CANVAS_WIDTH - 16, 28);

  ctx.textAlign = 'center';
  ctx.fillText(`WAVE ${state.wave}`, CANVAS_WIDTH / 2, 28);
}

function drawCenterText(lines, color = '#ff3333') {
  ctx.fillStyle = color;
  ctx.font = '20px "Press Start 2P", monospace';
  ctx.textAlign = 'center';

  const startY = CANVAS_HEIGHT / 2 - (lines.length - 1) * 20;
  lines.forEach((line, i) => {
    ctx.fillText(line, CANVAS_WIDTH / 2, startY + i * 48);
  });
}

function handleCollisions() {
  for (const bullet of state.bullets) {
    if (bullet.fromPlayer) {
      for (const inv of state.invaderState.invaders) {
        if (inv.alive && rectsOverlap(bullet, inv)) {
          inv.alive = false;
          bullet.y = -100;
          state.score += SCORE_PER_INVADER;
          break;
        }
      }
    } else if (rectsOverlap(bullet, state.player)) {
      state.lives -= 1;
      resetPlayer(state.player);
      state.bullets = [];

      if (state.lives <= 0) {
        state.gameState = 'gameover';
      }
      break;
    }
  }
}

function startGame() {
  state.gameState = 'playing';
  state.score = 0;
  state.lives = STARTING_LIVES;
  state.wave = 1;
  state.bullets = [];
  resetPlayer(state.player);
  state.invaderState = createInvaderState(1);
}

function nextWave() {
  state.wave += 1;
  state.bullets = [];
  resetPlayer(state.player);
  state.invaderState = createInvaderState(1 + state.wave * 0.15);
}

function updatePlaying(now) {
  updatePlayer(state.player, keys, state.bullets, now);

  const invaderResult = updateInvaders(
    state.invaderState,
    state.bullets,
    now
  );

  if (invaderResult.reachedPlayer) {
    state.gameState = 'gameover';
    return;
  }

  state.bullets = updateBullets(state.bullets);
  handleCollisions();
  state.bullets = updateBullets(state.bullets);

  if (invaderResult.allDestroyed || getAliveInvaders(state.invaderState.invaders).length === 0) {
    nextWave();
  }
}

function renderStart() {
  drawStars();
  drawCenterText(['SPACE INVADERS', 'PRESS SPACE TO START']);
  ctx.fillStyle = '#cc4444';
  ctx.font = '12px "Press Start 2P", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('← → or A D to move', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 80);
  ctx.fillText('SPACE to shoot', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 112);
}

function renderPlaying() {
  drawStars();
  drawInvaders(ctx, state.invaderState.invaders);
  drawPlayer(ctx, state.player);
  drawBullets(ctx, state.bullets);
  drawHUD();
}

function renderGameOver() {
  drawStars();
  drawCenterText(['GAME OVER', `SCORE ${state.score}`], '#ff3333');
  ctx.fillStyle = '#ff6666';
  ctx.font = '14px "Press Start 2P", monospace';
  ctx.fillText('PRESS SPACE TO RESTART', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 64);
}

function gameLoop(timestamp) {
  const now = timestamp;

  if (state.gameState === 'start') {
    renderStart();
  } else if (state.gameState === 'playing') {
    updatePlaying(now);
    renderPlaying();
  } else if (state.gameState === 'gameover') {
    renderGameOver();
  }

  requestAnimationFrame(gameLoop);
}

const GAME_KEYS = new Set([
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'KeyA',
  'KeyD',
  'Space',
]);

document.addEventListener('keydown', (e) => {
  keys[e.code] = true;

  if (GAME_KEYS.has(e.code)) {
    e.preventDefault();
  }

  if (e.code === 'Space') {

    if (!spacePressed) {
      spacePressed = true;

      if (state.gameState === 'start' || state.gameState === 'gameover') {
        startGame();
      }
    }
  }
});

document.addEventListener('keyup', (e) => {
  keys[e.code] = false;

  if (e.code === 'Space') {
    spacePressed = false;
  }
});

requestAnimationFrame(gameLoop);
