export const premiumMotionEasing = "cubic-bezier(0.16, 1, 0.3, 1)";
export const premiumRevealDurationMs = 720;
export const premiumHeroFrameDurationMs = 880;
export const premiumBreakoutDurationMs = 940;
export const premiumStaggerMs = 100;
export const premiumRevealDistancePx = 24;

export function getStaggerDelay(index: number, step = premiumStaggerMs) {
  return index * step;
}
