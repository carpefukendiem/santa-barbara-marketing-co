import { HomePageContent } from '@/components/sections/HomePageContent';
import { homepageMetadata } from '@/lib/homepageMeta';

export const metadata = homepageMetadata;

/** Fallback control render if proxy rewrite is bypassed. Live traffic is rewritten to /hp/a|b. */
export default function HomePage() {
  return <HomePageContent variant="a" />;
}
