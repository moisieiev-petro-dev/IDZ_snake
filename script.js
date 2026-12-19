const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

const size = 20;
const count = canvas.width / size;

const mid = Math.floor(count / 2);

let snake = [
  { x: mid, y: mid },
  { x: mid, y: mid +1 },
  { x: mid, y: mid +2 }
];

let food = { x: 0, y: 0 };
let score = 0;

// Створення їжі
function spawnFood() {
  while (true) {
    const x = Math.floor(Math.random() * count);
    const y = Math.floor(Math.random() * count);

    let onSnake = false;
    for (let i = 0; i < snake.length; i++) {
      if (snake[i].x === x && snake[i].y === y) {
        onSnake = true;
      }
    }

    if (!onSnake) {
      food = { x: x, y: y };
      return;
    }
  }
}

// Перевірка на вільну клітинку
function isFree(x, y) {
  if (x < 0 || x >= count || y < 0 || y >= count) {
    return false;
  }
  for (let i = 0; i < snake.length - 1; i++) {
    if (snake[i].x === x && snake[i].y === y) {
      return false;
    }
  }
  return true;
}

function update() {
  const head = snake[0];
  let nextX = head.x;
  let nextY = head.y;

  //Виьір напрямку руху
  if (food.x > head.x && isFree(head.x + 1, head.y)) {
    nextX++;
  } else if (food.x < head.x && isFree(head.x - 1, head.y)) {
    nextX--;
  } else if (food.y > head.y && isFree(head.x, head.y + 1)) {
    nextY++;
  } else if (food.y < head.y && isFree(head.x, head.y - 1)) {
    nextY--;
  } else {
    const dirs = [
      { x: 0, y: -1 },
      { x: 0, y: 1 },
      { x: -1, y: 0 },
      { x: 1, y: 0 }
    ];

    for (let i = 0; i < dirs.length; i++) {
      if (isFree(head.x + dirs[i].x, head.y + dirs[i].y)) {
        nextX = head.x + dirs[i].x;
        nextY = head.y + dirs[i].y;
        break;
      }
    }
  }

  if (nextX === head.x && nextY === head.y) {
    clearInterval(timer);
    alert("Гру завершено! Рахунок: " + score);
    document.location.reload();
    return;
  }

  snake.unshift({ x: nextX, y: nextY });

  //Подовження
  if (nextX === food.x && nextY === food.y) {
    score++;
    scoreEl.textContent = "Рахунок: " + score;
    spawnFood();
  } else {
    snake.pop();
  }

  //Малювання
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ff0000";
  ctx.fillRect(food.x * size + 4, food.y * size + 4, size - 8, size - 8);

    for (let i = 0; i < snake.length; i++) {
    if (i === 0) {
      ctx.fillStyle = "#ebeb10";
    } else {
      ctx.fillStyle = "#ffffff";
    }
    ctx.fillRect(snake[i].x * size + 1, snake[i].y * size + 1, size - 2, size - 2);
  }

}

spawnFood();
const timer = setInterval(update, 40);
