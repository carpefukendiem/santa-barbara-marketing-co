import type { Metadata } from 'next';
import { absoluteUrl } from './utils';

export type LanguageAlternates = {
  'en-US'?: string;
  'es-US'?: string;
};

export type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  noIndex?: boolean;
  robotsFollow?: boolean;
  absoluteTitle?: boolean;
  locale?: 'en_US' | 'es_US';
  languages?: LanguageAlternates;
};

function languageUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return absoluteUrl(pathOrUrl);
}

export function languageAlternates(
  enPath: string,
  esPath: string,
): LanguageAlternates {
  return {
    'en-US': enPath,
    'es-US': esPath,
  };
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  imageWidth,
  imageHeight,
  noIndex,
  robotsFollow,
  absoluteTitle,
  locale,
  languages,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = image ?? '/images/brand/og-default.png';
  const languageEntries = languages
    ? Object.fromEntries(
        Object.entries(languages)
          .filter((entry): entry is [string, string] => Boolean(entry[1]))
          .map(([code, value]) => [code, languageUrl(value)]),
      )
    : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...(languageEntries && Object.keys(languageEntries).length > 0
        ? { languages: languageEntries }
        : {}),
    },
    openGraph: {
      type: 'website',
      url,
      siteName: 'Santa Barbara Marketing Co.',
      title,
      description,
      locale: locale ?? 'en_US',
      images: [
        {
          url: ogImage,
          width: imageWidth ?? 1200,
          height: imageHeight ?? 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? { index: false, follow: robotsFollow === true }
      : { index: true, follow: true },
  };
}
