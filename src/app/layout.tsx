import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Image from 'next/image';
import backgroundImg from '@/assets/mesh-gradient.webp';
import { GlobalProvider } from '@/contexts/GlobalProvider';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'BSAStreams ',
  description: 'Desafio Front',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Image
          src={backgroundImg}
          alt=""
          className="fixed h-full -z-10"
          objectFit="cover"
          placeholder="blur"
        />
        <div className="container mx-auto h-screen p-4 md:p-8">
          <div className="bg-zinc-950/65 backdrop-blur-3xl w-full h-full rounded-3xl">
            <GlobalProvider>{children}</GlobalProvider>
          </div>
        </div>
      </body>
    </html>
  );
}
