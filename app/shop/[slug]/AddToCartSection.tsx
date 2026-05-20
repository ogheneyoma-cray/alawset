'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Product } from '@/types'
import { useCart } from '@/context/CartContext'
import { useCurrency } from '@/context/CurrencyContext'

export default function AddToCartSection({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()
  const { formatPrice } = useCurrency()

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="mt-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="text-3xl font-extrabold text-accent-600">{formatPrice(product.price)}</span>
        <span className="text-sm text-gray-400 line-through">{formatPrice(product.price * 1.2)}</span>
        <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">Save 17%</span>
      </div>

      <div className="flex items-center gap-3">
        {/* Quantity selector */}
        <div className="flex items-center rounded-lg border border-gray-300">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="flex h-11 w-11 items-center justify-center text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900 rounded-l-lg"
            aria-label="Decrease quantity"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path fillRule="evenodd" d="M4 10a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H4.75A.75.75 0 0 1 4 10Z" clipRule="evenodd" />
            </svg>
          </button>
          <span className="w-10 text-center text-sm font-semibold text-gray-900">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="flex h-11 w-11 items-center justify-center text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900 rounded-r-lg"
            aria-label="Increase quantity"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
            </svg>
          </button>
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAdd}
          disabled={!product.inStock}
          className={`flex-1 rounded-lg py-3 text-sm font-semibold transition-all min-h-[44px] ${
            added
              ? 'bg-green-600 text-white'
              : product.inStock
              ? 'bg-accent-600 text-white hover:bg-accent-700'
              : 'cursor-not-allowed bg-gray-100 text-gray-400'
          }`}
        >
          {added ? '✓ Added to Cart!' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>

      {added && (
        <div className="mt-3 flex items-center justify-between rounded-lg bg-green-50 px-4 py-3">
          <span className="text-sm text-green-700">Item added to your cart.</span>
          <Link href="/cart" className="text-sm font-semibold text-green-700 underline hover:no-underline">
            View Cart →
          </Link>
        </div>
      )}
    </div>
  )
}
