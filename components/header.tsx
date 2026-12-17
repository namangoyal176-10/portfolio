'use client';

import { ArrowDownRight, Command, Menu, Moon, Search, Sun, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { navigation, portfolio } from '@/lib/portfolio';
import { projects } from '@/lib/projects';
import { usePathname, useRouter } from 'next/navigation';

const actions = [
  ...navigation,
  { label: 'Recruiter view', href: '/recruiter' },
  { label: 'Resume', href: '/resume' },
  { label: 'GitHub activity', href: '/github' },
  { label: 'Developer terminal', href: '/#terminal' },
  ...projects.map(p => ({ label: p.name, href: '/projects/' + p.slug })),
  { label: 'Switch theme', href: '' },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [menu, setMenu] = useState(false);
  const [selected, setSelected] = useState('');
  const matches = actions.filter(action => action.label.toLowerCase().includes(query.trim().toLowerCase()));
  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
  }
  function openPalette() {
    setQuery('');
    dialog.current?.showModal();
  }
  useEffect(() => {
    function handle(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else openPalette();
      }
    }
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, []);
  return <header className="site-header">
    <div className="wrap header-inner">
      <Link href="/" className="brand" aria-label={portfolio.name + ' home'} onClick={() => setSelected('')}><span className="mark">{portfolio.initials}</span><span>Naman<span className="brand-dot">.</span></span></Link>
      <nav aria-label="Primary" className="desktop-nav">{navigation.map(({ label, href }) => <Link key={href} href={href} data-active={href === pathname || (pathname === '/' && href === selected)} onClick={() => setSelected(href)}>{label}</Link>)}</nav>
      <div className="header-actions">
        <button type="button" className="key-button" onClick={openPalette} aria-label="Open command palette"><Command size={15} /><span>K</span></button>
        <button type="button" className="icon-button" onClick={toggleTheme} aria-label="Switch theme"><Sun size={18} className="show-dark" /><Moon size={18} className="show-light" /></button>
        <Link href="/recruiter" className="recruiter-link">Recruiter view <ArrowDownRight size={15} /></Link>
        <button type="button" className="icon-button mobile-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
    </div>
    {menu && <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile">{[...navigation, actions[4], actions[5]].map(({ href, label }) => <Link key={href} href={href} onClick={() => { setMenu(false); setSelected(href); }}>{label}</Link>)}</nav>}
    <dialog ref={dialog} className="palette" aria-label="Command palette" onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}>
      <form onSubmit={event => {
        event.preventDefault();
        const action = matches[0];
        if (!action) return;
        dialog.current?.close();
        if (action.href) router.push(action.href);
        else toggleTheme();
      }}>
        <div className="palette-input"><Search size={20} /><input autoFocus value={query} onChange={event => setQuery(event.target.value)} aria-label="Search commands" placeholder="Find a project or page…" /><button type="button" className="key-button" onClick={() => dialog.current?.close()} aria-label="Close command palette">Esc</button></div>
        <div className="palette-results">{matches.map(action => <button type="button" key={action.label} onClick={() => {
          dialog.current?.close();
          if (action.href) router.push(action.href);
          else toggleTheme();
        }}>{action.label}<ArrowDownRight size={16} /></button>)}{!matches.length && <p>No matching commands.</p>}</div>
      </form>
    </dialog>
  </header>;
}
