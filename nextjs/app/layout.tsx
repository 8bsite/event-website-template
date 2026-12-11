import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "ONDO 온도 — K-culture festival, Rotterdam, 12–13 June 2027",
  description: "Two days of K-pop stages, dance battles, a beauty lab and Seoul street food on the river. ONDO 온도 festival, Pier Arena Rotterdam, 12–13 June 2027.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "ONDO 온도 — K-culture festival, Rotterdam, 12–13 June 2027",
    description: "Two days of K-pop stages, dance battles, a beauty lab and Seoul street food on the river. ONDO 온도 festival, Pier Arena Rotterdam, 12–13 June 2027.",
    // Placeholder: put your own 1200x630 preview here (or add app/opengraph-image.png).
    images: ["https://your-domain.example/preview.png"]
  },
  twitter: { card: "summary_large_image" }
};

// Runs before the first paint, as in the HTML version: scroll motion is switched on only where the browser has
// CSS scroll-driven animations and the visitor has not asked for reduced motion. The CSS reads html[data-8b-live].
const motionGate = "if (matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline: view()')) document.documentElement.setAttribute('data-8b-live', '');";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/astasans/v3/XoHk2Y74XaWovvhMb0cduPcs.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body className="m-text">{children}</body>
    </html>
  );
}
