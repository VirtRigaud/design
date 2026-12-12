import { useEffect } from "react";
import type { Tone } from "../../lib/tone.ts";

export interface ToastMessage {
  id: string;
  message: string;
  tone: Tone;
}

const listeners = new Set<(toast: ToastMessage) => void>();
let counter = 0;

/**
 * Shows a toast on every mounted Toaster. The message is one short, finished
 * sentence ("app-01 released"); anything the viewer has to act on belongs
 * in an Alert on the page instead. An error toast interrupts a screen reader;
 * every other tone is announced politely.
 */
export function toast(message: string, tone: Tone = "ready"): ToastMessage {
  const t: ToastMessage = { id: `vr-toast-${++counter}`, message, tone };
  listeners.forEach((fn) => fn(t));
  return t;
}

/** Subscribes to toast() calls. Toaster uses it; apps mount a Toaster instead. */
export function useToastListener(callback: (toast: ToastMessage) => void): void {
  useEffect(() => {
    listeners.add(callback);
    return () => {
      listeners.delete(callback);
    };
  }, [callback]);
}
