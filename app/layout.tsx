import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/ibm-plex-sans/wght.css';
import '@fontsource-variable/ibm-plex-sans/wght-italic.css';
import '@fontsource/ibm-plex-sans-condensed/600.css';
import '@fontsource/ibm-plex-sans-condensed/700.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import './globals.css';
import { AppProvider } from '@/components/app-provider';
import { SiteChrome } from '@/components/site-chrome';

export const metadata: Metadata = {
  title: 'Dala — Electronic components',
  description: 'Electronics parts store, kept in order. Search by MPN, compare specs, order from counted stock.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0e1a29' },
  ],
};

const bootScript = `
(function(){
  try{
    var t=JSON.parse(localStorage.getItem('dala:theme')||'null');
    if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
    var e=document.documentElement;
    e.dataset.theme=t;e.classList.toggle('dark',t==='dark');e.classList.toggle('light',t==='light');
    var l=JSON.parse(localStorage.getItem('dala:lang')||'null');
    if(l==='fa'){e.lang='fa';e.dir='rtl';}else{e.lang=l||'en';e.dir='ltr';}
    var p=JSON.parse(localStorage.getItem('dala:pattern')||'null');
    e.dataset.pattern=(p==='grid'||p==='traces'||p==='wave')?p:'traces';
  }catch(_){}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" data-theme="light" className="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <AppProvider>
          <SiteChrome>{children}</SiteChrome>
        </AppProvider>
      </body>
    </html>
  );
}
