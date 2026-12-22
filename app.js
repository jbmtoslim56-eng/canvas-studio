const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const modeBtn = document.getElementById("modeBtn");
const sizeRange = document.getElementById("sizeRange");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");

let mode = "heart";
let t = 0;

function resize() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
}
resize();
addEventListener("resize", resize);

modeBtn.onclick = () => {
  mode = mode === "heart" ? "wave" : "heart";
  modeBtn.textContent = `Mode: ${mode === "heart" ? "Heart" : "Wave"}`;
};
clearBtn.onclick = () => ctx.clearRect(0, 0, canvas.width, canvas.height);
saveBtn.onclick = () => {
  const a = document.createElement("a");
  a.download = "canvas-studio.png";
  a.href = canvas.toDataURL();
  a.click();
};

function frame() {
  const w = canvas.width, h = canvas.height;
  ctx.fillStyle = "rgba(7, 9, 14, 0.06)";
  ctx.fillRect(0, 0, w, h);

  const scale = Math.min(w, h) / 36;
  const x = mode === "heart"
    ? w / 2 + scale * 16 * Math.pow(Math.sin(t), 3)
    : (t * 45) % w;
  const y = mode === "heart"
    ? h / 2 - scale * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))
    : h / 2 + Math.sin(t * 2) * (h * 0.25);

  ctx.fillStyle = `hsl(${(t * 40) % 360}, 90%, 62%)`;
  ctx.beginPath();
  ctx.arc(x, y, Number(sizeRange.value), 0, Math.PI * 2);
  ctx.fill();

  t += 0.03;
  requestAnimationFrame(frame);
}
frame();