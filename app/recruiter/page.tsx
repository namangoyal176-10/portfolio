import { ArrowUpRight, Download } from 'lucide-react';
import Link from 'next/link';
import { portfolio } from '@/lib/portfolio';
import { projects } from '@/lib/projects';
import { PullRequests } from '@/components/github';
import { Profiles } from '@/components/shared';
import snapshot from '@/lib/github-snapshot.json';

export const metadata = { title: 'Recruiter View', description: 'Quick overview of Naman Goyal’s skills, projects, education and open-source contributions.', alternates: { canonical: '/recruiter' } };

export default function Page() {
  return <div className="wrap subpage">
    <p className="eyebrow">Recruiter view</p><h1>{portfolio.name}<span>.</span></h1><p className="lede">{portfolio.role}</p><p>{portfolio.summary}</p>
    <div className="hero-actions"><Link className="button primary" href="/resume"><Download size={19}/> View printable resume</Link><Link className="button secondary" href="/contact">Contact <ArrowUpRight size={18}/></Link></div>
    <div className="bento case-grid">
      <section className="panel bento-body"><h2>Technical skills</h2><div className="tags">{portfolio.demonstrated.map(skill => <span key={skill}>{skill}</span>)}</div><p><strong>Learning and practice</strong> · {portfolio.learning.join(', ')}</p></section>
      <section className="panel bento-body"><h2>Education</h2><strong>{portfolio.degree}</strong><p>{portfolio.specialization}<br/>{portfolio.school} · Expected {portfolio.graduation}</p><Profiles /></section>
      <section className="panel bento-body"><h2>Featured projects</h2><div className="language-list">{projects.slice(0,3).map(p => <Link className="profile-link" href={'/projects/' + p.slug} key={p.slug}><span><strong>{p.name}</strong><small>{p.summary}</small></span><ArrowUpRight size={18}/></Link>)}</div></section>
      <section className="panel bento-body"><h2>Open source</h2><PullRequests rows={snapshot.prs.filter(p => p.repo === 'stdlib-js/stdlib' && p.state === 'merged').slice(0,3)} /><Link href="/github" className="text-link">GitHub activity <ArrowUpRight size={17}/></Link></section>
    </div>
  </div>;
}
