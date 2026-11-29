import type { Metadata } from 'next';
import { business } from '../content/business';
import { absoluteUrl } from './paths';
import { site } from './site';

export function pageMetadata(path: string, title?: string, description = site.description): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = title ? `${title} — ${business.name}` : business.name;
  const images = site.url ? [{
    url: `${site.url}/hero-light.webp`, width: 1200, height: 896,
    alt: 'Illustrated cutaway of a home with split-system and ducted air conditioning.',
  }] : undefined;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'en_AU', siteName: business.name, title: socialTitle, description, url, images },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images },
  };
}
