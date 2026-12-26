'use client'

import { useMemo, useState } from 'react'
import {
  neighborhoodGrids,
  packPosition,
  rankTone,
  type NeighborhoodId,
} from '@/data/localSeoFlagship'
import styles from './local-seo.module.css'

function pinClass(rank: number): string {
  const tone = rankTone(rank)
  switch (tone) {
    case 'first':
      return `${styles.pin} ${styles.pinFirst}`
    case 'pack':
      return `${styles.pin} ${styles.pinPack}`
    case 'near':
      return `${styles.pin} ${styles.pinNear}`
    case 'buried':
      return `${styles.pin} ${styles.pinBuried}`
    default: {
      const exhaustive: never = tone
      return exhaustive
    }
  }
}

export function RankGridExplorer() {
  const [active, setActive] = useState<NeighborhoodId>('downtown')
  const neighborhood = useMemo(() => {
    const match = neighborhoodGrids.find((item) => item.id === active)
    return match ?? neighborhoodGrids[0]
  }, [active])

  if (!neighborhood) return null

  const centerRank = packPosition(neighborhood.ranks)
  const inPack = centerRank <= 3

  return (
    <div className={styles.explorer} data-rank-explorer="">
      <div className={styles.explorerHead}>
        <div>
          <p className={styles.explorerTitle}>Neighborhood rank grid</p>
          <p className={styles.explorerNote}>
            A working 5 by 5 model of how Map Pack rank changes by block. These
            pins show the method. They are not a client ranking report.
          </p>
        </div>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Santa Barbara neighborhoods">
        {neighborhoodGrids.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`nb-tab-${item.id}`}
            aria-selected={item.id === active}
            aria-controls="nb-panel"
            className={styles.tab}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className={styles.explorerBody}
        role="tabpanel"
        id="nb-panel"
        aria-labelledby={`nb-tab-${neighborhood.id}`}
      >
        <div className={styles.gridWrap}>
          <div className={styles.gridLabel}>
            <span>{neighborhood.label} geo-grid</span>
            <span>Center pin: #{centerRank}</span>
          </div>
          <div className={styles.rankGrid} aria-label={`${neighborhood.label} 5 by 5 rank grid`}>
            {neighborhood.ranks.map((rank, index) => (
              <div
                key={`${neighborhood.id}-${index}`}
                className={pinClass(rank)}
                title={`Grid point ${index + 1}: rank ${rank}`}
              >
                {rank}
              </div>
            ))}
          </div>
          <div className={styles.legend}>
            <span>
              <i className={`${styles.swatch} ${styles.pinFirst}`} /> #1
            </span>
            <span>
              <i className={`${styles.swatch} ${styles.pinPack}`} /> #2 to #3
            </span>
            <span>
              <i className={`${styles.swatch} ${styles.pinNear}`} /> Nearby
            </span>
            <span>
              <i className={`${styles.swatch} ${styles.pinBuried}`} /> Buried
            </span>
          </div>
        </div>

        <article className={styles.packCard}>
          <p className={styles.packQuery}>Maps search: {neighborhood.query}</p>
          <h3 className={styles.packTitle}>
            {inPack ? 'Top 3 Map Pack' : 'Outside the Map Pack'}
          </h3>
          <ol className={styles.packList}>
            {inPack ? (
              <>
                <li className={styles.packItem}>
                  <strong>Your listing</strong>
                  <p className={styles.packMeta}>
                    Rank #{centerRank} at the center of this neighborhood
                  </p>
                  <div className={styles.packActions}>
                    <span>Call</span>
                    <span>Directions</span>
                    <span>Website</span>
                  </div>
                </li>
                <li className={styles.packItem}>
                  <strong>Nearby competitor</strong>
                  <p className={styles.packMeta}>Holds a pack slot beside you</p>
                </li>
                <li className={styles.packItem}>
                  <strong>Nearby competitor</strong>
                  <p className={styles.packMeta}>Still visible on the first Maps screen</p>
                </li>
              </>
            ) : (
              <>
                <li className={styles.packItem}>
                  <strong>Competitor in the pack</strong>
                  <p className={styles.packMeta}>Call and Directions sit on this card</p>
                </li>
                <li className={styles.packItem}>
                  <strong>Competitor in the pack</strong>
                  <p className={styles.packMeta}>The first screen belongs to the top 3</p>
                </li>
                <li className={styles.packItem}>
                  <strong>Your listing</strong>
                  <p className={styles.packMeta}>
                    Center rank #{centerRank}. Buyers have to keep scrolling.
                  </p>
                </li>
              </>
            )}
          </ol>
          <p className={styles.packFoot}>{neighborhood.pinNote}</p>
        </article>
      </div>
    </div>
  )
}
