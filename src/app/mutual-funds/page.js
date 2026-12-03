import MutualFundsExplorerClient from '@/components/mutual-funds/MutualFundsExplorerClient';
import { fetchSchemeServer, FEATURED_SCHEMES } from '@/lib/mfapi';

export const revalidate = 1800;

export const metadata = {
  title: 'Live Mutual Fund NAV & Historical Returns Lookup India 2026 | Investrow',
  description:
    'Search 40,000+ AMFI mutual fund schemes in India. View live daily NAV, interactive 1M–10Y historical NAV charts, 1Y/3Y/5Y CAGR returns, real historical SIP backtests, and export CSV NAV history.',
  keywords:
    'mutual fund NAV history, live mutual fund NAV India, MFapi NAV lookup, historical mutual fund returns, Parag Parikh Flexi Cap NAV history, HDFC Mid Cap historical NAV, mutual fund SIP backtest calculator, Investrow mutual funds',
  metadataBase: new URL('https://www.investrow.in'),
  alternates: {
    canonical: 'https://www.investrow.in/mutual-funds',
  },
  openGraph: {
    title: 'Live Mutual Fund NAV & Historical Data Explorer | Investrow Financial Services',
    description:
      'Analyze live AMFI mutual fund NAVs, interactive historical growth charts, trailing CAGR returns, and real historical SIP backtests.',
    url: 'https://www.investrow.in/mutual-funds',
    siteName: 'Investrow Financial Services',
    images: [
      {
        url: '/investrow-logo.png',
        width: 1200,
        height: 630,
        alt: 'Investrow Live Mutual Fund NAV & Historical Returns',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live Mutual Fund NAV & Historical Returns Lookup | Investrow',
    description: 'Search 40,000+ Indian mutual fund schemes with historical NAV charts and real SIP backtests.',
    images: ['/investrow-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function MutualFundsPage() {
  const defaultCode = 122640;
  const initialData = await fetchSchemeServer(defaultCode);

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
        name: 'Mutual Funds Live NAV & History',
        item: 'https://www.investrow.in/mutual-funds',
      },
    ],
  };

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Investrow Live Mutual Fund NAV & Historical Returns Explorer',
    description:
      'Live AMFI mutual fund NAV tracker, historical returns calculator, and real NAV SIP backtesting engine across top Indian mutual fund houses.',
    url: 'https://www.investrow.in/mutual-funds',
    provider: {
      '@type': 'FinancialService',
      name: 'Investrow Financial Services Pvt. Ltd.',
      telephone: '+919102070777',
      taxID: 'ARN-194720',
      url: 'https://www.investrow.in',
    },
    hasPart: FEATURED_SCHEMES.map((s) => ({
      '@type': 'FinancialProduct',
      name: s.fullName,
      url: `https://www.investrow.in/mutual-funds/${s.schemeCode}`,
      category: s.category,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <MutualFundsExplorerClient initialSchemeCode={defaultCode} initialSchemeData={initialData} />
    </>
  );
}
