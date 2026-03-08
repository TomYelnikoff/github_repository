# Snake – Simple frontend plan (MVP)

## Goal
A minimal browser-based Snake game: one page, no build step, no backend. Anyone can open `index.html` in a browser (or serve the folder) and play.

## How to run
- **Option A:** Double-click `index.html` or open it from the file manager (file://).
- **Option B:** From the project folder run a static server, e.g.  
  `python3 -m http.server 8000` or `npx serve .`  
  Then open `http://localhost:8000`.

## Tech stack
- **HTML** – Page structure, canvas, score text, message area.
- **CSS** – Layout, centering, colors, canvas and text styling.
- **JavaScript** – Game logic only; no frameworks or bundlers.

## Files
| File        | Role |
|------------|------|
| `index.html` | Markup: canvas, score, message, hint; links CSS and JS. |
| `style.css`  | Styles for body, game container, canvas, score, messages. |
| `game.js`    | Game state, input, game loop, draw, collision, score, game over. |

## Features (MVP)
1. **Score** – Shown on the page; increases by 1 each time the snake eats food.
2. **Controls** – Arrow keys or WASD to move; first key press starts the game.
3. **Snake** – Moves on a grid; body grows when it eats food.
4. **Food** – One pellet at a time, random cell, not under the snake.
5. **Game over** – When the snake hits a wall or its own body; message shown, then “Refresh to play again”.

## Game logic (high level)
- **Grid:** 20×20 cells; canvas 400×400 so each cell is 20×20 px.
- **Snake:** Array of `{x, y}`; head at index 0; move by adding new head and removing tail (or keeping tail when eating).
- **Food:** New random `{x, y}` after each eat; must not overlap the snake.
- **Loop:** `setInterval` (~120 ms): move head, check wall and self collision, check food, update score, redraw.
- **Input:** Keydown sets direction (up/down/left/right); prevent reversing into self in one step.

## Out of scope for MVP
- Restart button (use refresh).
- Levels, speed changes, or high scores.
- Sound or animations.
- Mobile touch controls (keyboard only).
- Build tools or frameworks.

## Summary
Three static files; open `index.html` or serve the folder; play with keyboard; score and game over as above. No install or build required.
