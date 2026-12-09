import { Chip } from '@/components/ui/Chip';

export function PlanLinks({ topic }: { topic: string }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-3">
      <li>
        <Chip href="/pricing">{topic} pricing</Chip>
      </li>
      <li>
        <Chip href="/local-lead-plan">What the Local Lead Plan includes</Chip>
      </li>
      <li>
        <Chip href="/contact">Contact us about {topic}</Chip>
      </li>
    </ul>
  );
}
