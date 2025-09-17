export function getColsClass(n: number, max: number) {
  const clamped = Math.max(1, Math.min(max, n));
  return `cols-${clamped}`;
}
