"use client"

import { createContext, useCallback, useContext, useMemo } from "react"

import { BASE_CURRENCY, formatMoney, type Rates } from "@/lib/currency"
import { translate, type TranslationKey } from "@/lib/i18n"

type Money = {
  /** Formatted Nigerian Naira price, e.g. "₦185,000". */
  text: string
  /** Always false — store settles and displays strictly in NGN. */
  converted: boolean
  /** Exact naira figure. */
  baseText: string
}

interface LocaleContextValue {
  locale: string
  language: string
  currency: string
  rates: Rates | null
  ready: boolean
  setLanguage: (language: string) => void
  setCurrency: (currency: string) => void
  t: (key: TranslationKey, values?: Record<string, string | number>) => string
  money: (amountNgn: number) => Money
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

const NOOP = () => {}

/**
 * Locked to Nigerian Naira (₦ NGN) and English (en-NG) for Lilish Beauty Empire
 * in Port Harcourt / Nigeria. No multi-currency switching or external FX lookups.
 */
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const t = useCallback(
    (key: TranslationKey, values?: Record<string, string | number>) =>
      translate("en", key, values),
    []
  )

  const money = useCallback((amountNgn: number): Money => {
    const formatted = formatMoney({
      amountNgn,
      currency: BASE_CURRENCY,
      rates: null,
      locale: "en-NG"
    })
    return {
      text: formatted.text,
      converted: false,
      baseText: formatted.text
    }
  }, [])

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale: "en-NG",
      language: "en",
      currency: BASE_CURRENCY,
      rates: null,
      ready: true,
      setLanguage: NOOP,
      setCurrency: NOOP,
      t,
      money
    }),
    [money, t]
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) {
    throw new Error("useLocale must be used within LocaleProvider")
  }
  return value
}
