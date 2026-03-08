(function () {
  // Get references to DOM elements
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const messageEl = document.getElementById('message');

  // Define grid dimensions and tile size
  const GRID = 20;
  const TILE = canvas.width / GRID;

  // Game state variables
  let snake = [{ x: 10, y: 10 }];   // Snake starts at the center
  let food = { x: 15, y: 15 };      // Initial food position
  let dx = 0;                       // Snake movement direction (x)
  let dy = 0;                       // Snake movement direction (y)
  let score = 0;                    // Player's score
  let running = false;              // Is the game running?
  let loopId = null;                // Game loop interval ID

  // Generate random grid cell for snake or food
  function randomCell() {
    return {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID)
    };
  }

  // Place food on a random cell not occupied by the snake
  function placeFood() {
    do {
      food = randomCell();
    } while ( snake.some(s => s.x === food.x && s.y === food.y) );
  }

  // Draw the game scene: background, food, snake, and head
  function draw() {
    // Draw background
    ctx.fillStyle = '#16213e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw food
    ctx.fillStyle = '#e94560';
    ctx.fillRect(food.x * TILE + 1, food.y * TILE + 1, TILE - 2, TILE - 2);

    // Draw snake body
    ctx.fillStyle = '#0f3460';
    snake.forEach((seg, i) => {
      ctx.fillRect(seg.x * TILE + 1, seg.y * TILE + 1, TILE - 2, TILE - 2);
    });
    // Draw snake head
    ctx.fillStyle = '#533483';
    const head = snake[0];
    ctx.fillRect(head.x * TILE + 1, head.y * TILE + 1, TILE - 2, TILE - 2);
  }

  // Main game loop: handle movement, collisions, eating, and drawing
  function tick() {
    if (!running) return;

    const head = snake[0];
    const nx = head.x + dx;
    const ny = head.y + dy;

    // If no direction is set, just draw the board (idle)
    if (dx === 0 && dy === 0) {
      draw();
      return;
    }

    // Check for collision with walls
    if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) {
      end();
      return;
    }
    // Check for collision with self
    if (snake.some(s => s.x === nx && s.y === ny)) {
      end();
      return;
    }

    // Move the snake to next position (add new head)
    snake.unshift({ x: nx, y: ny });
    // Check if snake ate the food
    if (nx === food.x && ny === food.y) {
      score++;
      scoreEl.textContent = score;
      placeFood();
    } else {
      // Remove the tail if not eating food
      snake.pop();
    }

    draw();
  }

  // End the game: stop loop and show message
  function end() {
    running = false;
    if (loopId) clearInterval(loopId);
    messageEl.textContent = 'Game over! Refresh to play again.';
  }

  // Start the game loop, display initial messages
  function start() {
    if (running) return;
    running = true;
    messageEl.textContent = '';
    loopId = setInterval(tick, 120); // Set game speed (120 ms)
  }

  // Keydown event: control snake direction and start game
  document.addEventListener('keydown', function (e) {
    const key = e.key;
    // Prevent scrolling with arrow/WASD keys
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(key)) {
      e.preventDefault();
    }
    // If game is over, don't allow direction change
    if (!running && (dx !== 0 || dy !== 0)) return;
    switch (key) {
      case 'ArrowUp':
      case 'w':
        if (dy !== 1) { dx = 0; dy = -1; start(); } // Can't reverse direction
        break;
      case 'ArrowDown':
      case 's':
        if (dy !== -1) { dx = 0; dy = 1; start(); }
        break;
      case 'ArrowLeft':
      case 'a':
        if (dx !== 1) { dx = -1; dy = 0; start(); }
        break;
      case 'ArrowRight':
      case 'd':
        if (dx !== -1) { dx = 1; dy = 0; start(); }
        break;
    }
  });

  // Initialize game: place food, draw initial board, prompt player to start
  placeFood();
  draw();
  messageEl.textContent = 'Press an arrow key or WASD to start';
})();
