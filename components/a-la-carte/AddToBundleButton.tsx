'use client';

import { useBundle } from '@/components/a-la-carte/BundleProvider';
import { cn } from '@/lib/utils';
import styles from './bundle.module.css';

type AddToBundleButtonProps = {
  slug: string;
  tone?: 'light' | 'dark';
  addedLabel?: string;
  className?: string;
};

export function AddToBundleButton({
  slug,
  tone = 'light',
  addedLabel = 'Added ✓',
  className,
}: AddToBundleButtonProps) {
  const { has, toggle, ready } = useBundle();
  const added = ready && has(slug);

  return (
    <button
      type="button"
      className={cn(
        styles.addButton,
        tone === 'dark' ? styles.addButtonDark : styles.addButtonLight,
        added && styles.addButtonAdded,
        className,
      )}
      aria-pressed={added}
      onClick={() => toggle(slug)}
    >
      {added ? addedLabel : 'Add to Bundle'}
    </button>
  );
}
