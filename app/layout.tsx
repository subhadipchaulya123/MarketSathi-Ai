import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'MarketSathi AI | Your Smartest Companion for Every Market',
  description: 'Free AI-powered market intelligence platform. Stock markets, business intelligence, e-commerce research & AI analysis.',
  keywords: 'market intelligence, AI, stock market, business intelligence, e-commerce, NIFTY 50, SENSEX, free',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased min-h-screen bg-[#0a0a0f] text-[#f3f4f6]`}>
        {children}
      </body>
    </html>
  );
}
