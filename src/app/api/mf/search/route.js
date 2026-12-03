import { NextResponse } from 'next/server';
import { MFAPI_BASE_URL, FEATURED_SCHEMES } from '@/lib/mfapi';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = (searchParams.get('q') || '').trim();
    const planFilter = (searchParams.get('plan') || 'all').toLowerCase(); // 'all' | 'regular' | 'direct'

    if (!q || q.length < 2) {
      return NextResponse.json({
        results: FEATURED_SCHEMES.map((s) => ({
          schemeCode: s.schemeCode,
          schemeName: s.fullName,
          category: s.category,
        })),
        featured: true,
      });
    }

    const res = await fetch(`${MFAPI_BASE_URL}/mf/search?q=${encodeURIComponent(q)}`, {
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Failed to fetch from MFapi search' }, { status: 502 });
    }

    const raw = await res.json();
    if (!Array.isArray(raw)) {
      return NextResponse.json({ results: [] });
    }

    // Filter plan type if requested
    let filtered = raw;
    if (planFilter === 'regular') {
      filtered = raw.filter((item) => /regular/i.test(item.schemeName));
    } else if (planFilter === 'direct') {
      filtered = raw.filter((item) => /direct/i.test(item.schemeName));
    }

    // Score & prioritize Growth + Regular plans cleanly for mutual fund investors
    const scoreScheme = (name) => {
      let score = 0;
      if (/growth/i.test(name)) score += 20;
      if (/regular/i.test(name)) score += 10;
      if (/direct/i.test(name)) score += 5;
      if (/idcw|dividend|payout|reinvestment|bonus/i.test(name)) score -= 15;
      return score;
    };

    const sorted = [...filtered]
      .sort((a, b) => scoreScheme(b.schemeName) - scoreScheme(a.schemeName))
      .slice(0, 60);

    return NextResponse.json({ results: sorted, totalFound: filtered.length });
  } catch (err) {
    console.error('MFapi search route error:', err);
    return NextResponse.json({ error: 'Internal search error' }, { status: 500 });
  }
}
