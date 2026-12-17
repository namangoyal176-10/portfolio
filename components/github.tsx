import { Activity, ArrowUpRight, GitFork, GitPullRequest, Star } from 'lucide-react';
import Link from 'next/link';
import type { getGitHub } from '@/lib/github';
import snapshot from '@/lib/github-snapshot.json';

type GitHubData = Awaited<ReturnType<typeof getGitHub>>;

export function Metrics({ data = snapshot }: { data?: Pick<GitHubData, 'count' | 'stars' | 'forks' | 'prs'> }) {
  const numbers = [
    { label: 'Public repositories', value: data.count, icon: Activity },
    { label: 'Repository stars', value: data.stars, icon: Star },
    { label: 'Repository forks', value: data.forks, icon: GitFork },
    { label: 'External PRs merged', value: data.prs.filter(p => p.state === 'merged').length, icon: GitPullRequest },
  ];
  return <div className="metrics">{numbers.map(({ label, value, icon: Icon }) => <div key={label}><Icon size={19} aria-hidden="true" /><strong>{value}</strong><span>{label}</span></div>)}</div>;
}

export function PullRequests({ rows = snapshot.prs, compact = false }: { rows?: GitHubData['prs']; compact?: boolean }) {
  const items = compact ? ['merged', 'open', 'closed'].flatMap(state => rows.filter(p => p.state === state).slice(0, state === 'closed' ? 1 : 2)) : rows;
  return <div className="pull-list">{items.map(p => <a href={p.url} key={p.url} className="pull-row">
    <GitPullRequest size={18} aria-hidden="true" /><span><strong>{p.title}</strong><small>{p.repo} · <time dateTime={p.date}>{p.date}</time></small></span><span className={'status status-' + p.state}>{p.state}</span><ArrowUpRight size={17} aria-hidden="true" />
  </a>)}</div>;
}

export function GitHubDashboard({ data }: { data: GitHubData }) {
  const organizations = [...new Set(data.prs.map(p => p.repo.split('/')[0]))].filter(Boolean);
  const activityLabels: Record<string, string> = { PushEvent: 'Pushed commits', PullRequestEvent: 'Pull request activity', IssueCommentEvent: 'Commented on an issue', CreateEvent: 'Created a branch, tag, or repository', IssuesEvent: 'Issue activity' };
  const date = 'UTC ' + data.date;
  const days = data.heatmap.map(([day, level]) => ({ day: String(day), level: Number(level) }));
  const leading = days.length ? new Date(days[0].day + 'T00:00:00Z').getUTCDay() : 0;
  return <>
    <p className="muted">{data.live ? 'GitHub REST data · refreshed hourly' : 'Some GitHub data comes from the saved ' + date + ' snapshot'}</p>
    <div className="panel dashboard-panel"><Metrics data={data} /></div>
    <div className="panel dashboard-panel">
      <h2>Contribution calendar</h2>
      <p className="muted">{data.heatmapLive ? 'Latest GitHub contribution calendar' : 'GitHub contribution snapshot · ' + date}</p>
      {days.length > 0 && <div className="heat-scroll"><div className="heatmap" role="img" aria-label="Daily GitHub contribution intensity for the past year">
        {Array.from({ length: leading }, (_, i) => <i key={'empty-' + i} />)}{days.map(day => <span key={day.day} data-level={day.level} title={day.day + ' · contribution level ' + day.level} />)}
      </div></div>}
    </div>
    <div className="bento">
      <section className="panel dashboard-panel"><h2>Languages</h2><p className="muted">Primary language across owned, non-fork public repositories.</p><ul className="language-list">{data.languages.map(([language, count]) => <li key={language}><span>{language}</span><strong>{count}</strong></li>)}</ul></section>
      <section className="panel dashboard-panel"><h2>Recent public activity</h2><ul className="language-list">{data.events.map((event, i) => <li key={event.date + event.repo + i}><span>{activityLabels[event.type] ?? event.type.replace(/Event$/, '')}<small><a href={'https://github.com/' + event.repo}>{event.repo}</a></small></span><time>{event.date}</time></li>)}</ul></section>
    </div>
    <section className="panel dashboard-panel"><h2>External pull requests</h2>
      <p className="muted">{['merged', 'open', 'closed'].map(state => data.prs.filter(p => p.state === state).length + ' ' + state).join(' · ')}</p>
      <div className="tags">{organizations.map(org => <a href={'https://github.com/' + org} key={org}>{org}</a>)}</div>
      <PullRequests rows={data.prs} />
    </section>
    <Link className="text-link" href="/#work">Explore featured repositories <ArrowUpRight size={17} /></Link>
  </>;
}
