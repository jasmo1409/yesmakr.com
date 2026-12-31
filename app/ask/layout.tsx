import type { Metadata } from 'next';

// These pages carry people's own questions, so search engines should not list them.
export const metadata: Metadata = { robots: { index: false } };

export default function AskLayout({ children }: { children: React.ReactNode }) {
  return children;
}
