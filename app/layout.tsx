import type { Metadata } from 'next';
import { portfolio } from '@/lib/portfolio';
import { Header } from '@/components/header';
import { Footer } from '@/components/shared';
import './globals.css';

const description = 'Naman Goyal is a software developer, AI/ML student, and open-source contributor. Explore his software projects and public GitHub work.';
export const metadata: Metadata = {
  metadataBase: new URL(portfolio.domain),
  title: { default: 'Naman Goyal | Software Developer', template: '%s | Naman Goyal' },
  description,
  keywords: ['Naman Goyal', 'Naman Goyal Developer', 'Naman Goyal Portfolio', 'Naman Goyal Software Developer', 'Naman Goyal AI Developer'],
  openGraph: { type: 'website', siteName: 'Naman Goyal', description, images: ['/opengraph-image'] },
  twitter: { card: 'summary_large_image', description, images: ['/opengraph-image'] },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch{}" }} /></head>
    <body>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </body>
  </html>;
}
