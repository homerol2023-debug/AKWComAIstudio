import {useEffect} from 'react';
import {SITE_CONFIG} from '../data/site';

interface BreadcrumbEntry {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
  image?: string;
  breadcrumbs?: BreadcrumbEntry[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  articleSchema?: {
    headline: string;
    description: string;
    datePublished: string;
    authorName: string;
    image?: string;
  };
  faqSchema?: {
    question: string;
    answer: string;
  }[];
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  keywords,
  type = 'website',
  image = SITE_CONFIG.images.hero,
  breadcrumbs,
  serviceSchema,
  articleSchema,
  faqSchema,
}: SeoHeadProps) {
  useEffect(() => {
    document.title = title;

    const canonicalUrl = `${SITE_CONFIG.domain}${path === '/' ? '/' : path}`;
    const absoluteImageUrl = image.startsWith('http') ? image : `${SITE_CONFIG.domain}${image}`;

    upsertMeta('name', 'description', description);
    if (keywords && keywords.length > 0) {
      upsertMeta('name', 'keywords', keywords.join(', '));
    }

    const gscToken = import.meta.env.VITE_GSC_VERIFICATION;
    if (gscToken) {
      upsertMeta('name', 'google-site-verification', gscToken);
    }

    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.companyName);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImageUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImageUrl);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const schemas: Record<string, unknown>[] = [
      {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': `${SITE_CONFIG.domain}/#organization`,
        name: SITE_CONFIG.companyName,
        url: SITE_CONFIG.domain,
        logo: `${SITE_CONFIG.domain}${SITE_CONFIG.logo}`,
        telephone: SITE_CONFIG.phone,
        sameAs: [SITE_CONFIG.linkedin],
        founder: {
          '@type': 'Person',
          name: SITE_CONFIG.founder.name,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: '302, Saraswati House, 27, Nehru Place',
          addressLocality: 'New Delhi',
          addressRegion: 'Delhi',
          postalCode: '110019',
          addressCountry: 'IN',
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${SITE_CONFIG.domain}${crumb.path}`,
        })),
      });
    }

    if (serviceSchema) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: serviceSchema.name,
        description: serviceSchema.description,
        serviceType: serviceSchema.serviceType,
        provider: {
          '@type': 'Organization',
          name: SITE_CONFIG.companyName,
          url: SITE_CONFIG.domain,
        },
        areaServed: {
          '@type': 'Country',
          name: 'India',
        },
      });
    }

    if (articleSchema) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: articleSchema.headline,
        description: articleSchema.description,
        datePublished: articleSchema.datePublished,
        author: {
          '@type': 'Person',
          name: articleSchema.authorName,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.companyName,
          url: SITE_CONFIG.domain,
        },
        mainEntityOfPage: canonicalUrl,
        image: articleSchema.image ? `${SITE_CONFIG.domain}${articleSchema.image}` : absoluteImageUrl,
      });
    }

    if (faqSchema && faqSchema.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqSchema.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    let ldScript = document.head.querySelector('script[data-akw-ld="true"]') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.type = 'application/ld+json';
      ldScript.setAttribute('data-akw-ld', 'true');
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(schemas);
  }, [title, description, path, keywords, type, image, breadcrumbs, serviceSchema, articleSchema, faqSchema]);

  return null;
}
