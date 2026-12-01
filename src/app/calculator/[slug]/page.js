import { notFound } from 'next/navigation';
import CalculatorDetailClient from '@/components/calculators/CalculatorDetailClient';
import { CALCULATORS_LIST, getCalculatorBySlug } from '@/data/calculatorsData';

export async function generateStaticParams() {
  return CALCULATORS_LIST.map((calc) => ({
    slug: calc.slug,
  }));
}

export async function generateMetadata({ params }) {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) {
    return {
      title: 'Calculator Not Found | Investrow',
    };
  }

  return {
    title: calc.metaTitle,
    description: calc.metaDescription,
    keywords: calc.keywords,
    metadataBase: new URL('https://www.investrow.in'),
    alternates: {
      canonical: `https://www.investrow.in/calculator/${calc.slug}`,
    },
    openGraph: {
      title: calc.metaTitle,
      description: calc.metaDescription,
      url: `https://www.investrow.in/calculator/${calc.slug}`,
      siteName: 'Investrow Financial Services',
      images: [
        {
          url: '/investrow-logo.png',
          width: 1200,
          height: 630,
          alt: `${calc.name} - Investrow Financial Services`,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: calc.metaTitle,
      description: calc.metaDescription,
      images: ['/investrow-logo.png'],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function CalculatorDetailPage({ params }) {
  const calc = getCalculatorBySlug(params.slug);
  if (!calc) {
    notFound();
  }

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
        name: 'Calculators',
        item: 'https://www.investrow.in/calculators',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: calc.name,
        item: `https://www.investrow.in/calculator/${calc.slug}`,
      },
    ],
  };

  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calc.name,
    url: `https://www.investrow.in/calculator/${calc.slug}`,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    description: calc.metaDescription,
    provider: {
      '@type': 'FinancialService',
      name: 'Investrow Financial Services Pvt. Ltd.',
      telephone: '+919102070777',
      taxID: 'ARN-194720',
      url: 'https://www.investrow.in',
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: calc.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <CalculatorDetailClient calc={calc} />
    </>
  );
}
