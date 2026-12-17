'use client';

import { Braces, GitBranch, Sparkles, TerminalSquare } from 'lucide-react';
import { useRef } from 'react';

export function HeroVisual() {
  const scene = useRef<HTMLDivElement>(null);
  return <div ref={scene} className="hero-visual" aria-hidden="true" onPointerMove={event => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    scene.current?.style.setProperty('--px', ((event.clientX - rect.left) / rect.width * 100) + '%');
    scene.current?.style.setProperty('--py', ((event.clientY - rect.top) / rect.height * 100) + '%');
  }}>
    <div className="visual-grid" />
    <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
    <div className="visual-core"><div className="core-inset">NG<span>.</span></div></div>
    <span className="visual-node node-code"><Braces size={22}/></span>
    <span className="visual-node node-git"><GitBranch size={21}/></span>
    <span className="visual-node node-ai"><Sparkles size={22}/></span>
    <span className="visual-node node-cli"><TerminalSquare size={21}/></span>
  </div>;
}
