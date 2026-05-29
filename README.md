# Space Invaders

A classic Space Invaders clone built with vanilla HTML, CSS, and JavaScript using the Canvas API. No build tools or dependencies required.

## How to Run

ES modules require a local server. From the project folder:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

Alternatively, use any static file server (e.g. VS Code Live Server, `npx serve`).

## Controls

| Key | Action |
|-----|--------|
| ← / A | Move left |
| → / D | Move right |
| Space | Shoot (during game) / Start or restart |

## Gameplay

- Destroy all invaders to advance to the next wave
- Each wave increases invader speed
- You have 3 lives — lose one when hit by an enemy bullet
- Score 10 points per invader destroyed
- Game over if you run out of lives or invaders reach your ship

## Project Structure

```
├── index.html      # Page shell and canvas
├── style.css       # Retro styling
└── js/
    ├── main.js     # Game loop, state, collisions
    ├── player.js   # Player ship
    ├── invaders.js # Invader grid and movement
    ├── bullets.js  # Projectiles
    └── utils.js    # Constants and helpers
```
