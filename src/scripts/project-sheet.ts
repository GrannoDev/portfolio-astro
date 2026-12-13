interface Drag {
  id: number;
  start: number;
  height: number;
  offset: number;
  sample: PointerEvent;
  velocity: number;
}

export function bindSheet(dialog: HTMLDialogElement, dismiss: () => void) {
  let drag: Drag | undefined;

  async function settle(closing: boolean) {
    drag = undefined;
    dialog.removeAttribute('data-dragging');
    dialog.toggleAttribute('data-closing', closing);
    dialog.style.removeProperty('transform');
    dialog.style.removeProperty('--shade');
    if (!closing) return;

    // Keep the dialog modal until it is offscreen. A new drag can interrupt the exit.
    const slide = dialog.getAnimations().find(animation =>
      animation instanceof CSSTransition && animation.transitionProperty === 'transform',
    );
    if (slide) await slide.finished.catch(() => {});
    if (dialog.hasAttribute('data-closing')) dismiss();
  }

  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    settle(true);
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog || (event.target instanceof Element && event.target.closest('.close'))) settle(true);
  });

  // Only the grip captures drags, so long project descriptions scroll normally.
  dialog.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || !(event.target instanceof Element && event.target.matches('.grip'))) return;
    const {height, bottom} = dialog.getBoundingClientRect();
    const offset = bottom - window.innerHeight;
    drag = {id: event.pointerId, start: event.clientY - offset, height, offset, sample: event, velocity: 0};
    event.target.setPointerCapture(event.pointerId);
    dialog.setAttribute('data-dragging', '');
    dialog.removeAttribute('data-closing');
    move(event);
  });

  function move(event: PointerEvent) {
    if (!drag || drag.id !== event.pointerId) return;
    const dy = event.clientY - drag.start;
    drag.offset = dy < 0 ? dy * 0.15 : dy;
    const elapsed = event.timeStamp - drag.sample.timeStamp;
    if (event.clientY !== drag.sample.clientY) {
      drag.velocity = (event.clientY - drag.sample.clientY) / Math.max(1, elapsed);
      drag.sample = event;
    }
    dialog.style.transform = `translateY(${drag.offset}px)`;
    dialog.style.setProperty('--shade', String(Math.min(1, Math.max(0, 1 - drag.offset / drag.height))));
  }
  dialog.addEventListener('pointermove', move);
  dialog.addEventListener('pointerup', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const flick = event.timeStamp - drag.sample.timeStamp < 80 && drag.velocity > 0.5;
    settle(drag.offset > drag.height * 0.4 || (drag.offset > 12 && flick));
  });
  dialog.addEventListener('lostpointercapture', event => {
    if (drag?.id === event.pointerId) settle(false);
  });
  dialog.addEventListener('close', () => { drag = undefined; });
}
