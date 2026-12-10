const canvas = document.getElementById("drawing-canvas");
const ctx = canvas.getContext("2d");

const toolBtns = document.querySelectorAll(".tool-btn");
const colorPicker = document.getElementById("color-picker");
const swatches = document.querySelectorAll(".swatch");
const lineWidthSlider = document.getElementById("line-width");
const widthVal = document.getElementById("width-val");
const fillCheckbox = document.getElementById("fill-shape");
const clearBtn = document.getElementById("clear-btn");
const saveBtn = document.getElementById("save-btn");

let isDrawing = false;
let currentTool = "brush";
let strokeColor = "#000000";
let lineWidth = 4;
let startX = 0;
let startY = 0;
let snapshot;

function fillWhiteBackground() {
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function initCanvas() {
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
  fillWhiteBackground();
}

window.addEventListener("load", initCanvas);

window.addEventListener("resize", () => {
  const saved = canvas.toDataURL();
  canvas.width = canvas.parentElement.clientWidth;
  canvas.height = canvas.parentElement.clientHeight;
  fillWhiteBackground();
  const img = new Image();
  img.src = saved;
  img.onload = () => ctx.drawImage(img, 0, 0);
});

toolBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".tool-btn.active").classList.remove("active");
    btn.classList.add("active");
    currentTool = btn.dataset.tool;
  });
});

colorPicker.addEventListener("input", (e) => {
  strokeColor = e.target.value;
});

swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    document.querySelector(".swatch.active")?.classList.remove("active");
    swatch.classList.add("active");
    strokeColor = swatch.dataset.color;
    colorPicker.value = strokeColor;
  });
});

lineWidthSlider.addEventListener("input", (e) => {
  lineWidth = e.target.value;
  widthVal.textContent = lineWidth;
});

function drawLine(x, y) {
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.lineTo(x, y);
  ctx.stroke();
}

function drawRectangle(x, y) {
  const w = x - startX;
  const h = y - startY;
  if (fillCheckbox.checked) {
    ctx.fillRect(startX, startY, w, h);
  } else {
    ctx.strokeRect(startX, startY, w, h);
  }
}

function drawCircle(x, y) {
  ctx.beginPath();
  const radius = Math.hypot(x - startX, y - startY);
  ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
  if (fillCheckbox.checked) {
    ctx.fill();
  } else {
    ctx.stroke();
  }
}

canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  startX = e.offsetX;
  startY = e.offsetY;

  ctx.beginPath();
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = currentTool === "eraser" ? "#ffffff" : strokeColor;
  ctx.fillStyle = strokeColor;

  snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  if (currentTool === "brush" || currentTool === "eraser") {
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
  } else {
    ctx.putImageData(snapshot, 0, 0);
    if (currentTool === "line") drawLine(e.offsetX, e.offsetY);
    if (currentTool === "rectangle") drawRectangle(e.offsetX, e.offsetY);
    if (currentTool === "circle") drawCircle(e.offsetX, e.offsetY);
  }
});

canvas.addEventListener("mouseup", () => {
  isDrawing = false;
});

clearBtn.addEventListener("click", () => {
  fillWhiteBackground();
});

saveBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "drawing.png";
  link.href = canvas.toDataURL();
  link.click();
});
