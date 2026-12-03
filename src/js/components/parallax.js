export function initParallax(scene) {
  let active = false;
  let frame = 0;
  let lastTime = 0;
  let x = 0;
  let y = 0;
  let targetX = 0;
  let targetY = 0;

  function animate(now) {
    const elapsed = lastTime ? Math.min(now - lastTime, 50) : 16;
    const easing = 1 - Math.exp(-elapsed / 85);
    lastTime = now;
    x += (targetX - x) * easing;
    y += (targetY - y) * easing;

    const settled = Math.abs(targetX - x) < .001 && Math.abs(targetY - y) < .001;
    if (settled) {
      x = targetX;
      y = targetY;
    }

    scene.style.setProperty('--yaw', `${x * -13}deg`);
    scene.style.setProperty('--pitch', `${y * 9}deg`);

    frame = settled ? 0 : requestAnimationFrame(animate);
    if (settled) lastTime = 0;
  }

  function aim(nextX, nextY) {
    if (!active) return;
    targetX = nextX;
    targetY = nextY;
    if (!frame) frame = requestAnimationFrame(animate);
  }

  function aimAt(clientX, clientY) {
    const normalize = (coordinate, size) => Math.max(-1, Math.min(1, 2 * coordinate / size - 1));
    aim(normalize(clientX, window.innerWidth), normalize(clientY, window.innerHeight));
  }

  scene.addEventListener('pointermove', ({ pointerType, clientX, clientY }) => {
    if (active && pointerType !== 'touch') aimAt(clientX, clientY);
  }, { passive: true });
  scene.addEventListener('pointerleave', ({ pointerType }) => {
    if (pointerType !== 'touch') aim(0, 0);
  });
  scene.addEventListener('touchmove', ({ touches }) => {
    if (active && touches.length === 1) aimAt(touches[0].clientX, touches[0].clientY);
  }, { passive: true });
  scene.addEventListener('touchend', () => aim(0, 0), { passive: true });
  scene.addEventListener('touchcancel', () => aim(0, 0), { passive: true });

  return function setActive(enabled) {
    active = enabled;
    if (active) return;
    cancelAnimationFrame(frame);
    frame = lastTime = 0;
    x = y = targetX = targetY = 0;
    scene.style.removeProperty('--yaw');
    scene.style.removeProperty('--pitch');
  };
}
