// Test-only byte fixtures. The sentinel is NOT the pinned SDK zero key.
import { timingSafeEqual } from 'node:crypto';
export const ZERO_KEY_HEX = 'a5'.repeat(32);
export function bytes(value, length) {
  if (typeof value !== 'string' || value.length !== length * 2 || !/^[0-9a-f]+$/.test(value)) {
    throw new TypeError('Expected canonical fixture hex');
  }
  return Uint8Array.from(Buffer.from(value, 'hex'));
}
export function hex(value) {
  if (!(value instanceof Uint8Array)) throw new TypeError('Expected fixture bytes');
  return Buffer.from(value).toString('hex');
}
export function same(a, b) {
  return a instanceof Uint8Array && b instanceof Uint8Array && a.length === b.length && timingSafeEqual(a, b);
}
