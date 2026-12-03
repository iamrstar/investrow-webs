import { NextResponse } from 'next/server';
import { MFAPI_BASE_URL } from '@/lib/mfapi';

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const schemeCode = (params?.schemeCode || '').trim();
    if (!/^\d+$/.test(schemeCode)) {
      return NextResponse.json({ error: 'Invalid scheme code' }, { status: 400 });
    }

    const { searchParams } = new URL(request.url);
    const latest = searchParams.get('latest') === '1';
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    let targetUrl = `${MFAPI_BASE_URL}/mf/${schemeCode}`;
    if (latest) {
      targetUrl += '/latest';
    } else if (startDate || endDate) {
      const qs = new URLSearchParams();
      if (startDate && /^\d{4}-\d{2}-\d{2}$/.test(startDate)) qs.set('startDate', startDate);
      if (endDate && /^\d{4}-\d{2}-\d{2}$/.test(endDate)) qs.set('endDate', endDate);
      const qStr = qs.toString();
      if (qStr) targetUrl += `?${qStr}`;
    }

    const res = await fetch(targetUrl, {
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      return NextResponse.json({ error: 'Scheme data not found on MFapi' }, { status: res.status });
    }

    const json = await res.json();
    if (!json || (json.status && json.status !== 'SUCCESS')) {
      return NextResponse.json({ error: 'No NAV records returned for this scheme' }, { status: 404 });
    }

    return NextResponse.json(json);
  } catch (err) {
    console.error('MFapi scheme detail route error:', err);
    return NextResponse.json({ error: 'Failed to load scheme history' }, { status: 500 });
  }
}
