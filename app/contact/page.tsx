import Image from 'next/image';
import { Profiles } from '@/components/shared';
import { portfolio } from '@/lib/portfolio';

export const metadata = { title: 'Contact', description: 'Public profiles for internships, collaboration, and open-source opportunities.', alternates: { canonical: '/contact' } };

export default function Page() {
  return <div className="wrap subpage"><p className="eyebrow">Contact</p><h1>Get in touch<span>.</span></h1><p className="lede">I’m interested in software engineering internships, project collaborations, and open-source opportunities.</p>
    <div className="bento case-grid"><section className="panel bento-body"><h2>Public profiles</h2><Profiles /></section>
    <section className="panel bento-body"><h2>Share this portfolio</h2><figure className="qr"><Image src="/portfolio-qr.png" width={144} height={144} alt={'QR code for ' + portfolio.domain} /><figcaption><a href={portfolio.domain}>{new URL(portfolio.domain).hostname}</a></figcaption></figure></section></div>
  </div>;
}
