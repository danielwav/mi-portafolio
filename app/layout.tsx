import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google'; 
import './globals.css';
import { ThemeProvider } from 'next-themes';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';


// Define tus fuentes
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'Tu Portafolio',
  description: 'Portafolio de DanielRdxD - Desarrollador Web',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
