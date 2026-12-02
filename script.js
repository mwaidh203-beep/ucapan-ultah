const openBtn = document.getElementById('open-btn');
const secretMessage = document.getElementById('secret-message');
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const colors = ['#ff4d6d', '#ffb703', '#8338ec', '#3a86ff', '#06d6a0'];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createConfetti() {
  particles = [];
  for (let i = 0; i < 120; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1
    });
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.y += p.speedY;
    p.x += p.speedX;
    if (p.y > canvas.height) p.y = -10;

    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
  });
  requestAnimationFrame(animateConfetti);
}

openBtn.addEventListener('click', () => {
  secretMessage.classList.remove('hidden');
  openBtn.textContent = 'Selamat Ulang Tahun! 🎉';
  createConfetti();
  animateConfetti();
});
