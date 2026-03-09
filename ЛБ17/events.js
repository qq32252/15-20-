// 1. СОБЫТИЯ МЫШИ
const mouseBtn = document.getElementById("mouseBtn");
mouseBtn.addEventListener("click", () => {
    alert("Клик мышью!");
});

// 2. СОБЫТИЯ КЛАВИАТУРЫ
const keyboardInput = document.getElementById("keyboardInput");
keyboardInput.addEventListener("keydown", (event) => {
    document.getElementById("keyResult").textContent =
        "Нажата клавиша: " + event.key;
});

// 3. DRAG & DROP
const dragItem = document.getElementById("dragItem");
const dropZone = document.getElementById("dropZone");

dragItem.addEventListener("dragstart", () => {
    dragItem.style.opacity = "0.5";
});

dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
});

dropZone.addEventListener("drop", () => {
    dropZone.textContent = "Элемент сброшен!";
});

// 4. СОБЫТИЯ УКАЗАТЕЛЯ
const pointerBox = document.getElementById("pointerBox");
pointerBox.addEventListener("pointerdown", () => {
    pointerBox.textContent = "Pointer Down";
});

// 5. СОБЫТИЯ ПРОКРУТКИ
window.addEventListener("scroll", () => {
    document.getElementById("scrollInfo").textContent =
        "Страница прокручена";
});



// 7. СОБЫТИЯ ТАЙМЕРА
let seconds = 0;
setInterval(() => {
    seconds++;
    document.getElementById("timer").textContent =
        "Таймер: " + seconds;
}, 1000);
