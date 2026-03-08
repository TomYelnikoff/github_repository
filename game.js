(function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const messageEl = document.getElementById('message');

  const GRID = 20;
  const TILE = canvas.width / GRID;

  let snake = [{ x: 10, y: 10 }];
  let food = { x: 15, y: 15 };
  let dx = 0;
  let dy = 0;
  let score = 0;
  let running = false;
  let loopId = null;

  function randomCell() {
    return {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID)
    };
  }

  function placeFood() {
    do {
      food = randomCell();
    } while ( snake.some(s => s.x === food.x && s.y === food.y) );
  }

  function draw() {
    ctx.fillStyle = '#16213e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#e94560';
    ctx.fillRect(food.x * TILE + 1, food.y * TILE + 1, TILE - 2, TILE - 2);

    ctx.fillStyle = '#0f3460';
    snake.forEach((seg, i) => {
      ctx.fillRect(seg.x * TILE + 1, seg.y * TILE + 1, TILE - 2, TILE - 2);
    });
    ctx.fillStyle = '#533483';
    const head = snake[0];
    ctx.fillRect(head.x * TILE + 1, head.y * TILE + 1, TILE - 2, TILE - 2);
  }

  function tick() {
    if (!running) return;

    const head = snake[0];
    const nx = head.x + dx;
    const ny = head.y + dy;

    if (dx === 0 && dy === 0) {
      draw();
      return;
    }

    if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) {
      end();
      return;
    }
    if (snake.some(s => s.x === nx && s.y === ny)) {
      end();
      return;
    }

    snake.unshift({ x: nx, y: ny });
    if (nx === food.x && ny === food.y) {
      score++;
      scoreEl.textContent = score;
      placeFood();
    } else {
      snake.pop();
    }

    draw();
  }

  function end() {
    running = false;
    if (loopId) clearInterval(loopId);
    messageEl.textContent = 'Game over! Refresh to play again.';
  }

  function start() {
    if (running) return;
    running = true;
    messageEl.textContent = '';
    loopId = setInterval(tick, 120);
  }

  document.addEventListener('keydown', function (e) {
    const key = e.key;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'].includes(key)) {
      e.preventDefault();
    }
    if (!running && (dx !== 0 || dy !== 0)) return;
    switch (key) {
      case 'ArrowUp':
      case 'w':
        if (dy !== 1) { dx = 0; dy = -1; start(); }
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

  placeFood();
  draw();
  messageEl.textContent = 'Press an arrow key or WASD to start';
})();
