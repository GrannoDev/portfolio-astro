import {buttonLight, canTrack} from './button-light';

interface Entry {
  container: HTMLElement;
  button: HTMLButtonElement;
  box: HTMLElement;
  panel: HTMLElement;
  face: HTMLElement;
}

interface OpenProject {
  entry: Entry;
  mode: 'hover' | 'keyboard' | 'click';
}

let active: OpenProject | undefined;
let closeTimer: number | undefined;

function turnRim(entry: Entry, angle = entry.box.classList.contains('above') ? 0 : 180) {
  // Cross the seam of the circle by the shortest path.
  const previous = parseFloat(entry.button.style.getPropertyValue('--turn')) || 0;
  const nearest = angle + 360 * Math.round((previous - angle) / 360);
  entry.button.style.setProperty('--turn', nearest + 'deg');
}

function illuminate(entry: Entry, pointer: PointerEvent) {
  if (!canTrack.matches || pointer.pointerType === 'touch' || active?.entry !== entry) return;
  const {button, face} = entry;
  const {u, v, gap} = buttonLight(pointer, face.getBoundingClientRect());
  if (pointer.target === button) {
    const bounds = button.getBoundingClientRect();
    const dx = pointer.clientX - bounds.left - bounds.width / 2;
    const dy = pointer.clientY - bounds.top - bounds.height / 2;
    if (Math.hypot(dx, dy) >= 4) turnRim(entry, Math.atan2(dx, -dy) * 180 / Math.PI);
  }
  const y = Math.max(0, Math.min(100, 55 + 65 * v));
  face.style.setProperty('--light', `${50 + 50 * u}% ${y}%`);
  face.style.setProperty('--heat', String(0.08 + 0.92 / (1 + gap / 48)));
  face.toggleAttribute('data-lit', true);
}

function resetLight({button, face}: Entry) {
  button.style.removeProperty('--turn');
  face.removeAttribute('data-lit');
  face.style.removeProperty('--light');
  face.style.removeProperty('--heat');
}

function position() {
  if (!active) return;
  const {container, button, box, panel} = active.entry;
  if (!box.offsetParent) return dismiss();
  const origin = box.offsetParent.getBoundingClientRect();
  const icon = container.getBoundingClientRect();
  const center = icon.left + icon.width / 2;
  const gutter = 14;
  const left = Math.max(
    gutter,
    Math.min(document.documentElement.clientWidth - gutter - box.offsetWidth, center - box.offsetWidth / 2),
  );

  // Keep the light over the icon even when the panel shifts at a screen edge.
  box.style.left = Math.round(left - origin.left) + 'px';
  box.style.setProperty('--tip', Math.round(center - left) + 'px');

  const gap = box.offsetHeight - panel.offsetHeight;
  const above = icon.top - 12;
  const below = window.innerHeight - icon.bottom - 12;
  const onTop = above >= panel.scrollHeight + gap || above >= below;
  box.classList.toggle('above', onTop);
  if (!button.matches(':hover') || !canTrack.matches) turnRim(active.entry);
  box.style.setProperty('--available', Math.max(84, (onTop ? above : below) - gap) + 'px');
  box.style.top = Math.round((onTop ? icon.top - box.offsetHeight : icon.bottom) - origin.top) + 'px';
}

function dismiss() {
  clearTimeout(closeTimer);
  if (!active) return;
  const {button, box} = active.entry;
  resetLight(active.entry);
  active = undefined;
  button.setAttribute('aria-expanded', 'false');
  box.hidden = true;
}

function show(entry: Entry, mode: OpenProject['mode']) {
  clearTimeout(closeTimer);
  if (active?.entry === entry) {
    if (mode !== 'hover') active.mode = mode;
    return;
  }
  dismiss();
  active = {entry, mode};
  entry.button.setAttribute('aria-expanded', 'true');
  entry.box.hidden = false;
  entry.panel.scrollTop = 0;
  position();
}

for (const container of document.querySelectorAll<HTMLElement>('#projects .entry')) {
  const button = container.querySelector('button')!;
  const box = container.querySelector<HTMLElement>('.details')!;
  const panel = box.querySelector<HTMLElement>('.surface')!;
  const face = box.querySelector<HTMLElement>('.face')!;
  const entry = {container, button, box, panel, face};

  container.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch' || active?.entry.box.matches(':has(:focus-visible)')) return;
    show(entry, 'hover');
  });
  container.addEventListener('pointermove', event => illuminate(entry, event), {passive: true});
  button.addEventListener('pointerleave', () => {
    if (active?.entry === entry) turnRim(entry);
  });
  container.addEventListener('pointerleave', () => {
    if (active?.entry === entry && active.mode === 'hover') {
      closeTimer = window.setTimeout(dismiss, 165);
    }
  });
  button.addEventListener('click', () => {
    if (active?.entry === entry && active.mode === 'click') dismiss();
    else show(entry, 'click');
  });
  container.addEventListener('focusin', event => {
    if (event.target instanceof Element && event.target.matches(':focus-visible')) show(entry, 'keyboard');
  });
  container.addEventListener('focusout', event => {
    if (active?.entry !== entry) return;
    if (!(event.relatedTarget instanceof Node && container.contains(event.relatedTarget))) dismiss();
  });
}

document.addEventListener('click', event => {
  if (active && event.target instanceof Node && !active.entry.container.contains(event.target)) dismiss();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !active) return;
  const {box, button} = active.entry;
  if (box.contains(document.activeElement)) button.focus({preventScroll: true});
  dismiss();
});

canTrack.addEventListener('change', () => {
  if (!active) return;
  resetLight(active.entry);
  turnRim(active.entry);
});
window.addEventListener('resize', position);
window.addEventListener('scroll', position, {passive: true});
