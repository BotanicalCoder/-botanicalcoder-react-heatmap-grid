export function getTone(v: number, t: HeatmapThresholds) {
  if (v > t.high) return 'high';
  if (v > t.medium) return 'medium';
  if (v > t.low) return 'low';
  return 'empty';
}
