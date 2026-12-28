import type { AiWave2Interactive as Interactive } from '@/content/ai-wave2/types'
import { CallFlowSimulator } from './CallFlowSimulator'
import { IntakeFlowDemo } from './IntakeFlowDemo'
import { ReceptionistCompareToggle } from './ReceptionistCompareToggle'
import { VenturaWorkflowPicker } from './VenturaWorkflowPicker'

export function AiWave2Interactive({
  interactive,
}: {
  interactive: Interactive
}) {
  switch (interactive.kind) {
    case 'home-services-call-flow':
      return (
        <CallFlowSimulator
          title={interactive.title}
          note={interactive.note}
          scenarios={interactive.scenarios}
          testId="home-services-call-flow"
        />
      )
    case 'dental-intake-demo':
      return (
        <IntakeFlowDemo
          title={interactive.title}
          note={interactive.note}
          steps={interactive.steps}
          testId="dental-intake-demo"
        />
      )
    case 'law-intake-demo':
      return (
        <IntakeFlowDemo
          title={interactive.title}
          note={interactive.note}
          steps={interactive.steps}
          testId="law-intake-demo"
        />
      )
    case 'auto-shop-call-flow':
      return (
        <CallFlowSimulator
          title={interactive.title}
          note={interactive.note}
          scenarios={interactive.scenarios}
          testId="auto-shop-call-flow"
        />
      )
    case 'ventura-workflow-picker':
      return (
        <VenturaWorkflowPicker
          title={interactive.title}
          note={interactive.note}
          options={interactive.options}
        />
      )
    case 'receptionist-compare-toggle':
      return (
        <ReceptionistCompareToggle
          title={interactive.title}
          note={interactive.note}
          sides={interactive.sides}
        />
      )
    default: {
      const exhaustive: never = interactive
      return exhaustive
    }
  }
}
