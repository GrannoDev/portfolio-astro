export const canTrack = matchMedia(
  '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)',
);

// Follow the pointer inside the button. Outside it, project its direction onto the rim.
export function buttonLight(pointer: {x: number; y: number}, bounds: DOMRectReadOnly) {
  const x = pointer.x - bounds.left;
  const y = pointer.y - bounds.top;
  const halfWidth = bounds.width / 2;
  const halfHeight = bounds.height / 2;
  const dx = x - halfWidth;
  const dy = y - halfHeight;
  const gap = Math.hypot(Math.max(0, Math.abs(dx) - halfWidth), Math.max(0, Math.abs(dy) - halfHeight));
  return {x, y, gap, u: dx / (halfWidth + gap), v: dy / (halfHeight + gap)};
}
