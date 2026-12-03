import type { ReactNode } from 'react';
import { CaseStudyLayout } from '@/components/case-studies/CaseStudyLayout';

export default function CaseStudiesLayout({ children }: { children: ReactNode }) {
  return <CaseStudyLayout>{children}</CaseStudyLayout>;
}
