import { MusicPlayback } from './music-playback.mjs';

const root = document.querySelector('.music-player');
const el = id => document.getElementById(`music-${id}`);
const audio = document.getElementById('soundtrack');
const tracks = (window.LUMINA_MUSIC?.tracks || []).filter(track => track.src && track.title);
let index = 0;
const videosActive = () => [...document.querySelectorAll('video')].some(video => !video.paused && !video.ended);
const playback = new MusicPlayback(audio, () => !videosActive(), render);
audio.volume = Number(el('volume').value);
const time = seconds => Number.isFinite(seconds) ? `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}` : '0:00';

function render() {
  const playing = !audio.paused && !audio.ended && !videosActive();
  root.classList.toggle('is-playing', playing);
  el('play').disabled = !tracks.length;
  el('prev').disabled = el('next').disabled = tracks.length < 2;
  const pauseAction = tracks.length && playback.desired && !playback.blocked && !playback.failed;
  el('play').setAttribute('aria-label', pauseAction ? 'Pause music' : 'Play music');
  el('play').firstElementChild.textContent = pauseAction ? 'Ⅱ' : '▶';
  el('status').textContent = !tracks.length ? 'Collection coming soon' : playback.failed ? 'Unavailable · tap to retry' : !playback.desired ? 'Music paused' : videosActive() ? 'Paused for video' : playback.blocked ? 'Tap play to listen' : playing ? 'Now playing' : 'Loading music…';
}
function showPanel(open) {
  el('panel').hidden = !open;
  el('expand').setAttribute('aria-expanded', String(open));
  el('expand').setAttribute('aria-label', `${open ? 'Close' : 'Open'} record collection`);
  el('expand').querySelector('.music-chevron').textContent = open ? '⌄' : '⌃';
}
function selectTrack(next, requested = false) {
  if (!tracks.length) return;
  index = (next + tracks.length) % tracks.length;
  const track = tracks[index];
  el('title').textContent = el('dock-title').textContent = track.title;
  el('credit').textContent = track.credit || 'PROJECT SOUNDTRACK';
  el('description').textContent = track.description || '';
  el('description').hidden = !track.description;
  root.querySelectorAll('.record-cover').forEach(img => {
    img.hidden = !track.cover;
    if (track.cover) img.src = track.cover; else img.removeAttribute('src');
  });
  [...el('tracks').children].forEach((li, i) => li.firstElementChild.setAttribute('aria-current', String(i === index)));
  if (requested) playback.desired = true;
  el('elapsed').textContent = el('duration').textContent = '0:00';
  el('seek').value = 0;
  el('seek').disabled = true;
  playback.load(track.src);
}
tracks.forEach((track, i) => {
  const li = document.createElement('li'), button = document.createElement('button');
  const number = document.createElement('span'), title = document.createElement('span');
  number.textContent = String(i + 1).padStart(2, '0'); title.textContent = track.title;
  button.append(number, title); button.addEventListener('click', () => selectTrack(i, true));
  li.append(button); el('tracks').append(li);
});
el('expand').addEventListener('click', () => showPanel(el('panel').hidden));
el('close').addEventListener('click', () => { showPanel(false); el('expand').focus(); });
root.addEventListener('keydown', event => { if (event.key === 'Escape') { showPanel(false); el('expand').focus(); } });
el('play').addEventListener('click', () => {
  if (playback.desired && !playback.blocked && !playback.failed) playback.pause();
  else playback.play();
});
el('next').addEventListener('click', () => selectTrack(index + 1, true));
el('prev').addEventListener('click', () => selectTrack(index - 1, true));
el('volume').addEventListener('input', () => { audio.volume = Number(el('volume').value); });
el('seek').addEventListener('input', () => { if (Number.isFinite(audio.duration)) audio.currentTime = Number(el('seek').value); });
audio.addEventListener('durationchange', () => {
  const valid = Number.isFinite(audio.duration) && audio.duration > 0;
  el('seek').disabled = !valid; el('seek').max = valid ? audio.duration : 100;
  el('duration').textContent = time(audio.duration);
});
audio.addEventListener('timeupdate', () => {
  el('elapsed').textContent = time(audio.currentTime); el('seek').value = audio.currentTime;
  el('seek').setAttribute('aria-valuetext', `${time(audio.currentTime)} of ${time(audio.duration)}`);
});
audio.addEventListener('ended', () => selectTrack(index + 1));
audio.addEventListener('playing', () => { if (videosActive() || !playback.desired) playback.sync(); else render(); });
audio.addEventListener('pause', render);
audio.addEventListener('error', () => { playback.failed = true; playback.sync(); });
root.querySelectorAll('.record-cover').forEach(img => img.addEventListener('error', () => { img.hidden = true; }));

// Capture media events also covers the optional videos inserted by app.js.
document.addEventListener('play', event => {
  if (event.target.tagName !== 'VIDEO') return;
  document.querySelectorAll('video').forEach(video => { if (video !== event.target) video.pause(); });
  playback.sync();
}, true);
for (const eventName of ['pause', 'ended', 'emptied', 'error']) {
  document.addEventListener(eventName, event => {
    if (event.target.tagName === 'VIDEO') queueMicrotask(() => playback.sync());
  }, true);
}
// An initial play attempt may be denied. Retry within a genuine user gesture.
function unlock(event) {
  if (event.target.closest?.('.music-player, video')) return;
  if (playback.blocked && playback.desired && !videosActive()) playback.sync();
}
document.addEventListener('click', unlock);
document.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') unlock(event); });
if (tracks.length) selectTrack(0); else render();
