import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  INVADER_ROWS,
  INVADER_COLS,
  INVADER_WIDTH,
  INVADER_HEIGHT,
  INVADER_PADDING,
  INVADER_OFFSET_TOP,
  INVADER_OFFSET_LEFT,
  INVADER_BASE_SPEED,
  INVADER_DESCENT,
  INVADER_COLORS,
  ENEMY_SHOOT_INTERVAL,
} from './utils.js';
import { createEnemyBullet } from './bullets.js';

export function createInvaders() {
  const invaders = [];

  for (let row = 0; row < INVADER_ROWS; row++) {
    for (let col = 0; col < INVADER_COLS; col++) {
      invaders.push({
        x: INVADER_OFFSET_LEFT + col * (INVADER_WIDTH + INVADER_PADDING),
        y: INVADER_OFFSET_TOP + row * (INVADER_HEIGHT + INVADER_PADDING),
        width: INVADER_WIDTH,
        height: INVADER_HEIGHT,
        row,
        alive: true,
      });
    }
  }

  return invaders;
}

export function createInvaderState(speedMultiplier = 1) {
  return {
    invaders: createInvaders(),
    direction: 1,
    speed: INVADER_BASE_SPEED * speedMultiplier,
    lastEnemyShot: 0,
  };
}

export function getAliveInvaders(invaders) {
  return invaders.filter((inv) => inv.alive);
}

export function updateInvaders(state, bullets, now) {
  const alive = getAliveInvaders(state.invaders);
  if (alive.length === 0) return { reachedPlayer: false, allDestroyed: true };

  let minX = Infinity;
  let maxX = -Infinity;

  for (const inv of alive) {
    minX = Math.min(minX, inv.x);
    maxX = Math.max(maxX, inv.x + inv.width);
  }

  let hitEdge = false;
  if (maxX >= CANVAS_WIDTH - 10 && state.direction > 0) {
    hitEdge = true;
    state.direction = -1;
  } else if (minX <= 10 && state.direction < 0) {
    hitEdge = true;
    state.direction = 1;
  }

  const dx = hitEdge ? 0 : state.direction * state.speed;
  const dy = hitEdge ? INVADER_DESCENT : 0;

  for (const inv of alive) {
    inv.x += dx;
    inv.y += dy;
  }

  if (now - state.lastEnemyShot >= ENEMY_SHOOT_INTERVAL) {
    const shooter = alive[Math.floor(Math.random() * alive.length)];
    bullets.push(createEnemyBullet(shooter));
    state.lastEnemyShot = now;
  }

  const reachedPlayer = alive.some(
    (inv) => inv.y + inv.height >= CANVAS_HEIGHT - 80
  );

  return { reachedPlayer, allDestroyed: false };
}

export function drawInvaders(ctx, invaders) {
  for (const inv of invaders) {
    if (!inv.alive) continue;

    const color = INVADER_COLORS[inv.row] || '#ff3333';
    ctx.fillStyle = color;
    ctx.fillRect(inv.x, inv.y, inv.width, inv.height);

    ctx.fillStyle = '#330000';
    ctx.fillRect(inv.x + 6, inv.y + 6, 8, 8);
    ctx.fillRect(inv.x + inv.width - 14, inv.y + 6, 8, 8);

    ctx.fillStyle = color;
    ctx.fillRect(inv.x + 4, inv.y + inv.height - 6, inv.width - 8, 4);
  }
}
