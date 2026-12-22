'use client'

import Script from 'next/script'

/**
 * Loads the chat widget script. Mount timing is handled by DeferredChatWidget
 * so this chunk stays out of the initial hydration bundle.
 */
export function GhlChatWidget() {
  const widgetId = process.env.NEXT_PUBLIC_GHL_CHAT_WIDGET_ID

  if (!widgetId) return null

  return (
    <Script
      src="https://widgets.leadconnectorhq.com/loader.js"
      strategy="lazyOnload"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id={widgetId}
    />
  )
}
