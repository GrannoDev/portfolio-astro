interface Point {
  x: number;
  y: number;
}
interface PointerSample extends Point {
  at: number;
}
interface ButtonSample extends PointerSample {
  w: number;
  h: number;
}

const button = document.querySelector<HTMLAnchorElement>('.ember')!;
const cap = button.querySelector<HTMLElement>('.cap')!;
const bevel = button.querySelector<HTMLElement>('.bevel')!;
const bed = button.querySelector<HTMLElement>('.bed')!;
const spill = button.querySelector<HTMLElement>('.spill')!;
const sources = button.querySelectorAll<HTMLElement>('.source');
const wakes = button.querySelectorAll<HTMLElement>('.wake');
const sparks = button.querySelector<HTMLElement>('.filings')!;
const canTrack = matchMedia(
  '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)',
);
const rest = {x: 0, y: 22};
const wake = {...rest, vx: 0, vy: 0};
const translate = (x: number, y: number) => `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(max, x));
let target = rest;
let cursor: PointerSample | undefined;
let pending = 0;
let previous: ButtonSample | undefined;
let frame = 0;
let time = 0;

// A damped spring trails the light. Stop drawing when the trailing glow settles.
function follow(now: number) {
  const dt = Math.min(Math.max(0, now - time) / 1000, 1 / 30);
  time = now;
  wake.vx += ((target.x - wake.x) * 100 - wake.vx * 10) * dt;
  wake.vy += ((target.y - wake.y) * 100 - wake.vy * 10) * dt;
  wake.x += wake.vx * dt;
  wake.y += wake.vy * dt;
  const settled = Math.hypot(wake.x - target.x, wake.y - target.y, wake.vx / 10, wake.vy / 10) < 0.3;
  if (settled) Object.assign(wake, target, {vx: 0, vy: 0});
  const position = translate(wake.x, wake.y);
  for (const layer of wakes) layer.style.transform = position;
  frame = settled ? 0 : requestAnimationFrame(follow);
}

function aim(point: Point) {
  target = point;
  const position = translate(point.x, point.y);
  for (const layer of sources) layer.style.transform = position;
  if (!frame) {
    time = performance.now();
    frame = requestAnimationFrame(follow);
  }
}

// Project a stroke onto the rounded edge so sparks start on the metal.
function spark(point: ButtonSample, vx: number, vy: number) {
  if (sparks.childElementCount >= 8) return;
  const {x, y, w, h} = point;
  const radius = 14;
  const cx = clamp(x, radius, w - radius);
  const cy = clamp(y, radius, h - radius);
  const len = Math.hypot(x - cx, y - cy);
  const nx = len ? (x - cx) / len : 0;
  const ny = len ? (y - cy) / len : y < h / 2 ? -1 : 1;
  const startX = cx + radius * nx;
  const startY = cy + radius * ny;
  const lift = 9 + 15 * Math.random();
  const drift = 11 + 11 * Math.random();
  const dx = nx * lift - vx * drift + (Math.random() - 0.5) * 8;
  const dy = ny * lift - vy * drift - 5;
  const angle = Math.atan2(dy, dx);
  const mote = document.createElement('span');
  mote.className = 'mote';
  sparks.append(mote);
  const pose = (t: number) => `${translate(startX + dx * t, startY + dy * t + 11 * t * t)} rotate(${angle}rad)`;
  const flight = mote.animate(
    [
      {transform: pose(0), opacity: 0},
      {transform: pose(0.1), opacity: 1, offset: 0.1},
      {transform: pose(0.5), opacity: 0.78, offset: 0.5},
      {transform: pose(1), opacity: 0},
    ],
    {duration: Math.random() > 0.5 ? 200 : 250, easing: 'linear'},
  );
  flight.onfinish = flight.oncancel = () => mote.remove();
}

function illuminate() {
  pending = 0;
  if (!cursor || !canTrack.matches) return;
  const box = button.getBoundingClientRect();
  const w = box.width,
    h = box.height;
  const x = cursor.x - box.left,
    y = cursor.y - box.top;
  const dx = x - w / 2,
    dy = y - h / 2;
  const gap = Math.hypot(Math.max(0, Math.abs(dx) - w / 2), Math.max(0, Math.abs(dy) - h / 2));

  // At a distance, map the bearing onto the rim. On the key, follow the pointer.
  const u = dx / (w / 2 + gap),
    v = dy / (h / 2 + gap);
  const tilt = (h / (h + gap)) ** 2;
  aim({x: (u * w) / 2, y: (clamp(v + tilt * (0.38 * v + 0.17), -1, 1) * h) / 2});
  cap.style.transform = `perspective(460px) rotateX(${-5 * v * tilt}deg) rotateY(${2.6 * u * tilt}deg)`;

  // The edge stays visible across the page. Reflected light falls off faster.
  const heat = 0.1 + 0.9 / (1 + gap / 120);
  bevel.style.opacity = bed.style.opacity = String(heat);
  spill.style.opacity = String(heat * heat);
  if (gap > 0) {
    previous = undefined;
    return;
  }
  const point = {x, y, w, h, at: cursor.at};
  if (previous) {
    const dx = x - previous.x,
      dy = y - previous.y;
    const distance = Math.hypot(dx, dy);
    const elapsed = Math.max(1, point.at - previous.at);
    if (elapsed < 100 && distance < 12) return;
    if (elapsed < 100 && distance / elapsed > 0.34) spark(point, dx / distance, dy / distance);
  }
  previous = point;
}

function track(event: PointerEvent) {
  if (!canTrack.matches || event.pointerType === 'touch') return;
  if (!cursor) button.setAttribute('data-lit', '');
  cursor = {x: event.clientX, y: event.clientY, at: event.timeStamp};
  if (!pending) pending = requestAnimationFrame(illuminate);
}

function reposition() {
  if (!cursor) return;
  previous = undefined;
  if (!pending) pending = requestAnimationFrame(illuminate);
}

function stopTracking() {
  // Finish the last in-page sample, then let the glow settle there.
  if (pending) {
    cancelAnimationFrame(pending);
    illuminate();
  }
  cursor = undefined;
  previous = undefined;
  if (canTrack.matches) return;

  // Only restore the static button when the device or motion settings require it.
  button.removeAttribute('data-lit');
  for (const layer of [bed, bevel, spill]) layer.style.removeProperty('opacity');
  cap.style.removeProperty('transform');
  cancelAnimationFrame(frame);
  frame = 0;
  target = rest;
  Object.assign(wake, rest, {vx: 0, vy: 0});
  for (const layer of [...sources, ...wakes]) layer.style.removeProperty('transform');
  for (const motion of sparks.getAnimations({subtree: true})) motion.cancel();
  sparks.replaceChildren();
}
document.addEventListener('pointermove', track, {passive: true});
document.documentElement.addEventListener('pointerenter', track);
document.documentElement.addEventListener('pointerleave', stopTracking);
document.addEventListener('pointercancel', stopTracking);
window.addEventListener('scroll', reposition, {passive: true});
window.addEventListener('resize', reposition);
canTrack.addEventListener('change', stopTracking);
window.addEventListener('blur', stopTracking);
document.addEventListener('visibilitychange', stopTracking);
