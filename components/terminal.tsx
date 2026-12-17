'use client';

import { useState } from 'react';
import { portfolio } from '@/lib/portfolio';
import { projects } from '@/lib/projects';

const commands = {
  help: 'Available commands: about, skills, projects, github, education, contact, clear',
  about: portfolio.summary,
  skills: portfolio.demonstrated.join(', '),
  projects: projects.map(p => p.name).join(' · '),
  github: portfolio.profiles[0].url,
  education: portfolio.degree + ' · ' + portfolio.school + ' · Class of ' + portfolio.graduation,
  contact: 'Visit /contact for public contact links.',
};

export function Terminal() {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<{ command: string; output: string }[]>([]);
  return <div className="terminal panel" id="terminal">
    <div className="terminal-bar"><span className="traffic-lights"><i/><i/><i/></span><span>naman@portfolio ~</span></div>
    <div className="terminal-content">
      <p>Type <strong>help</strong> to explore this portfolio.</p>
      <div className="terminal-log" role="log" aria-live="polite">
        {lines.map((line, i) => <div key={i}><div className="terminal-command">❯ {line.command}</div><div>{line.output}</div></div>)}
      </div>
      <form onSubmit={event => {
        event.preventDefault();
        const command = input.trim().toLowerCase();
        if (!command) return;
        setInput('');
        if (command === 'clear') { setLines([]); return; }
        const output = Object.hasOwn(commands, command) ? commands[command as keyof typeof commands] : 'Unknown command. Type help to see available commands.';
        setLines(previous => [...previous.slice(-19), { command, output }]);
      }}><label htmlFor="terminal-input">❯</label><input id="terminal-input" aria-label="Terminal command" autoComplete="off" autoCapitalize="none" spellCheck={false} value={input} maxLength={60} onChange={event => setInput(event.target.value)} placeholder="help" /><button type="submit">Run</button></form>
    </div>
  </div>;
}
