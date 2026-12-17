import { ArrowLeft, ArrowUpRight, GitBranch } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';
import { portfolio } from '@/lib/portfolio';
import { JsonLd } from '@/components/shared';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find(project => project.slug === slug);
  if (!p) return {};
  const url = '/projects/' + slug;
  return { title: p.name, description: p.summary, alternates: { canonical: url }, openGraph: { title: p.name, description: p.summary, url, images: [p.image ?? '/opengraph-image'] } };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const p = projects.find(project => project.slug === slug);
  if (!p) notFound();
  return <article className="wrap subpage case-study">
    <JsonLd value={{ '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: p.name, description: p.summary, url: portfolio.domain + '/projects/' + slug, codeRepository: p.repo, programmingLanguage: p.stack.filter(t => ['TypeScript', 'JavaScript', 'Python', 'Kotlin'].includes(t)), isBasedOn: p.demo }} />
    <Link className="text-link back-link" href="/#work"><ArrowLeft size={18}/> All projects</Link>
    <p className="eyebrow">{p.category} · {p.status}</p><h1>{p.name}<span>.</span></h1><p className="lede">{p.summary}</p>
    <div className="hero-actions">{p.demo && <a className="button primary" href={p.demo}>Live demo <ArrowUpRight size={18}/></a>}{p.repo && <a className="button secondary" href={p.repo}><GitBranch size={18}/> Source on GitHub</a>}</div>
    {p.image && <figure className="case-image panel"><Image src={p.image} alt={'Screenshot of ' + p.name} width={1440} height={960} sizes="(min-width: 1050px) 980px, 92vw" preload /><figcaption>{p.name} application screenshot</figcaption></figure>}
    <div className="bento case-grid">
      <section className="panel bento-body"><h2>Problem</h2><p>{p.problem}</p><h2>Solution</h2><p>{p.solution}</p></section>
      <section className="panel bento-body"><h2>Implemented features</h2><ul>{p.features.map(feature => <li key={feature}>{feature}</li>)}</ul><div className="tags">{p.stack.map(tech => <span key={tech}>{tech}</span>)}</div></section>
      {p.architecture && <section className="panel bento-body"><h2>Architecture</h2><p>{p.architecture}</p>{p.challenge && <><h2>Technical challenge</h2><p>{p.challenge}</p></>}</section>}
      <section className="panel bento-body"><h2>Future work</h2><p>{p.future}</p></section>
    </div>
  </article>;
}
