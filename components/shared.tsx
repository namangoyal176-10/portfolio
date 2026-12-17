import { ArrowUpRight, GitBranch } from 'lucide-react';
import Link from 'next/link';
import { portfolio } from '@/lib/portfolio';

export function Profiles() {
  return <div className="profile-list">{portfolio.profiles.filter(profile => profile.url).map(profile => <a className="profile-link" href={profile.url} key={profile.name}><span><strong>{profile.name}</strong><small>@{profile.handle}</small></span><ArrowUpRight size={20} aria-hidden="true" /></a>)}</div>;
}

export function Footer() {
  return <footer className="site-footer"><div className="wrap footer-inner">
    <Link href="/" className="brand"><span className="mark">{portfolio.initials}</span><span>{portfolio.name}</span></Link>
    <nav aria-label="Footer"><Link href="/resume">Resume</Link><Link href="/recruiter">Recruiter view</Link><Link href="/contact">Contact</Link><a aria-label="GitHub profile" href={portfolio.profiles[0].url}><GitBranch size={19}/></a></nav>
  </div></footer>;
}

export function JsonLd({ value }: { value: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replaceAll('<', '\\u003c') }} />;
}
