'use client'

import React, { createContext, useContext, useState } from 'react'
import { Currency, CurrencyContextType } from '@/types'

const EXCHANGE_RATE = 1650

const CurrencyContext = createContext<CurrencyContextType | null>(null)

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('NGN')

  const convertPrice = (usdPrice: number): number => {
    if (currency === 'USD') return usdPrice
    return usdPrice * EXCHANGE_RATE
  }

  const formatPrice = (usdPrice: number): string => {
    const amount = convertPrice(usdPrice)
    if (currency === 'USD') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
      }).format(amount)
    }
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatPrice, convertPrice }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency(): CurrencyContextType {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used within a CurrencyProvider')
  return ctx
}
