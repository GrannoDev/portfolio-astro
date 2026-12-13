import {canTrack} from './button-light';
import {bindSheet} from './project-sheet';

interface Entry {
  container: HTMLElement;
  button: HTMLButtonElement;
  rim: HTMLElement;
  box: HTMLElement;
  panel: HTMLElement;
}

interface OpenProject {
  entry: Entry;
  mode: 'hover' | 'keyboard' | 'click' | 'sheet';
}

const sheetLayout = matchMedia('(width < 768px)');
const sheet = document.querySelector<HTMLDialogElement>('.project-sheet')!;
let active: OpenProject | undefined;
let closeTimer: number | undefined;

function turnRim({rim, box}: Entry, angle = box.classList.contains('above') ? 0 : 180) {
  // Keep the last angle through dismissal so the rim never unwinds as it fades.
  const previous = parseFloat(rim.style.rotate) || 0;
  const nearest = angle + 360 * Math.round((previous - angle) / 360);
  rim.style.rotate = nearest + 'deg';
}

function trackRim(entry: Entry, pointer: PointerEvent) {
  if (!canTrack.matches || pointer.pointerType === 'touch' || active?.entry !== entry) return;
  const bounds = entry.button.getBoundingClientRect();
  const dx = pointer.clientX - bounds.left - bounds.width / 2;
  const dy = pointer.clientY - bounds.top - bounds.height / 2;
  if (Math.hypot(dx, dy) >= 4) turnRim(entry, Math.atan2(dx, -dy) * 180 / Math.PI);
}

function position() {
  if (!active || active.mode === 'sheet') return;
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
  const {entry, mode} = active;
  const {button, box} = entry;
  active = undefined;
  button.setAttribute('aria-expanded', 'false');
  box.hidden = true;
  if (mode !== 'sheet') {
    box.classList.remove('above');
    box.removeAttribute('style');
    return;
  }
  entry.container.append(box);
  sheet.close();
  sheet.removeAttribute('data-closing');
  sheet.removeAttribute('data-dragging');
  sheet.removeAttribute('style');
  button.focus({preventScroll: true});
}

function show(entry: Entry, mode: OpenProject['mode']) {
  clearTimeout(closeTimer);
  if (active?.entry === entry) {
    if (mode !== 'hover') active.mode = mode;
    return;
  }
  const first = !active;
  dismiss();
  active = {entry, mode};
  entry.button.setAttribute('aria-expanded', 'true');
  entry.box.toggleAttribute('data-enter', first && (mode === 'hover' || mode === 'click'));
  entry.box.hidden = false;
  if (mode === 'sheet') {
    // Move the existing content so each project keeps one link and one accessible name.
    sheet.append(entry.box);
    sheet.setAttribute('aria-labelledby', entry.box.querySelector('h3')!.id);
    sheet.showModal();
  }
  entry.panel.scrollTop = 0;
  position();
}

bindSheet(sheet, dismiss);

for (const container of document.querySelectorAll<HTMLElement>('#projects .entry')) {
  const button = container.querySelector('button')!;
  const rim = button.querySelector<HTMLElement>('.rim')!;
  const box = container.querySelector<HTMLElement>('.details')!;
  const panel = box.querySelector<HTMLElement>('.surface')!;
  const entry = {container, button, rim, box, panel};

  container.addEventListener('pointerenter', event => {
    if (sheetLayout.matches || event.pointerType === 'touch' || active?.entry.box.matches(':has(:focus-visible)')) return;
    show(entry, 'hover');
  });
  button.addEventListener('pointermove', event => trackRim(entry, event), {passive: true});
  button.addEventListener('pointerleave', () => {
    if (active?.entry === entry) turnRim(entry);
  });
  container.addEventListener('pointerleave', () => {
    if (active?.entry === entry && active.mode === 'hover') {
      closeTimer = window.setTimeout(dismiss, 165);
    }
  });
  button.addEventListener('click', () => {
    if (sheetLayout.matches) show(entry, 'sheet');
    else if (active?.entry === entry && active.mode === 'click') dismiss();
    else show(entry, 'click');
  });
  container.addEventListener('focusin', event => {
    if (sheetLayout.matches) return;
    if (event.target instanceof Element && event.target.matches(':focus-visible')) show(entry, 'keyboard');
  });
  container.addEventListener('focusout', event => {
    if (active?.entry !== entry || active.mode === 'sheet') return;
    if (!(event.relatedTarget instanceof Node && container.contains(event.relatedTarget))) dismiss();
  });
}

document.addEventListener('click', event => {
  if (!active || active.mode === 'sheet') return;
  if (event.target instanceof Node && !active.entry.container.contains(event.target)) dismiss();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !active || active.mode === 'sheet') return;
  const {box, button} = active.entry;
  if (box.contains(document.activeElement)) button.focus({preventScroll: true});
  dismiss();
});

function updateLayout() {
  for (const button of document.querySelectorAll<HTMLButtonElement>('#projects .project')) {
    button.ariaHasPopup = sheetLayout.matches ? 'dialog' : null;
  }
  if (!active) return;
  const {entry, mode} = active;
  dismiss();
  // Keep the user's selection across rotation, but don't turn a hover into a modal.
  if (mode === 'sheet' || mode === 'click') show(entry, sheetLayout.matches ? 'sheet' : 'click');
}

updateLayout();
sheetLayout.addEventListener('change', updateLayout);

canTrack.addEventListener('change', () => {
  if (active) turnRim(active.entry);
});
window.addEventListener('resize', position);
window.addEventListener('scroll', position, {passive: true});
