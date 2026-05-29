export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 600;

export const INVADER_ROWS = 5;
export const INVADER_COLS = 11;
export const INVADER_WIDTH = 32;
export const INVADER_HEIGHT = 24;
export const INVADER_PADDING = 12;
export const INVADER_OFFSET_TOP = 60;
export const INVADER_OFFSET_LEFT = 60;

export const PLAYER_WIDTH = 40;
export const PLAYER_HEIGHT = 24;
export const PLAYER_SPEED = 5;
export const PLAYER_Y_OFFSET = 40;

export const BULLET_WIDTH = 4;
export const BULLET_HEIGHT = 12;
export const BULLET_SPEED = 7;
export const PLAYER_SHOOT_COOLDOWN = 400;

export const INVADER_BASE_SPEED = 1;
export const INVADER_DESCENT = 16;
export const ENEMY_SHOOT_INTERVAL = 1200;

export const SCORE_PER_INVADER = 10;
export const STARTING_LIVES = 3;

export const INVADER_COLORS = ['#ff9999', '#ff6666', '#ff3333', '#cc2222', '#991111'];

export function rectsOverlap(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
