import CalculatorsHubClient from '@/components/calculators/CalculatorsHubClient';
import { CALCULATORS_LIST } from '@/data/calculatorsData';

export const metadata = {
  title: 'Financial & Mutual Fund Calculators India 2026 | 27 Free Calculators | Investrow',
  description:
    'Use 27 free Indian financial calculators pre-loaded with average market & Govt rates: SIP (12%), Retirement, SSY (8.2%), PPF (7.1%), EPF (8.25%), NPS (10%), SWP, Lumpsum, EMI, Income Tax, GST, XIRR & Stock Average.',
  keywords:
    'financial calculators India, mutual fund calculators, SIP calculator, retirement calculator, PPF calculator, SSY calculator, EPF calculator, NPS calculator, EMI calculator, income tax calculator, XIRR calculator, CAGR calculator, stock average calculator, Investrow calculators',
  metadataBase: new URL('https://www.investrow.in'),
  alternates: {
    canonical: 'https://www.investrow.in/calculators',
  },
  openGraph: {
    title: '27 Free Financial, Mutual Fund & Retirement Calculators | Investrow',
    description:
      'Interactive financial calculators with realistic default Indian return benchmarks and draggable sliders.',
    url: 'https://www.investrow.in/calculators',
    siteName: 'Investrow Financial Services',
    images: [
      {
        url: '/investrow-logo.png',
        width: 1200,
        height: 630,
        alt: 'Investrow Financial Calculators Suite',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '27 Free Financial & Mutual Fund Calculators | Investrow',
    description:
      'SIP, Retirement, SSY, PPF, EPF, NPS, SWP, EMI, Income Tax, XIRR, CAGR & Stock Average Calculators.',
    images: ['/investrow-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CalculatorsPage() {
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
        name: 'Financial Calculators',
        item: 'https://www.investrow.in/calculators',
      },
    ],
  };

  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Investrow Indian Financial & Mutual Fund Calculators',
    description:
      'Comprehensive suite of 27 interactive wealth, retirement, tax, banking, and stock average calculators pre-filled with average Indian market & Government benchmarks.',
    url: 'https://www.investrow.in/calculators',
    provider: {
      '@type': 'FinancialService',
      name: 'Investrow Financial Services Pvt. Ltd.',
      telephone: '+919102070777',
      taxID: 'ARN-194720',
      url: 'https://www.investrow.in',
    },
    hasPart: CALCULATORS_LIST.map((calc) => ({
      '@type': 'WebApplication',
      name: calc.name,
      url: `https://www.investrow.in/calculator/${calc.slug}`,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      description: calc.metaDescription,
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
      <CalculatorsHubClient />
    </>
  );
}
