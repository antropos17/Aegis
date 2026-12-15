import { writable } from 'svelte/store';
import type { Writable } from 'svelte/store';

/** Toast severity levels */
type ToastType = 'success' | 'warning' | 'error';

/** Single toast notification */
interface Toast {
  readonly id: number;
  readonly message: string;
  readonly type: ToastType;
  readonly timestamp: number;
}

const MAX_TOASTS = 3;
let _nextId = 1;
interface ToastTimer {
  handle: ReturnType<typeof setTimeout> | null;
  duration: number;
}
const _timers = new Map<number, ToastTimer>();

export const toasts: Writable<Toast[]> = writable([]);

/**
 * Add a toast notification to the stack.
 * @param message - Toast message text
 * @param type - Toast severity
 * @param duration - Auto-dismiss delay in ms (0 = no auto-dismiss)
 * @returns Toast ID
 * @since v0.2.0
 */
export function addToast(message: string, type: ToastType = 'success', duration = 5000): number {
  const id = _nextId++;
  const toast: Toast = { id, message, type, timestamp: Date.now() };

  toasts.update((arr) => {
    const next = [...arr, toast];
    // Evict oldest if over max
    while (next.length > MAX_TOASTS) {
      const removed = next.shift()!;
      clearToastTimer(removed.id);
    }
    return next;
  });

  if (duration > 0) {
    const timer = setTimeout(() => removeToast(id), duration);
    _timers.set(id, { handle: timer, duration });
  }

  return id;
}

/**
 * Remove a toast by ID.
 * @param id - Toast identifier
 * @since v0.2.0
 */
export function removeToast(id: number): void {
  clearToastTimer(id);
  toasts.update((arr) => arr.filter((t) => t.id !== id));
}

/** Give a timed message a full reading interval after the pointer leaves.
 * @param id Toast identifier
 * @param hovered Whether the pointer is inside this toast
 * @returns Nothing
 * @since 0.25.0-beta
 */
export function setToastHovered(id: number, hovered: boolean): void {
  const timer = _timers.get(id);
  if (!timer) return;
  if (hovered && timer.handle !== null) {
    clearTimeout(timer.handle);
    timer.handle = null;
  } else if (!hovered && timer.handle === null) {
    timer.handle = setTimeout(() => removeToast(id), timer.duration);
  }
}

/** Clear auto-dismiss timer for a toast */
function clearToastTimer(id: number): void {
  const timer = _timers.get(id);
  if (timer) {
    if (timer.handle !== null) clearTimeout(timer.handle);
    _timers.delete(id);
  }
}

/**
 * Clear all toasts (used for testing).
 * @since v0.2.0
 */
export function clearAllToasts(): void {
  for (const timer of _timers.values()) if (timer.handle !== null) clearTimeout(timer.handle);
  _timers.clear();
  toasts.set([]);
  _nextId = 1;
}
