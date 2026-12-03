import { notFound } from 'next/navigation';
import MutualFundsExplorerClient from '@/components/mutual-funds/MutualFundsExplorerClient';
import { fetchSchemeServer, FEATURED_SCHEMES } from '@/lib/mfapi';

export const revalidate = 1800;
export const dynamicParams = true;

export async function generateStaticParams() {
  return FEATURED_SCHEMES.map((s) => ({
    schemeCode: String(s.schemeCode),
  }));
}

export async function generateMetadata({ params }) {
  const code = (params?.schemeCode || '').trim();
  const featured = FEATURED_SCHEMES.find((s) => String(s.schemeCode) === code);
  const live = await fetchSchemeServer(code);

  const schemeName = live?.meta?.scheme_name || featured?.fullName || `Mutual Fund Scheme #${code}`;
  const fundHouse = live?.meta?.fund_house || featured?.amc || 'Indian Mutual Fund';
  const latestNav = live?.data?.[0]?.nav;
  const latestDate = live?.data?.[0]?.date;

  const title = `${schemeName} | Live NAV${latestNav ? ` ₹${parseFloat(latestNav).toFixed(2)}` : ''} & Historical Returns | Investrow`;
  const description = `Check live NAV${latestNav ? ` (₹${latestNav} as on ${latestDate})` : ''}, historical NAV growth chart, 1Y/3Y/5Y CAGR returns, and real SIP backtest for ${schemeName} (${fundHouse}) on Investrow.`;

  return {
    title,
    description,
    keywords: `${schemeName}, ${schemeName} NAV history, ${fundHouse}, scheme code ${code}, mutual fund historical returns, Investrow`,
    metadataBase: new URL('https://www.investrow.in'),
    alternates: {
      canonical: `https://www.investrow.in/mutual-funds/${code}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.investrow.in/mutual-funds/${code}`,
      siteName: 'Investrow Financial Services',
      images: [
        {
          url: '/investrow-logo.png',
          width: 1200,
          height: 630,
          alt: `${schemeName} Historical NAV`,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function MutualFundSchemePage({ params }) {
  const code = (params?.schemeCode || '').trim();
  if (!/^\d+$/.test(code)) {
    notFound();
  }

  const initialData = await fetchSchemeServer(code);
  const featured = FEATURED_SCHEMES.find((s) => String(s.schemeCode) === code);
  const schemeName = initialData?.meta?.scheme_name || featured?.fullName || `Scheme #${code}`;

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.investrow.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Mutual Funds Live NAV',
        item: 'https://www.investrow.in/mutual-funds',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: schemeName,
        item: `https://www.investrow.in/mutual-funds/${code}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <MutualFundsExplorerClient initialSchemeCode={Number(code)} initialSchemeData={initialData} />
    </>
  );
}
