import { portfolio } from '@/lib/portfolio';
import { projects } from '@/lib/projects';
import snapshot from '@/lib/github-snapshot.json';
import { PrintButton } from '@/components/print';
import Link from 'next/link';

export const metadata = { title: 'Resume', description: 'Education, technical skills, projects, and open-source contributions.', alternates: { canonical: '/resume' } };

export default function Page() {
  const merged = snapshot.prs.filter(p => p.repo === 'stdlib-js/stdlib' && p.state === 'merged').slice(0,4);
  return <article className="wrap subpage resume">
    <p className="eyebrow">Resume</p><h1>{portfolio.name}<span>.</span></h1><p className="lede">{portfolio.role}</p>
    <div className="hero-actions"><PrintButton />{portfolio.resume.pdf && <a className="button primary no-print" download href={portfolio.resume.pdf}>Download resume</a>}<Link href="/contact" className="text-link no-print">Contact</Link></div>
    <section><h2>Professional summary</h2><p>{portfolio.summary}</p></section>
    <section><h2>Education</h2><strong>{portfolio.degree} · {portfolio.school}</strong><p>{portfolio.specialization} · Expected {portfolio.graduation}</p></section>
    <section><h2>Technical skills</h2><p><strong>Demonstrated</strong> · {portfolio.demonstrated.join(', ')}</p><p><strong>Learning and practice</strong> · {portfolio.learning.join(', ')}</p></section>
    <section><h2>Selected projects</h2>{projects.map(p => <div className="resume-project" key={p.slug}><Link href={'/projects/' + p.slug}>{p.name}</Link><p>{p.summary}</p></div>)}</section>
    <section><h2>Open-source contributions</h2><ul>{merged.map(p => <li key={p.url}><a href={p.url}>{p.title}</a></li>)}</ul></section>
    {portfolio.resume.achievements.length > 0 && <section><h2>Achievements</h2><ul>{portfolio.resume.achievements.map(item => <li key={item}>{item}</li>)}</ul></section>}
    <section><h2>Profiles</h2><ul>{portfolio.profiles.map(p => <li key={p.name}><a href={p.url}>{p.name} · {p.handle}</a></li>)}</ul></section>
  </article>;
}
