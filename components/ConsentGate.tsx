"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { CONSENT_CHANGE_EVENT, hasConsent } from "@/lib/consent";
import type { OptionalCategory } from "@/lib/legal/config";

function subscribe(cb: () => void) {
  window.addEventListener(CONSENT_CHANGE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/**
 * Renders its children (e.g. an analytics <Script>) only after the visitor consented to `category`.
 * Nothing is rendered on the server or before consent, so no request or cookie happens earlier.
 *
 *   <ConsentGate category="analytics"><Script src="https://…" /></ConsentGate>
 */
export function ConsentGate({ category, children }: { category: OptionalCategory; children: ReactNode }) {
  const allowed = useSyncExternalStore(
    subscribe,
    () => hasConsent(category),
    () => false
  );
  return allowed ? <>{children}</> : null;
}
