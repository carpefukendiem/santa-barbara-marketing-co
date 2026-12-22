import { clarityStubScript } from '@/lib/clarity';
import { DeferredThirdPartyScripts } from '@/components/seo/DeferredThirdPartyScripts';

/**
 * Site-wide Microsoft Clarity. The stub queues calls made before the tag
 * loads. The tag itself waits for first interaction or a delayed idle fallback.
 */
export function ClarityScript() {
  return (
    <>
      <script
        id="microsoft-clarity-stub"
        dangerouslySetInnerHTML={{ __html: clarityStubScript() }}
      />
      <DeferredThirdPartyScripts loadClarity />
    </>
  );
}
