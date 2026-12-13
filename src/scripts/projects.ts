interface Entry {
  container: HTMLElement;
  button: HTMLButtonElement;
  box: HTMLElement;
  panel: HTMLElement;
}

interface OpenProject {
  entry: Entry;
  mode: 'hover' | 'keyboard' | 'click';
}

let active: OpenProject | undefined;
let closeTimer: number | undefined;

function position() {
  if (!active) return;
  const {button, box, panel} = active.entry;
  if (!box.offsetParent) return dismiss();
  const origin = box.offsetParent.getBoundingClientRect();
  const icon = button.getBoundingClientRect();
  const center = icon.left + icon.width / 2;
  const gutter = 14;
  const left = Math.max(
    gutter,
    Math.min(document.documentElement.clientWidth - gutter - box.offsetWidth, center - box.offsetWidth / 2),
  );

  // Keep the tip on the icon even when the panel has to shift at a screen edge.
  box.style.left = Math.round(left - origin.left) + 'px';
  box.style.setProperty('--tip', Math.round(center - left) + 'px');

  const gap = box.offsetHeight - panel.offsetHeight;
  const above = icon.top - 12;
  const below = window.innerHeight - icon.bottom - 12;
  const onTop = above >= panel.scrollHeight + gap || above >= below;
  box.classList.toggle('above', onTop);
  box.style.setProperty('--available', Math.max(84, (onTop ? above : below) - gap) + 'px');
  box.style.top = Math.round((onTop ? icon.top - box.offsetHeight : icon.bottom) - origin.top) + 'px';
}

function dismiss() {
  clearTimeout(closeTimer);
  if (!active) return;
  const {button, box} = active.entry;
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
  const entry = {container, button, box, panel};

  container.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch' || active?.entry.box.contains(document.activeElement)) return;
    show(entry, 'hover');
  });
  container.addEventListener('pointerleave', () => {
    if (active?.entry === entry && active.mode === 'hover') {
      closeTimer = window.setTimeout(dismiss, 145);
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

window.addEventListener('resize', position);
window.addEventListener('scroll', position, {passive: true});
