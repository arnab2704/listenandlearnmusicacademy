import type { Metadata } from 'next';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/manrope/400.css';
import '@fontsource/manrope/600.css';
import '@fontsource/manrope/700.css';
import '@fontsource/manrope/800.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Listen And Learn | Music Academy',
  description: 'Explore guitar, bass, violin, piano, drums and vocal training. Learn online or on campus with Listen And Learn Music Academy.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
