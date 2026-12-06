import type { Metadata, Viewport } from 'next';
import { Atkinson_Hyperlegible, Inter } from 'next/font/google';
import { APP_NAME } from '@/lib/config';
import { PREFS_BOOT_SCRIPT } from '@/lib/prefs';
import { ThemeColorSync } from '@/components/ThemeColorSync';
import './themes.css';
import './globals.css';
import './visual.css';

const atkinson = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-atkinson',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: APP_NAME, template: `%s · ${APP_NAME}` },
  description: 'Seu diário, suas coleções, seu ritmo. Uma rede social calma e feita por pessoas.',
};

// viewport-fit=cover: o conteúdo passa por trás da barra de status e da barra do
// Safari (que ficam translúcidas); as margens seguras são tratadas no CSS.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${atkinson.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_BOOT_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        {children}
        <ThemeColorSync />
      </body>
    </html>
  );
}
