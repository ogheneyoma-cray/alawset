import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getProductBySlug, products } from '@/data/products'
import AddToCartSection from './AddToCartSection'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug(params.slug)
  if (!product) return { title: 'Product Not Found' }
  return {
    title: product.name,
    description: product.shortDescription,
  }
}

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug)
  if (!product) notFound()

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm text-gray-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-accent-600">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-accent-600">Shop</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium line-clamp-1">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
          <span className="absolute left-4 top-4 rounded-full bg-accent-600 px-3 py-1 text-xs font-semibold text-white">
            {product.category}
          </span>
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <h1 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">{product.name}</h1>
          <p className="mt-3 text-base text-gray-500">{product.shortDescription}</p>

          {/* Meta */}
          <div className="mt-5 flex flex-wrap gap-3">
            <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-600">
              {product.pages} pages
            </span>
            <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs text-gray-600">
              {product.format}
            </span>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              product.inStock
                ? 'border-green-200 bg-green-50 text-green-700'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          {/* Add to cart section (client component) */}
          <AddToCartSection product={product} />

          {/* Guarantee */}
          <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-700">Our Guarantee</h3>
            <ul className="mt-3 space-y-2">
              {[
                'Instant delivery via email after payment',
                'PDF and EPUB formats included',
                'Lifetime access — download anytime',
                'Satisfaction guarantee — contact us if not happy',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent-600">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="mt-14">
        <h2 className="text-xl font-bold text-gray-900">About This Book</h2>
        <div className="mt-4 space-y-4">
          {product.description.split('\n\n').map((para, i) => (
            <p key={i} className="text-base leading-relaxed text-gray-600">
              {para.trim()}
            </p>
          ))}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-16">
          <h2 className="text-xl font-bold text-gray-900">You Might Also Like</h2>
          <p className="mt-1 text-sm text-gray-500">More titles in {product.category}</p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((p) => (
              <Link key={p.id} href={`/shop/${p.slug}`} className="card block overflow-hidden group">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-accent-600 line-clamp-2">{p.name}</h3>
                  <p className="mt-1 text-sm font-bold text-accent-600">${p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
