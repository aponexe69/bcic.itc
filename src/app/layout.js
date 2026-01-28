import { Noto_Sans, Playfair_Display } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

const notoSans = Noto_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-playfair',
});

export const metadata = {
  title: 'BCIC IT CLUB',
  description: 'BCIC IT CLUB - A student organization that aims to inspire and empower the students of BCIC College to engage in IT-related activities and knowledge sharing.',
  keywords: 'BCIC, IT Club, Technology, College, Bangladesh, Programming, Web Design',
  authors: [{ name: 'Asadujjaman Apon' }],
  openGraph: {
    title: 'BCIC IT CLUB',
    description: 'For Everyone for the Better Tomorrow',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${notoSans.variable} ${playfair.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
