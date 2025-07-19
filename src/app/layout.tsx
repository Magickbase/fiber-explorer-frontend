import '~/styles/globals.css';

import { type Metadata } from 'next';
import { Roboto_Mono, Urbanist } from 'next/font/google';

const urbanist = Urbanist({ subsets: ['latin'], variable: '--font-urbanist' });
const robotoMono = Roboto_Mono({ subsets: ['latin'], variable: '--font-roboto-mono' });

export const metadata: Metadata = {
  title: 'Fiber Explorer',
  description: 'Fiber Explorer',
  icons: [
    {
      rel: 'icon',
      type: 'image/x-icon',
      url: '/favicon.ico',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode; params: { lng: string } }) {
  return (
    <html
      className={`${urbanist.variable} ${robotoMono.variable} scrollbar scrollbar-thumb-[#333] scrollbar-track-[#101214]`}
    >
      <body>{children}</body>
    </html>
  );
}
