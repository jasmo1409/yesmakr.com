'use client';

import '@/lib/track';

export default function CookieSettings() {
  return (
    <button
      type="button"
      onClick={() => window.ymCookieSettings?.()}
      className="px-5 py-3 rounded-xl border-2 border-indigo-600 font-semibold text-indigo-700"
    >
      Change cookie choice
    </button>
  );
}
