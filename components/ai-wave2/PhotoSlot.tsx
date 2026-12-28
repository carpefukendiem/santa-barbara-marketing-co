import type { AiWave2PhotoSlot as Slot } from '@/content/ai-wave2/types'
import styles from './ai-wave2.module.css'

export function PhotoSlot({ slot }: { slot: Slot }) {
  // PHOTO_SLOT: licensed photo drops in here after the art-direction pack.
  // Keep this node free of visible "illustrative" stamps.
  return (
    <figure
      className={styles.photoSlot}
      data-photo-slot={slot.id}
      data-photo-pending={slot.note}
    />
  )
}
