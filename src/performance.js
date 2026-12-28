// Limit framebuffer resolution to keep pixel work bounded on standalone headsets.
export const MAX_RENDER_PIXEL_RATIO = 1.5;

export function renderPixelRatio(devicePixelRatio, maxPixelRatio = MAX_RENDER_PIXEL_RATIO) {
  const dpr = Number(devicePixelRatio);
  const cap = Number(maxPixelRatio);
  if (!Number.isFinite(cap) || cap <= 0) throw new RangeError('maxPixelRatio must be a positive finite number');
  if (!Number.isFinite(dpr) || dpr <= 0) return 1;
  return Math.min(dpr, cap);
}
