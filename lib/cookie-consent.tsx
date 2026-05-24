"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"

export type CookiePreferences = {
  essential: boolean // Always true, cannot be disabled
  analytics: boolean
  functional: boolean
}

type ConsentData = {
  preferences: CookiePreferences
  timestamp: string
  version: string
}

type CookieConsentContextType = {
  preferences: CookiePreferences
  hasConsented: boolean
  isLoading: boolean
  showBanner: boolean
  setShowBanner: (show: boolean) => void
  acceptAll: () => void
  rejectNonEssential: () => void
  savePreferences: (prefs: Partial<CookiePreferences>) => void
  resetConsent: () => void
}

const CONSENT_KEY = "inn-bowl-cookie-consent"
const CONSENT_VERSION = "1.0"

const defaultPreferences: CookiePreferences = {
  essential: true,
  analytics: false,
  functional: false,
}

const CookieConsentContext = createContext<CookieConsentContextType | undefined>(undefined)

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences)
  const [hasConsented, setHasConsented] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showBanner, setShowBanner] = useState(false)

  // Load consent from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY)
      if (stored) {
        const data: ConsentData = JSON.parse(stored)
        // Check if consent version matches
        if (data.version === CONSENT_VERSION) {
          setPreferences({ ...data.preferences, essential: true })
          setHasConsented(true)
          setShowBanner(false)
        } else {
          // Version mismatch, need new consent
          setShowBanner(true)
        }
      } else {
        setShowBanner(true)
      }
    } catch {
      setShowBanner(true)
    }
    setIsLoading(false)
  }, [])

  const saveToStorage = useCallback((prefs: CookiePreferences) => {
    const data: ConsentData = {
      preferences: prefs,
      timestamp: new Date().toISOString(),
      version: CONSENT_VERSION,
    }
    localStorage.setItem(CONSENT_KEY, JSON.stringify(data))
  }, [])

  const acceptAll = useCallback(() => {
    const allAccepted: CookiePreferences = {
      essential: true,
      analytics: true,
      functional: true,
    }
    setPreferences(allAccepted)
    setHasConsented(true)
    setShowBanner(false)
    saveToStorage(allAccepted)
  }, [saveToStorage])

  const rejectNonEssential = useCallback(() => {
    const essentialOnly: CookiePreferences = {
      essential: true,
      analytics: false,
      functional: false,
    }
    setPreferences(essentialOnly)
    setHasConsented(true)
    setShowBanner(false)
    saveToStorage(essentialOnly)
  }, [saveToStorage])

  const savePreferences = useCallback(
    (prefs: Partial<CookiePreferences>) => {
      const newPrefs: CookiePreferences = {
        ...preferences,
        ...prefs,
        essential: true, // Always ensure essential is true
      }
      setPreferences(newPrefs)
      setHasConsented(true)
      setShowBanner(false)
      saveToStorage(newPrefs)
    },
    [preferences, saveToStorage],
  )

  const resetConsent = useCallback(() => {
    localStorage.removeItem(CONSENT_KEY)
    setPreferences(defaultPreferences)
    setHasConsented(false)
    setShowBanner(true)
  }, [])

  return (
    <CookieConsentContext.Provider
      value={{
        preferences,
        hasConsented,
        isLoading,
        showBanner,
        setShowBanner,
        acceptAll,
        rejectNonEssential,
        savePreferences,
        resetConsent,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  )
}

export function useCookieConsent() {
  const context = useContext(CookieConsentContext)
  if (!context) {
    throw new Error("useCookieConsent must be used within a CookieConsentProvider")
  }
  return context
}
