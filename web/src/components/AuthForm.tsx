"use client";

import type { ReactNode } from "react";

export const MIN_PASSWORD = 8;

export const inputClass =
  "w-full rounded-lg border border-line bg-panel px-3 py-2.5 outline-none focus:border-rec";

export function AuthCard({ title, hint, children }: { title: string; hint?: ReactNode; children?: ReactNode }) {
  return (
    <div className="mx-auto mt-16 max-w-sm space-y-5">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        {hint && <p className="mt-2 text-muted">{hint}</p>}
      </div>
      {children}
    </div>
  );
}

/** Endereço de volta dos e-mails de confirmação e de nova senha. */
export function callbackUrl(next?: string | null) {
  const url = new URL("/auth/callback", window.location.origin);
  if (next?.startsWith("/") && !next.startsWith("//")) url.searchParams.set("next", next);
  return url.toString();
}

export function nextParam() {
  const next = new URLSearchParams(window.location.search).get("next");
  return next?.startsWith("/") && !next.startsWith("//") ? next : null;
}
