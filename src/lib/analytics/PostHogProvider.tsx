'use client'
import posthog, { CaptureResult } from 'posthog-js'
import { PostHogProvider as PHProvider } from 'posthog-js/react'
import { useEffect, useState, createContext, useContext, useCallback } from 'react'

// Sensitive query params to strip from URLs before sending to PostHog
const SENSITIVE_PARAMS = ['email', 'token', 'key', 'password', 'secret', 'auth', 'session']

// Consent storage key
const CONSENT_STORAGE_KEY = 'posthog_consent'

// Sanitize URL by removing sensitive query parameters
function sanitizeUrl(url: string | null | undefined): string | null {
  if (!url) return null
  try {
    const parsed = new URL(url, 'https://volterra.example.com')
    SENSITIVE_PARAMS.forEach(param => {
      if (parsed.searchParams.has(param)) {
        parsed.searchParams.set(param, '[REDACTED]')
      }
    })
    return parsed.toString()
  } catch {
    return url
  }
}

// Before send hook: sanitize sensitive data from events
function beforeSend(event: CaptureResult | null): CaptureResult | null {
  if (!event) return null
  
  const props = event.properties as Record<string, unknown> | undefined
  if (props) {
    // Sanitize URL properties
    if (typeof props.$current_url === 'string') {
      props.$current_url = sanitizeUrl(props.$current_url)
    }
    if (typeof props.$referrer === 'string') {
      props.$referrer = sanitizeUrl(props.$referrer)
    }
    if (typeof props.url === 'string') {
      props.url = sanitizeUrl(props.url)
    }
  }
  
  return event
}

// Get environment tag for event properties
function getEnvTag(): string {
  if (typeof window === 'undefined') return 'unknown'
  // Vercel provides NEXT_PUBLIC_VERCEL_ENV, fallback to NODE_ENV
  return process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NODE_ENV || 'unknown'
}

// PostHog consent context
interface PostHogConsentContextValue {
  hasConsent: boolean
  optIn: () => void
  optOut: () => void
  initialized: boolean
}

const PostHogConsentContext = createContext<PostHogConsentContextValue | null>(null)

export function usePostHogConsent() {
  const context = useContext(PostHogConsentContext)
  if (!context) {
    throw new Error('usePostHogConsent must be used within PostHogProvider')
  }
  return context
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const [initialized, setInitialized] = useState(false)
  const [hasConsent, setHasConsent] = useState<boolean | null>(null)

  // Check for existing consent on mount
  useEffect(() => {
    if (typeof window === 'undefined') return
    const stored = localStorage.getItem(CONSENT_STORAGE_KEY)
    if (stored === 'accepted') {
      setHasConsent(true)
    } else if (stored === 'rejected') {
      setHasConsent(false)
    } else {
      setHasConsent(null) // No decision yet
    }
  }, [])

  // Initialize PostHog
  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY
    const apiHost = process.env.NEXT_PUBLIC_POSTHOG_HOST

    // Guard: don't init if API key is missing
    if (!apiKey) {
      if (process.env.NODE_ENV === 'development') {
        console.warn('[PostHog] NEXT_PUBLIC_POSTHOG_KEY not set, skipping init')
      }
      return
    }

    // Use reverse proxy if available, fallback to direct EU host
    const useProxy = typeof window !== 'undefined' && window.location.hostname !== 'localhost'
    const finalApiHost = useProxy ? '/ph' : (apiHost || 'https://eu.i.posthog.com')
    
    posthog.init(apiKey, {
      api_host: finalApiHost,
      ui_host: 'https://eu.posthog.com', // UI always uses direct host
      
      // Consent-gated: opt-out by default, no persistence until consent
      opt_out_capturing_by_default: true,
      disable_persistence: true,
      
      // Pin defaults to latest stable behavior
      defaults: '2025-11-30',
      
      // Manual pageview capture via PageviewTracking component (consent-aware)
      capture_pageview: false,
      capture_pageleave: false, // We'll handle manually with sendBeacon
      
      // Disable features not needed for marketing analytics
      autocapture: false,
      disable_session_recording: true,
      capture_performance: false,
      
      // Sanitize events before sending
      before_send: beforeSend,
      
      // Set environment properties for filtering
      loaded: (ph) => {
        if (process.env.NODE_ENV === 'development') {
          ph.debug()
        }
        
        // Register persistent environment properties
        const env = getEnvTag()
        const hostname = typeof window !== 'undefined' ? window.location.hostname : 'unknown'
        
        ph.register({
          env,
          app: 'volterra-web',
          hostname,
        })
        
        setInitialized(true)
        
        // Check localStorage for existing consent (synchronous check)
        if (typeof window !== 'undefined') {
          const stored = localStorage.getItem(CONSENT_STORAGE_KEY)
          if (stored === 'accepted') {
            ph.opt_in_capturing()
            ph.set_config({ 
              persistence: 'localStorage+cookie',
              disable_persistence: false 
            })
          }
        }
      }
    })
  }, [])

  const optIn = useCallback(() => {
    if (typeof window === 'undefined') return
    
    localStorage.setItem(CONSENT_STORAGE_KEY, 'accepted')
    setHasConsent(true)
    
    posthog.opt_in_capturing()
    posthog.set_config({ 
      persistence: 'localStorage+cookie',
      disable_persistence: false 
    })
  }, [])

  const optOut = useCallback(() => {
    if (typeof window === 'undefined') return
    
    localStorage.setItem(CONSENT_STORAGE_KEY, 'rejected')
    setHasConsent(false)
    
    posthog.opt_out_capturing()
  }, [])

  const contextValue: PostHogConsentContextValue = {
    hasConsent: hasConsent === true,
    optIn,
    optOut,
    initialized,
  }

  return (
    <PostHogConsentContext.Provider value={contextValue}>
      <PHProvider client={posthog}>{children}</PHProvider>
    </PostHogConsentContext.Provider>
  )
}
