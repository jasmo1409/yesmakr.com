declare global {
  interface Window {
    ymTrack?: (name: string, params?: Record<string, string | number>) => void;
    ymCookieSettings?: () => void;
    ymBannerHeight?: number;
  }
}

/** Sends an analytics event. Does nothing until the visitor accepts cookies. Never pass question text. */
export function track(name: string, params?: Record<string, string | number>) {
  if (typeof window !== 'undefined') window.ymTrack?.(name, params);
}
