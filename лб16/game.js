const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// ===== БАЗОВЫЙ КЛАСС =====
class Vehicle {
    constructor(x, y, width, height) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    draw() {}
}

// ===== КЛАСС ИГРОКА =====
class Car extends Vehicle {
    #speed = 6;

    constructor(x, y) {
        super(x, y, 40, 70);
    }

    moveLeft() {
        this.x -= this.#speed;
    }

    moveRight() {
        this.x += this.#speed;
    }

    draw() {
        ctx.fillStyle = "red";
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

// ===== КЛАСС ВРАЖЕСКОЙ МАШИНЫ =====
class EnemyCar extends Vehicle {
    constructor(x, y, speed) {
        super(x, y, 40, 70);
        this.speed = speed;
    }

    move() {
        this.y += this.speed;
    }

    draw() {
        ctx.fillStyle = "blue";
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

// ===== СОЗДАНИЕ ИГРОКА =====
let player = new Car(180, 400);

// ===== МАССИВ ВРАГОВ =====
let enemies = [];

// ===== СОЗДАНИЕ ВРАГОВ =====
function createEnemy() {
    let lanes = [110, 180, 250];
    let x = lanes[Math.floor(Math.random() * lanes.length)];
    let speed = 3 + Math.random() * 2;
    enemies.push(new EnemyCar(x, -80, speed));
}

// ===== СТОЛКНОВЕНИЕ =====
function isCollision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

// ===== УПРАВЛЕНИЕ =====
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") player.moveLeft();
    if (e.key === "ArrowRight") player.moveRight();
});

let gameOver = false;
let frame = 0;

// ===== ИГРОВОЙ ЦИКЛ =====
function gameLoop() {
    if (gameOver) {
        ctx.fillStyle = "white";
        ctx.font = "30px Arial";
        ctx.fillText("GAME OVER", 110, 250);
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // дорога
    ctx.fillStyle = "#777";
    ctx.fillRect(100, 0, 200, 500);

    // границы дороги
    if (player.x < 100) player.x = 100;
    if (player.x + player.width > 300) player.x = 300 - player.width;

    player.draw();

    // враги
    enemies.forEach(enemy => {
        enemy.move();
        enemy.draw();

        if (isCollision(player, enemy)) {
            gameOver = true;
        }
    });

    // удаление машин за экраном
    enemies = enemies.filter(enemy => enemy.y < canvas.height);

    // генерация новых машин
    frame++;
    if (frame % 100 === 0) {
        createEnemy();
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();
