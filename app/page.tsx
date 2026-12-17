import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Braces, GitBranch, GraduationCap, TerminalSquare } from 'lucide-react';
import Link from 'next/link';
import { HeroVisual } from '@/components/hero';
import { Projects } from '@/components/projects';
import { JsonLd, Profiles } from '@/components/shared';
import { Terminal } from '@/components/terminal';
import { Metrics, PullRequests } from '@/components/github';
import { portfolio } from '@/lib/portfolio';
import snapshot from '@/lib/github-snapshot.json';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return <>
    <JsonLd value={{ '@context': 'https://schema.org', '@type': 'Person', name: portfolio.name, url: portfolio.domain, jobTitle: 'Software Developer', sameAs: portfolio.profiles.map(p => p.url), affiliation: { '@type': 'EducationalOrganization', name: portfolio.school } }} />
    <section className="wrap hero">
      <div className="hero-copy">
        <p className="availability"><i />{portfolio.availability}</p>
        <h1>{portfolio.name}<span>.</span></h1>
        <h2>{portfolio.headline}</h2>
        <p className="role">Software Developer <b>·</b> AI/ML Enthusiast <b>·</b> Open Source</p>
        <p className="hero-summary">{portfolio.summary}</p>
        <div className="hero-actions"><Link className="button primary" href="#work">View my projects <ArrowDown size={18} /></Link><Link className="button secondary" href="/contact">Contact me <ArrowUpRight size={18}/></Link><a className="button ghost" href={portfolio.profiles[0].url}><GitBranch size={19} /> GitHub</a>{portfolio.resume.pdf && <a className="button secondary" href={portfolio.resume.pdf} download>Download resume</a>}</div>
      </div>
      <HeroVisual />
    </section>
    <div className="wrap"><div className="tech-strip" aria-label="Featured technologies">
      {['TypeScript', 'React', 'Next.js', 'Python', 'FastAPI', 'Kotlin'].map((tech, i) => <span key={tech}><b aria-hidden="true">{['TS', '⚛', 'N', 'Py', '↯', 'K'][i]}</b>{tech}</span>)}
    </div></div>
    <section id="work" className="wrap section">
      <div className="section-head"><div><p className="eyebrow">Portfolio</p><h2>Selected work<span>.</span></h2></div><p>{portfolio.secondary}</p></div>
      <Projects />
    </section>
    <section id="about" className="wrap section">
      <div className="section-head"><div><p className="eyebrow">About</p><h2>What I’m building toward<span>.</span></h2></div></div>
      <div className="bento">
        <section className="panel bento-body"><Braces className="accent-icon" size={25}/><h3>Technical skills</h3><p className="eyebrow">Demonstrated in projects</p><div className="tags">{portfolio.demonstrated.map(skill => <span key={skill}>{skill}</span>)}</div><p className="eyebrow learning">Currently learning and practicing</p><div className="tags">{portfolio.learning.map(skill => <span key={skill}>{skill}</span>)}</div></section>
        <section className="panel bento-body"><GraduationCap className="accent-icon" size={27}/><h3>Education & milestones</h3><ol className="timeline"><li><strong>{portfolio.degree}</strong><span>{portfolio.school} · Expected {portfolio.graduation}</span><span>{portfolio.specialization}</span></li><li><Link href="/projects/repomind">RepoMind project</Link><span>Developer tooling and repository discovery</span></li><li><a href="https://github.com/stdlib-js/stdlib/pulls?q=is%3Apr+author%3Anamangoyal176-10+is%3Amerged">Merged stdlib contributions</a><span>Open-source numerical computing</span></li></ol><Link href="/resume" className="text-link">View resume <ArrowRight size={17}/></Link></section>
        <section className="panel bento-body"><BookOpen className="accent-icon" size={24}/><h3>Coding profiles</h3><Profiles /></section>
        <section className="terminal-section"><p className="eyebrow"><TerminalSquare size={16}/> Developer terminal</p><Terminal /></section>
      </div>
    </section>
    <section id="open-source" className="wrap section">
      <div className="section-head"><div><p className="eyebrow">Open source</p><h2>Work in the open<span>.</span></h2></div><Link href="/github" className="text-link">GitHub dashboard <ArrowUpRight size={18}/></Link></div>
      <div className="panel dashboard-panel"><Metrics /><p className="snapshot-label">GitHub snapshot · {snapshot.date}</p></div>
      <div className="panel dashboard-panel contributions"><h3>Contributing to stdlib</h3><p>{portfolio.goal}</p><PullRequests rows={snapshot.prs.filter(p => p.repo === 'stdlib-js/stdlib')} compact /><a className="text-link" href="https://github.com/stdlib-js/stdlib/pulls?q=is%3Apr+author%3Anamangoyal176-10">All stdlib pull requests <ArrowUpRight size={17}/></a></div>
    </section>
    <section className="wrap section"><div className="panel contact-banner"><div><p className="eyebrow">Contact</p><h2>Let’s build something<span>.</span></h2></div><Link href="/contact" className="button primary">Get in touch <ArrowUpRight size={19}/></Link></div></section>
  </>;
}
