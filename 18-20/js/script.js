document.addEventListener("DOMContentLoaded", () => {

  // 1. Mouse
  const mouseBtn = document.getElementById("mouseBtn");
  if(mouseBtn){
    mouseBtn.addEventListener("click", () => { mouseBtn.textContent = "Клик!"; });
  }

  // 2. Keyboard
  const keyInput = document.getElementById("keyInput");
  if(keyInput){
    keyInput.addEventListener("keydown", (e) => { console.log("Клавиша:", e.key); });
  }

  // 3. Drag & Drop
  const dragItem = document.getElementById("dragItem");
  const dropZone = document.getElementById("dropZone");
  if(dragItem && dropZone){
    dragItem.addEventListener("dragstart", (e) => { e.dataTransfer.setData("text", "drag"); });
    dropZone.addEventListener("dragover", (e) => e.preventDefault());
    dropZone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropZone.textContent = "Готово!";
    });
  }

  // 4. Pointer
  const pointerBox = document.getElementById("pointerBox");
  if(pointerBox){
    pointerBox.addEventListener("pointerdown", () => { pointerBox.textContent = "Pointer down"; });
  }

  // 5. Scroll
  let scrolled = false;
  window.addEventListener("scroll", () => {
    if(!scrolled){
      const scrollText = document.getElementById("scrollText");
      if(scrollText) scrollText.textContent = "Scroll событие";
      scrolled = true;
    }
  });

  // 7. Timer
  const timerText = document.getElementById("timerText");
  if(timerText){
    let seconds = 20;
    timerText.textContent = `Таймер: ${seconds}`;
    const timer = setInterval(() => {
      seconds--;
      timerText.textContent = `Таймер: ${seconds}`;
      if(seconds === 0){
        clearInterval(timer);
        timerText.textContent = "Таймер завершён";
      }
    }, 1000);
  }

});
