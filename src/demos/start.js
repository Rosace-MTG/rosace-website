/* The file goes into the app, and the collection appears: a real screenshot, uncovered piece by piece. */
import { $, calm, count, fill, fly, text, wait, whenSeen } from './kit.js';

const box = $('#start'),
  file = $('.file', box),
  small = $('small', file),
  screen = $('.screen', box),
  cover = $('.cover', box),
  zone = $('.drop', box);
let busy = false;

function close() {
  cover.hidden = zone.hidden = false;
  box.classList.remove('in');
}
async function play(flying = true) {
  if (busy) return;
  busy = true;
  if (box.classList.contains('in')) {
    close();
    await wait(500);
  }
  if (flying) {
    const from = file.getBoundingClientRect(),
      z = zone.getBoundingClientRect(),
      w = from.width * 0.5;
    await fly(file, from, { left: z.left + (z.width - w) / 2, top: z.top + z.height / 2 - 20, width: w }, { ms: 700 });
  }
  box.classList.add('in');
  small.dataset.v = 0;
  count(small, 348, v => fill(text.start.reading, Math.round(v)), 1700);
  await wait(1900);
  busy = false;
}

file.addEventListener('dragstart', e => {
  if (box.classList.contains('in')) close();
  e.dataTransfer.effectAllowed = 'copy';
  e.dataTransfer.setData('text/plain', text.start.file);
});
screen.addEventListener('dragover', e => {
  e.preventDefault();
  screen.classList.add('over');
});
screen.addEventListener('dragleave', () => screen.classList.remove('over'));
screen.addEventListener('drop', e => {
  e.preventDefault();
  screen.classList.remove('over');
  play(false);
});
file.addEventListener('click', () => play());
if (!calm) {
  close();
  whenSeen(screen, () => play(), 0.4);
}
