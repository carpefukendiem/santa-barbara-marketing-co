import type { ReactNode } from 'react';
import '@/components/case-studies/case-study.css';

export function CaseStudyLayout({ children }: { children: ReactNode }) {
  return <div className="case-study">{children}</div>;
}
