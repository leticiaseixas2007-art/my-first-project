import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  BULLET_WIDTH,
  BULLET_HEIGHT,
  BULLET_SPEED,
} from './utils.js';

export function createPlayerBullet(player) {
  return {
    x: player.x + player.width / 2 - BULLET_WIDTH / 2,
    y: player.y,
    width: BULLET_WIDTH,
    height: BULLET_HEIGHT,
    speed: -BULLET_SPEED,
    fromPlayer: true,
  };
}

export function createEnemyBullet(invader) {
  return {
    x: invader.x + invader.width / 2 - BULLET_WIDTH / 2,
    y: invader.y + invader.height,
    width: BULLET_WIDTH,
    height: BULLET_HEIGHT,
    speed: BULLET_SPEED,
    fromPlayer: false,
  };
}

export function updateBullets(bullets) {
  for (const bullet of bullets) {
    bullet.y += bullet.speed;
  }

  return bullets.filter(
    (b) => b.y + b.height > 0 && b.y < CANVAS_HEIGHT
  );
}

export function drawBullets(ctx, bullets) {
  for (const bullet of bullets) {
    ctx.fillStyle = bullet.fromPlayer ? '#ffaaaa' : '#ff2222';
    ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
  }
}
