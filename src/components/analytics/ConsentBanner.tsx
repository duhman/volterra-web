'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { usePostHogConsent } from '@/lib/analytics/PostHogProvider'

export function ConsentBanner() {
  const { hasConsent, optIn, optOut } = usePostHogConsent()
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    // Only show banner if no consent decision has been made
    if (hasConsent === false) {
      setShowBanner(false) // User rejected, don't show again
      return
    }
    
    if (hasConsent === true) {
      setShowBanner(false) // User accepted, don't show
      return
    }
    
    // No decision yet, show banner
    setShowBanner(true)
  }, [hasConsent])

  if (!showBanner) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 p-4 shadow-lg">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium">
              Vi bruker informasjonskapsler for å forbedre opplevelsen din
            </p>
            <p className="text-xs text-muted-foreground">
              Vi bruker PostHog for å analysere hvordan nettstedet brukes. Du kan velge å godta eller avslå informasjonskapsler.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                optOut()
                setShowBanner(false)
              }}
            >
              Avslå
            </Button>
            <Button
              size="sm"
              onClick={() => {
                optIn()
                setShowBanner(false)
              }}
            >
              Godta
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
