'use client';

import { ArrowUpRight, Binary, Boxes, Layers3, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { projects, type Project } from '@/lib/projects';

export function ProjectCard({ project, priority }: { project: Project; priority?: boolean }) {
  const Icon = project.slug === 'splitzoo' ? Layers3 : project.slug === 'smart-traffic' ? Binary : Boxes;
  return <Link className="project-card panel" data-tone={project.tone} href={'/projects/' + project.slug}>
    <div className="project-visual">
      {project.image ? <Image src={project.image} alt={project.name + ' application screenshot'} fill preload={priority} sizes="(min-width: 1050px) 530px, (min-width: 650px) 45vw, 90vw" /> : <div className="project-icon" aria-hidden="true"><Icon size={54} strokeWidth={1.2} /></div>}
      <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
    </div>
    <div className="card-body">
      <p className="eyebrow">{project.category}</p>
      <h3>{project.name}</h3>
      <p>{project.summary}</p>
      <div className="tags">{project.stack.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}</div>
    </div>
  </Link>;
}

const categories = ['All projects', ...new Set(projects.map(p => p.category))];
const technologies = [...new Set(projects.flatMap(p => p.stack))].sort();

export function Projects() {
  const [category, setCategory] = useState(categories[0]);
  const [technology, setTechnology] = useState('');
  const [search, setSearch] = useState('');
  const reducedMotion = useReducedMotion();
  const filtered = projects.filter(p => (category === categories[0] || p.category === category)
    && (!technology || p.stack.includes(technology))
    && [p.name, p.summary, p.category, ...p.stack].join(' ').toLowerCase().includes(search.trim().toLowerCase()));
  return <>
    <div className="project-controls">
      <div className="filters" aria-label="Filter projects by category">{categories.map(item => <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <label className="project-search"><Search size={17}/><input type="search" aria-label="Search projects" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search projects" /></label>
      <select aria-label="Filter by technology" value={technology} onChange={event => setTechnology(event.target.value)}><option value="">All technologies</option>{technologies.map(tech => <option key={tech}>{tech}</option>)}</select>
    </div>
    <p className="sr-only" role="status">{filtered.length} projects found</p>
    <div className="project-grid">{filtered.map((project, i) => <motion.div key={project.slug} initial={false} whileInView={reducedMotion ? {} : { y: [7, 0] }} viewport={{ once: true }} transition={{ duration: .3, delay: Math.min(i * .035, .14) }}><ProjectCard project={project} /></motion.div>)}</div>
    {!filtered.length && <p className="empty">No projects match these filters.</p>}
  </>;
}
