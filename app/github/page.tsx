import { Suspense } from 'react';
import { GitHubDashboard } from '@/components/github';
import { getGitHub } from '@/lib/github';

export const metadata = { title: 'GitHub Activity', description: 'Public repositories, development activity, and open-source pull requests.', alternates: { canonical: '/github' } };

async function Activity() {
  return <GitHubDashboard data={await getGitHub()} />;
}

export default function Page() {
  return <div className="wrap subpage dashboard"><p className="eyebrow">Open source</p><h1>GitHub activity<span>.</span></h1>
    <Suspense fallback={<div className="panel dashboard-panel" role="status">Loading public GitHub activity…</div>}><Activity /></Suspense>
  </div>;
}
