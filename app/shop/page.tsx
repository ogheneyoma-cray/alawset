'use client'

import { useState, useMemo } from 'react'
import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard'
import { Category } from '@/types'

const ALL = 'All Categories'

const categoryList: (Category | typeof ALL)[] = [
  ALL,
  'Business & Entrepreneurship',
  'Finance & Investing',
  'Technology & Programming',
  'Personal Development',
  'Marketing & Sales',
  'Health & Productivity',
]

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState<string>(ALL)
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    let list = products

    if (activeCategory !== ALL) {
      list = list.filter((p) => p.category === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price)
    }

    return list
  }, [activeCategory, sortBy, searchQuery])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Ebook Collection</h1>
        <p className="mt-2 text-gray-500">
          {products.length} expertly curated titles across 6 categories. Find the knowledge you need to level up.
        </p>
      </div>

      {/* Search + Sort bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <input
            type="search"
            placeholder="Search titles, topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          className="input-field sm:w-44"
        >
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* Category filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categoryList.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors min-h-[44px] ${
              activeCategory === cat
                ? 'border-accent-600 bg-accent-600 text-white'
                : 'border-gray-200 bg-white text-gray-600 hover:border-accent-300 hover:text-accent-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="mb-5 text-sm text-gray-500">
        Showing {filtered.length} {filtered.length === 1 ? 'title' : 'titles'}
        {activeCategory !== ALL && ` in ${activeCategory}`}
        {searchQuery && ` matching "${searchQuery}"`}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-20 text-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-16 w-16 text-gray-300">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
          <h3 className="mt-4 text-lg font-semibold text-gray-900">No titles found</h3>
          <p className="mt-1 text-gray-500">Try adjusting your search or category filter.</p>
          <button
            onClick={() => { setSearchQuery(''); setActiveCategory(ALL) }}
            className="btn-ghost mt-4"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
