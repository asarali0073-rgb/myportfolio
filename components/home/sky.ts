// Project a field of stars onto the sky. Nearby stars respond more to the
// camera, while distant stars move only slightly as the pointer travels.
export function createSky(canvas: HTMLCanvasElement, context: CanvasRenderingContext2D) {
  const stars = Array.from({ length: 1200 }, () => {
    const depth = 0.7 + Math.random() * 2.8;
    return {
      x: (Math.random() - 0.5) * 1.3 * depth,
      y: (Math.random() - 0.5) * 1.4 * depth,
      z: depth,
      radius: 0.35 + Math.random() ** 4,
      phase: Math.random() * Math.PI * 2,
    };
  });

  let width = 0, height = 0, count = 0;
  let targetX = 0, targetY = 0, cameraX = 0, cameraY = 0;
  let elapsed = 0;
  let meteor = { x: 0.92, y: 0.18, start: 0.4 };

  function aim(x: number, y: number) {
    targetX = x;
    targetY = y;
  }

  function shoot(x: number, y: number) {
    meteor = { x, y, start: elapsed };
  }

  function drawMeteor() {
    const age = elapsed - meteor.start;
    if (age < 0) return;
    if (age > 1.6) {
      meteor = {
        x: Math.random() > 0.5 ? 0.95 : 0.21,
        y: 0.07 + Math.random() * 0.35,
        start: elapsed + 4 + Math.random() * 5,
      };
      return;
    }
    const length = Math.min(300, width * 0.3);
    const x = meteor.x * width - age * length * 0.85;
    const y = meteor.y * height + age * length * 0.45;
    const tail = Math.min(0.65, age) * length;
    const glow = context.createLinearGradient(x, y, x + tail, y - tail * 0.53);
    glow.addColorStop(0, '#faf6ff');
    glow.addColorStop(0.18, '#d8d1ff8a');
    glow.addColorStop(1, '#9782ff00');
    context.strokeStyle = glow;
    context.globalAlpha = Math.sin(age / 1.6 * Math.PI) ** 2;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + tail, y - tail * 0.53);
    context.stroke();
    context.fillRect(x - 1, y - 1, 2, 2);
  }

  function draw(delta: number) {
    elapsed += delta;
    const ease = 1 - Math.exp(-delta * 3);
    cameraX += (targetX - cameraX) * ease;
    cameraY += (targetY - cameraY) * ease;
    const angle = 0.065 * Math.sin(elapsed * 0.09);
    const cos = Math.cos(angle), sin = Math.sin(angle);
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#e3ddff';

    for (let i = 0; i < count; i++) {
      const star = stars[i];
      const x = star.x * width, y = star.y * height;
      const u = (x * cos - y * sin - cameraX * 32) / star.z + width / 2;
      const v = (x * sin + y * cos - cameraY * 24) / star.z + height / 2;
      if (u < 0 || v < 0 || u > width || v > height) continue;
      const r = star.radius / Math.sqrt(star.z);
      context.globalAlpha = 0.5 + 0.33 * Math.sin(star.phase + elapsed / star.z);
      context.beginPath();
      context.arc(u, v, r, 0, Math.PI * 2);
      context.fill();
      if (r > 1.15) {
        context.globalAlpha *= 0.55;
        context.fillRect(u - 4, v - 0.4, 8, 0.8);
        context.fillRect(u - 0.4, v - 4, 0.8, 8);
      }
    }
    drawMeteor();
  }

  function resize() {
    const scale = Math.min(window.devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    count = Math.min(stars.length, Math.max(175, Math.round(width * height / 1200)));
    canvas.width = width * scale;
    canvas.height = height * scale;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    draw(0);
  }

  return { draw, resize, aim, shoot };
}
