export function applicationAction(value) {
  return Object.freeze({ ...value });
}
export function normalizePlan() {
  throw new Error('Offline harness: real SDK plan normalization is unavailable');
}
export function normalizeSelected() {
  throw new Error('Offline harness: real SDK input normalization is unavailable');
}
