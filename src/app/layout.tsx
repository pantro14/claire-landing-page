import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: 'Clair-E Landing',
  description: 'Modern landing page for Clair-E',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
