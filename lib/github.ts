import 'server-only';
import snapshot from './github-snapshot.json';
import { portfolio } from './portfolio';

type Repo = { fork: boolean; stargazers_count: number; forks_count: number; language: string | null };
type Pull = { title: string; html_url: string; repository_url: string; state: string; created_at: string; pull_request: { merged_at: string | null } };
type Event = { type: string; repo: { name: string }; created_at: string };
type Search = { items: Pull[]; total_count: number; incomplete_results: boolean };
type Calendar = { data?: { user?: { contributionsCollection?: { contributionCalendar?: { weeks: { contributionDays: { date: string; contributionLevel: string }[] }[] } } } } };
const levels = ['NONE', 'FIRST_QUARTILE', 'SECOND_QUARTILE', 'THIRD_QUARTILE', 'FOURTH_QUARTILE'];

async function github<T>(path: string, body?: unknown): Promise<T | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const response = await fetch('https://api.github.com' + path, {
      headers: { Accept: 'application/vnd.github+json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) },
      ...(body ? { method: 'POST', body: JSON.stringify(body) } : {}),
      next: { revalidate: 3600 }, signal: AbortSignal.timeout(4500),
    });
    return response.ok ? await response.json() as T : null;
  } catch { return null; }
}

export async function getGitHub() {
  const user = portfolio.githubUser;
  const query = 'is:pr author:' + user + ' -user:' + user;
  const [profile, firstRepos, firstPulls, events, calendar] = await Promise.all([
    github<{ public_repos: number }>('/users/' + user),
    github<Repo[]>('/users/' + user + '/repos?per_page=100'),
    github<Search>('/search/issues?q=' + encodeURIComponent(query) + '&per_page=100'),
    github<Event[]>('/users/' + user + '/events/public?per_page=12'),
    process.env.GITHUB_TOKEN ? github<Calendar>('/graphql', { query: 'query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar { weeks { contributionDays { date contributionLevel } } } } } }', variables: { login: user } }) : null,
  ]);
  const extraRepos = await Promise.all(Array.from({length: Math.max(0, Math.ceil((profile?.public_repos ?? 0) / 100) - 1)}, (_, i) => github<Repo[]>('/users/' + user + '/repos?per_page=100&page=' + (i + 2))));
  const extraPulls = await Promise.all(Array.from({length: Math.max(0, Math.ceil(Math.min(firstPulls?.total_count ?? 0, 1000) / 100) - 1)}, (_, i) => github<Search>('/search/issues?q=' + encodeURIComponent(query) + '&per_page=100&page=' + (i + 2))));
  const repos = firstRepos && profile && extraRepos.every(Boolean) ? firstRepos.concat(extraRepos.flatMap(page => page ?? [])) : null;
  const pulls = firstPulls && !firstPulls.incomplete_results && firstPulls.total_count <= 1000 && extraPulls.every(page => page && !page.incomplete_results) ? firstPulls.items.concat(extraPulls.flatMap(page => page?.items ?? [])) : null;
  const languages = new Map<string, number>();
  for (const repo of repos ?? []) {
    if (!repo.fork && repo.language) languages.set(repo.language, (languages.get(repo.language) ?? 0) + 1);
  }
  const weeks = calendar?.data?.user?.contributionsCollection?.contributionCalendar?.weeks;
  return {
    date: snapshot.date,
    live: Boolean(repos && pulls && events),
    count: profile?.public_repos ?? snapshot.count,
    stars: repos?.reduce((sum, repo) => sum + repo.stargazers_count, 0) ?? snapshot.stars,
    forks: repos?.reduce((sum, repo) => sum + repo.forks_count, 0) ?? snapshot.forks,
    languages: repos ? [...languages].sort((a,b) => b[1] - a[1]).slice(0,8) : snapshot.languages,
    prs: pulls?.map(p => ({ title: p.title, url: p.html_url, repo: p.repository_url.split('/repos/').at(-1) ?? '', state: p.pull_request.merged_at ? 'merged' : p.state, date: p.created_at.slice(0,10) })) ?? snapshot.prs,
    heatmap: weeks?.flatMap(w => w.contributionDays.map(day => [day.date, Math.max(0, levels.indexOf(day.contributionLevel))] as const)) ?? snapshot.heatmap,
    heatmapLive: Boolean(weeks),
    events: events?.slice(0,8).map(e => ({ type: e.type, repo: e.repo.name, date: e.created_at.slice(0,10) })) ?? snapshot.events,
  };
}
