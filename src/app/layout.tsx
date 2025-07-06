import '~/styles/globals.css';

import { type Metadata } from 'next';
import { Inconsolata, Montserrat } from 'next/font/google';

const montserrat = Montserrat({ subsets: ['cyrillic'], display: 'swap' });
const inconsolata = Inconsolata({ subsets: ['latin'], display: 'swap', variable: '--inconsolata', weight: '400' });

export const metadata: Metadata = {
  title: 'Fiber Explorer',
  description: 'Fiber Explorer',
  icons: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      url: '/favicon.ico',
      media: '(prefers-color-scheme: light)',
    },
    {
      rel: 'icon',
      type: 'image/x-icon',
      url: '/favicon-dark.ico',
      media: '(prefers-color-scheme: dark)',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode; params: { lng: string } }) {
  return (
    <html
      className={`${montserrat.className} ${inconsolata.variable} scrollbar scrollbar-thumb-[#333] scrollbar-track-[#101214]`}
      data-theme={'magickbase'}
    >
      <body>{children}</body>
    </html>
  );
}
