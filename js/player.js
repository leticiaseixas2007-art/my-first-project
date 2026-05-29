import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_HEIGHT,
  PLAYER_SPEED,
  PLAYER_Y_OFFSET,
  PLAYER_SHOOT_COOLDOWN,
  clamp,
} from './utils.js';
import { createPlayerBullet } from './bullets.js';

export function createPlayer() {
  return {
    x: CANVAS_WIDTH / 2 - PLAYER_WIDTH / 2,
    y: CANVAS_HEIGHT - PLAYER_Y_OFFSET - PLAYER_HEIGHT,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    lastShot: 0,
  };
}

export function updatePlayer(player, keys, bullets, now) {
  if (keys.ArrowLeft || keys.KeyA) {
    player.x -= PLAYER_SPEED;
  }
  if (keys.ArrowRight || keys.KeyD) {
    player.x += PLAYER_SPEED;
  }

  player.x = clamp(player.x, 0, CANVAS_WIDTH - player.width);

  if (keys.Space && now - player.lastShot >= PLAYER_SHOOT_COOLDOWN) {
    bullets.push(createPlayerBullet(player));
    player.lastShot = now;
  }
}

export function drawPlayer(ctx, player) {
  const { x, y, width, height } = player;

  ctx.fillStyle = '#ff3333';
  ctx.beginPath();
  ctx.moveTo(x + width / 2, y);
  ctx.lineTo(x + width, y + height);
  ctx.lineTo(x, y + height);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#cc2222';
  ctx.fillRect(x + width / 2 - 4, y + height - 6, 8, 6);
}

export function resetPlayer(player) {
  player.x = CANVAS_WIDTH / 2 - PLAYER_WIDTH / 2;
  player.y = CANVAS_HEIGHT - PLAYER_Y_OFFSET - PLAYER_HEIGHT;
  player.lastShot = 0;
}
