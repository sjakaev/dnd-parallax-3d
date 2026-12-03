import { initParallax } from './components/parallax.js';

const scene = document.querySelector('.scene');
const weatherCanvas = scene.querySelector('.scene__plane--weather');
const toggle = scene.querySelector('.motion-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const setParallaxActive = initParallax(scene);
let paused = false;
let weatherRequested = false;
let setWeatherActive;

function syncMotion() {
  const enabled = !reducedMotion.matches && !paused && !document.hidden;
  toggle.hidden = reducedMotion.matches;
  toggle.textContent = paused ? 'Resume motion' : 'Pause motion';
  setParallaxActive(enabled);
  setWeatherActive?.(enabled);

  // Keep the decorative canvas out of the first render and skip its download
  // entirely when the page opens with reduced motion enabled.
  if (enabled && document.readyState === 'complete' && !weatherRequested) {
    weatherRequested = true;
    import('./components/weather.js').then(({ initWeather }) => {
      setWeatherActive = initWeather(weatherCanvas);
      syncMotion();
    }).catch(() => {
      // A failed decorative effect must not interrupt the scene or its controls.
    });
  }
}

toggle.addEventListener('click', () => {
  paused = !paused;
  syncMotion();
});
reducedMotion.addEventListener('change', syncMotion);
document.addEventListener('visibilitychange', syncMotion);
window.addEventListener('load', syncMotion, { once: true });
syncMotion();
