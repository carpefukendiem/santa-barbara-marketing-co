const ALERT_TIMEOUT_MS = 1_500;

export type FailureAlertInput = {
  route: string;
  errorCode: string;
  summary: string;
  leadBackupId?: string | null;
};

function clip(value: string, max: number): string {
  return value.replace(/\s+/g, ' ').trim().slice(0, max);
}

/**
 * Fire-and-forget ops alert. Never throws, never includes secrets or PII,
 * and aborts quickly so a down webhook cannot hang the visitor response.
 */
export function sendFailureAlert(input: FailureAlertInput): void {
  const url = process.env.FAILURE_ALERT_WEBHOOK_URL?.trim();
  if (!url) return;

  const secret = process.env.FAILURE_ALERT_WEBHOOK_SECRET?.trim() ?? '';
  const payload = {
    route: clip(input.route, 120),
    errorCode: clip(input.errorCode, 80),
    summary: clip(input.summary, 240),
    timestamp: new Date().toISOString(),
    ...(input.leadBackupId ? { leadBackupId: clip(input.leadBackupId, 80) } : {}),
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ALERT_TIMEOUT_MS);

  void fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${secret}`,
    },
    body: JSON.stringify(payload),
    signal: controller.signal,
  })
    .catch(() => {
      console.error('[alert] failure webhook unreachable', {
        route: payload.route,
        errorCode: payload.errorCode,
      });
    })
    .finally(() => {
      clearTimeout(timer);
    });
}
