'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface OrderData {
  orderNumber: string
  customerName: string
  customerEmail: string
  total: number
  itemCount: number
}

export default function OrderConfirmationPage() {
  const [order, setOrder] = useState<OrderData | null>(null)

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('alawset-order')
      if (stored) {
        setOrder(JSON.parse(stored))
        sessionStorage.removeItem('alawset-order')
      }
    } catch {
      // ignore
    }
  }, [])

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-sm">
        {/* Success icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-10 w-10 text-green-600">
            <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
          </svg>
        </div>

        <h1 className="mt-6 text-3xl font-extrabold text-gray-900">Order Confirmed!</h1>
        <p className="mt-3 text-base text-gray-500">
          Thank you{order?.customerName ? `, ${order.customerName.split(' ')[0]}` : ''}! Your order has been received and is being processed.
        </p>

        {order && (
          <div className="mt-8 rounded-xl bg-gray-50 p-6 text-left">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Order Number</span>
                <span className="font-mono text-sm font-bold text-accent-600">{order.orderNumber}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Email</span>
                <span className="text-sm font-medium text-gray-900">{order.customerEmail}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Items</span>
                <span className="text-sm font-medium text-gray-900">{order.itemCount} {order.itemCount === 1 ? 'ebook' : 'ebooks'}</span>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 rounded-xl border border-accent-100 bg-accent-50 p-5 text-left">
          <h2 className="text-sm font-bold text-accent-900">What happens next?</h2>
          <ul className="mt-3 space-y-2.5">
            {[
              `A confirmation email has been sent to ${order?.customerEmail ?? 'your email address'}.`,
              'Your download links for all purchased ebooks will be included in that email.',
              'Each ebook is available in both PDF and EPUB format.',
              'You have lifetime access — save the email and download again anytime.',
              'Questions? Email us at csteam@alawset.com or call +234 806 471 1648.',
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-accent-800">
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link href="/shop" className="btn-primary">
            Continue Shopping
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Support
          </Link>
        </div>

        <p className="mt-6 text-xs text-gray-400">
          Please keep your order number <strong>{order?.orderNumber}</strong> for your records.
        </p>
      </div>
    </div>
  )
}
