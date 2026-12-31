const player = document.querySelector('[data-player]');
const playButton = player?.querySelector('[data-play]');
const scrubber = player?.querySelector('[data-scrubber]');
const playhead = player?.querySelector('[data-playhead]');
const timeLabel = player?.querySelector('[data-time]');
const status = player?.querySelector('[data-status]');
const controlPath = playButton?.querySelector('path');
const duration = 222;
let position = 0;
let running = false;
let timer = 0;

function formatTime(seconds) {
  const whole = Math.max(0, Math.min(duration, Math.floor(seconds)));
  return `${String(Math.floor(whole / 60)).padStart(2, '0')}:${String(whole % 60).padStart(2, '0')}`;
}

function renderPosition() {
  if (!scrubber || !playhead || !timeLabel) return;
  const percent = (position / duration) * 100;
  playhead.style.left = `${percent}%`;
  timeLabel.textContent = formatTime(position);
  scrubber.setAttribute('aria-valuenow', String(position));
}

function stopPreview() {
  running = false;
  window.clearInterval(timer);
  playButton?.setAttribute('aria-pressed', 'false');
  playButton?.setAttribute('aria-label', 'Start visual preview');
  if (controlPath) controlPath.setAttribute('d', 'M15 9l22 15-22 15z');
  if (status) status.textContent = 'Preview is visual only. Connect an approved master recording for audio playback.';
}

playButton?.addEventListener('click', () => {
  if (running) {
    stopPreview();
    return;
  }
  if (position >= duration) position = 0;
  running = true;
  playButton.setAttribute('aria-pressed', 'true');
  playButton.setAttribute('aria-label', 'Pause visual preview');
  if (controlPath) controlPath.setAttribute('d', 'M16 11h6v26h-6zM27 11h6v26h-6z');
  if (status) status.textContent = 'Visual preview running. No audio is attached.';
  timer = window.setInterval(() => {
    if (!running) return;
    position += 1;
    if (position >= duration) {
      position = duration;
      renderPosition();
      stopPreview();
      return;
    }
    renderPosition();
  }, 1000);
});

function seek(clientX) {
  if (!scrubber) return;
  const bounds = scrubber.getBoundingClientRect();
  const fraction = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width));
  position = Math.round(fraction * duration);
  renderPosition();
}

scrubber?.addEventListener('pointerdown', (event) => seek(event.clientX));
scrubber?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowRight') position = Math.min(duration, position + 5);
  else if (event.key === 'ArrowLeft') position = Math.max(0, position - 5);
  else if (event.key === 'Home') position = 0;
  else if (event.key === 'End') position = duration;
  else return;
  event.preventDefault();
  renderPosition();
});

renderPosition();
