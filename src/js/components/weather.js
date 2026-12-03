const FRAME_INTERVAL = 1000 / 30;
const MAX_EDGE = 960;

export function initWeather(canvas) {
  const context = canvas.getContext('2d');
  if (!context) return () => {};

  let active = false;
  let frame = 0;
  let lastTime = 0;
  let rain = [];
  let sparks = [];

  function resize() {
    if (!active) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const scale = Math.min(1, MAX_EDGE / Math.max(width, height));
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));

    const density = Math.max(.45, Math.min(1, width * height / 850000));
    rain = Array.from({ length: Math.round(44 * density) }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: .24 + Math.random() * .28,
      length: .009 + Math.random() * .014,
    }));
    sparks = Array.from({ length: Math.round(34 * density) }, () => ({
      x: Math.random(),
      y: Math.random(),
      phase: Math.random() * Math.PI * 2,
      size: .6 + Math.random() * 1.35,
    }));
  }

  function paint(now) {
    frame = requestAnimationFrame(paint);
    if (lastTime && now - lastTime < FRAME_INTERVAL - 1) return;

    const elapsed = lastTime ? Math.min((now - lastTime) / 1000, .07) : 0;
    lastTime = now;
    const { width, height } = canvas;
    context.clearRect(0, 0, width, height);
    context.lineWidth = 1;
    context.strokeStyle = 'rgba(204, 207, 255, .23)';
    context.beginPath();
    for (const drop of rain) {
      drop.y += elapsed * drop.speed;
      if (drop.y > 1.04) {
        drop.y = -.03;
        drop.x = Math.random();
      }
      const x = drop.x * width + drop.y * 22;
      const y = drop.y * height;
      context.moveTo(x, y);
      context.lineTo(x - 1.6, y - drop.length * height);
    }
    context.stroke();

    context.fillStyle = '#ecceff';
    for (const spark of sparks) {
      spark.phase += elapsed * .95;
      spark.y = (spark.y + 1 - elapsed * .015) % 1;
      const shimmer = Math.sin(spark.phase);
      context.globalAlpha = .25 + (shimmer + 1) * .3;
      context.beginPath();
      context.arc(spark.x * width + shimmer * 14, spark.y * height, spark.size, 0, Math.PI * 2);
      context.fill();
    }
    context.globalAlpha = 1;
  }

  window.addEventListener('resize', resize, { passive: true });

  return function setActive(enabled) {
    if (active === enabled) return;
    active = enabled;
    canvas.hidden = !active;
    if (active) {
      resize();
      frame = requestAnimationFrame(paint);
    } else {
      cancelAnimationFrame(frame);
      lastTime = 0;
    }
  };
}
