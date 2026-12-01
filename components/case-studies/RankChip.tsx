import { cn } from '@/lib/utils';

function chipTone(rank: number): {
  className: string;
  label: string;
} {
  if (rank <= 3) {
    return {
      className: 'bg-[color:var(--rank-green)] text-white',
      label: 'green',
    };
  }
  if (rank <= 10) {
    return {
      className: 'bg-[color:var(--rank-gold)] text-navy',
      label: 'gold',
    };
  }
  return {
    className: 'bg-[color:var(--rank-red)] text-white',
    label: 'red',
  };
}

export function RankChip({
  rank,
  className,
}: {
  rank: number;
  className?: string;
}) {
  const tone = chipTone(rank);

  return (
    <span
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-sm font-semibold tabular-nums',
        tone.className,
        className,
      )}
      aria-label={`Rank ${rank} of Google Maps results, ${tone.label}`}
    >
      {rank}
    </span>
  );
}
