import { PostHog } from 'posthog-node'

// Helper to capture server-side events
// Creates a new client per call since serverless functions are short-lived
export async function captureServerEvent(
  event: string,
  properties?: Record<string, unknown>,
  distinctId?: string
) {
  const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY
  
  if (!apiKey) {
    return
  }

  const apiHost = process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://eu.i.posthog.com'

  // Create client with immediate flushing for serverless functions
  const client = new PostHog(apiKey, {
    host: apiHost,
    flushAt: 1, // Flush immediately (no batching)
    flushInterval: 0, // No interval-based flushing
  })

  try {
    client.capture({
      distinctId: distinctId || 'anonymous',
      event,
      properties: {
        ...properties,
        env: process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NODE_ENV || 'unknown',
        app: 'volterra-web',
      },
    })
    
    // Shutdown flushes all events and closes the client
    // Required for serverless functions to ensure events are sent
    await client.shutdown()
  } catch (error) {
    // Silently fail - don't break API routes if PostHog is down
    if (process.env.NODE_ENV === 'development') {
      console.error('[PostHog] Failed to capture server event:', error)
    }
  }
}
