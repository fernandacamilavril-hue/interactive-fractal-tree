const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const angleInput = document.getElementById("angle");
const depthInput = document.getElementById("depth");
const windInput = document.getElementById("wind");

const angleVal = document.getElementById("angleVal");
const depthVal = document.getElementById("depthVal");
const windVal = document.getElementById("windVal");

let time = 0;

const quotes = [
  "Once you meet someone, you never truly forget them🌱",
  "No matter how many weapons you have, the world cannot live without love✨",
  "A heart is a heavy burden",
  "Dream big",
  "Life is a flash in the darkness",
  "Whenever you create something with heart, that creation has a soul",
  "The wind is rising—we must try to live!",
  "When I saw you, I just wanted to find a way to protect you",
  "We cannot go back in time, but we can move forward",
  "Sometimes you have to fight for the things that are worth it",
];

let floatingWords = [];

canvas.addEventListener("click", (e) => {
  if (e.target !== canvas) return;

  const text = quotes[Math.floor(Math.random() * quotes.length)];
  floatingWords.push({
    text: text,
    x: e.clientX,
    y: e.clientY,
    alpha: 1,
    speedY: 0.7
  });
});

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function drawBranch(x, y, len, angle, depth, sway) {
  if (depth === 0) return;

  const rad = (angle * Math.PI) / 180;
  const endX = x + Math.sin(rad) * len;
  const endY = y - Math.cos(rad) * len;

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(endX, endY);
  ctx.strokeStyle = depth <= 2 ? "#f9a8d4" : `hsl(25, 35%, ${25 + (10 - depth) * 4}%)`;
  ctx.lineWidth = depth * 1.2;
  ctx.lineCap = "round";
  ctx.stroke();

  const spread = Number(angleInput.value);
  const nextLen = len * 0.75;

  drawBranch(endX, endY, nextLen, angle - spread + sway, depth - 1, sway);
  drawBranch(endX, endY, nextLen, angle + spread + sway, depth - 1, sway);
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  angleVal.textContent = angleInput.value;
  depthVal.textContent = depthInput.value;
  windVal.textContent = windInput.value;

  const windStrength = Number(windInput.value);
  const sway = Math.sin(time) * windStrength;
  const startLen = Math.min(canvas.height * 0.22, 160);

  drawBranch(
    canvas.width / 2,
    canvas.height,
    startLen,
    0,
    Number(depthInput.value),
    sway
  );

  for (let i = floatingWords.length - 1; i >= 0; i--) {
    const w = floatingWords[i];
    ctx.save();
    ctx.globalAlpha = w.alpha;
    ctx.font = "italic 18px system-ui, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(w.text, w.x, w.y);
    ctx.restore();

    w.y -= w.speedY;
    w.alpha -= 0.008;

    if (w.alpha <= 0) {
      floatingWords.splice(i, 1);
    }
  }

  time += 0.02;
  requestAnimationFrame(animate);
}

animate();