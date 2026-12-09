import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { HomePageContent } from '@/components/sections/HomePageContent';
import { homepageMetadata } from '@/lib/homepageMeta';
import {
  isHomepageVariantId,
  type HomepageVariantId,
} from '@/data/homepage-variants';

export function generateStaticParams(): { variant: HomepageVariantId }[] {
  return [{ variant: 'a' }, { variant: 'b' }];
}

export const metadata: Metadata = homepageMetadata;

type PageProps = {
  params: Promise<{ variant: string }>;
};

export default async function HomepageVariantPage({ params }: PageProps) {
  const { variant } = await params;
  if (!isHomepageVariantId(variant)) notFound();
  return <HomePageContent variant={variant} />;
}
