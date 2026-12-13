'use strict';
const clock = document.querySelector('#clock');
const start = document.querySelector('#start');
const reset = document.querySelector('#reset');
const status = document.querySelector('#status');
const presets = [...document.querySelectorAll('[data-minutes]')];
let duration = 25 * 60 * 1000;
let remaining = duration;
let deadline = null;
let interval = null;

function render() {
  const seconds = Math.ceil(remaining / 1000);
  const minutes = Math.floor(seconds / 60);
  clock.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  document.title = `${clock.textContent} | Mini Focus Timer`;
}
function stop() {
  clearInterval(interval);
  interval = null;
  deadline = null;
  start.textContent = 'Start';
}
function tick() {
  if (deadline === null) return;
  remaining = Math.max(0, deadline - Date.now());
  render();
  if (remaining === 0) {
    stop();
    status.textContent = 'Session complete!';
  }
}
function restart() {
  stop();
  remaining = duration;
  render();
  status.textContent = 'Ready when you are.';
}
start.addEventListener('click', () => {
  if (deadline !== null) {
    tick();
    if (remaining > 0) {
      stop();
      status.textContent = 'Paused.';
    }
    return;
  }
  if (remaining === 0) remaining = duration;
  deadline = Date.now() + remaining;
  start.textContent = 'Pause';
  status.textContent = 'Timer running.';
  render();
  interval = setInterval(tick, 200);
});
reset.addEventListener('click', restart);
presets.forEach(button => button.addEventListener('click', () => {
  duration = Number(button.dataset.minutes) * 60 * 1000;
  document.querySelector('#mode').textContent = button.dataset.mode;
  presets.forEach(preset => preset.setAttribute('aria-pressed', String(preset === button)));
  restart();
}));
document.addEventListener('visibilitychange', tick);
render();
