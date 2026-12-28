'use client'

import { useMemo, useState } from 'react'
import { agentRoles, type AgentRoleId } from '@/data/aiWave1Pages'
import styles from './ai-wave1.module.css'

export function AgentPlaybookExplorer() {
  const [active, setActive] = useState<AgentRoleId>('sales')
  const role = useMemo(() => {
    return agentRoles.find((item) => item.id === active) ?? agentRoles[0]
  }, [active])

  if (!role) return null

  return (
    <div className={styles.agentDesk} data-agent-playbook="">
      <div className={styles.roleGrid} role="tablist" aria-label="AI agent roles">
        {agentRoles.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === active}
            className={styles.roleBtn}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <article className={`${styles.card} ${styles.playbook}`}>
        <p className={styles.eyebrow}>{role.job}</p>
        <h3 className={styles.h3}>{role.label}</h3>
        <p className={styles.body}>What this agent does</p>
        <ul>
          {role.does.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={styles.body}>What this agent never does</p>
        <ul>
          {role.never.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={styles.body}>{role.handoff}</p>
      </article>
    </div>
  )
}
