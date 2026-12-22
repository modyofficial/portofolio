import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/manrope';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import './globals.css';
import { asset, siteUrl, basePath } from '@/lib/utils';
import { LanguageProvider } from '@/components/language';

const title = 'MIX ♠ — Mohamed Hasan Bekhit | Think Beyond. Build Different.';
const description = 'محمد حسن بخيت — MIX. مطوّر تطبيقات أندرويد وويب وأدوات ذكاء اصطناعي من الإسكندرية. Android apps, web experiences, and AI-powered tools by Mohamed Hasan Bekhit.';
const fullUrl = siteUrl ? `${siteUrl}${basePath}/` : undefined;
export const metadata: Metadata = {
  title, description,
  applicationName: 'MIX Portfolio',
  authors: [{ name: 'Mohamed Hasan Bekhit', url: 'https://github.com/modyofficial' }],
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: fullUrl } } : {}),
  icons: { icon: asset('/brand/favicon.svg') },
  openGraph: { title, description, type: 'website', locale: 'ar_EG', alternateLocale: ['en_US'], ...(fullUrl ? { url: fullUrl, images: [{ url: `${siteUrl}${asset('/brand/og-image.jpg')}`, width: 1200, height: 630, alt: 'MIX — Think Beyond. Build Different.' }] } : {}) },
  twitter: { card: siteUrl ? 'summary_large_image' : 'summary', title, description, ...(siteUrl ? { images: [`${siteUrl}${asset('/brand/og-image.jpg')}`] } : {}) },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#09090b', colorScheme: 'dark' };

const languageScript = `(function(){try{var l=localStorage.getItem('mix-language');if(l==='en'||l==='ar'){document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr'}}catch(e){}})();`;
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: languageScript }} /></head><body><LanguageProvider>{children}</LanguageProvider></body></html>;
}
