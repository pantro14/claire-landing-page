import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import localFont from 'next/font/local'

export const metadata: Metadata = {
  title: 'Clair-E Landing',
  description: 'Modern landing page for Clair-E',
};

const cbBargain = localFont({
  src: [
    {
      path: '../../public/fonts/GCBargainDemo-Regular-BF68dbcc1987958.ttf',
      weight: '400',
      style: 'normal',
    }
  ],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body className={cbBargain.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
