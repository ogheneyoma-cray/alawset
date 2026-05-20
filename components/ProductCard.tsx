'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types'
import { useCart } from '@/context/CartContext'
import { useCurrency } from '@/context/CurrencyContext'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()
  const { formatPrice } = useCurrency()
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <article className="card flex flex-col overflow-hidden">
      <Link href={`/shop/${product.slug}`} className="group relative block aspect-[4/3] overflow-hidden bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute left-3 top-3 rounded-full bg-accent-600/90 px-2.5 py-1 text-xs font-semibold text-white">
          {product.category.split(' & ')[0]}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link href={`/shop/${product.slug}`} className="group">
          <h3 className="line-clamp-2 text-sm font-semibold text-gray-900 transition-colors group-hover:text-accent-600">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1.5 line-clamp-2 text-xs text-gray-500">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-lg font-bold text-accent-600">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-gray-400">{product.pages}pp · {product.format}</span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full rounded-lg py-3 text-sm font-semibold transition-all min-h-[44px] ${
              added
                ? 'bg-green-600 text-white'
                : product.inStock
                ? 'bg-accent-600 text-white hover:bg-accent-700 active:bg-accent-800'
                : 'cursor-not-allowed bg-gray-100 text-gray-400'
            }`}
          >
            {added ? '✓ Added to Cart' : product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </article>
  )
}
