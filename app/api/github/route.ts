import { getGitHub } from '@/lib/github';

export async function GET() {
  const data = await getGitHub();
  return Response.json(data, {
    headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' },
  });
}
