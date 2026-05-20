import type { Metadata } from 'next'
import Link from 'next/link'
import { getFeaturedProducts } from '@/data/products'
import ProductCard from '@/components/ProductCard'

export const metadata: Metadata = {
  title: 'Alawset Limited — Premium Ebooks for Knowledge-Driven Professionals',
}

const categories = [
  { label: 'Business & Entrepreneurship', icon: '💼', desc: 'Start, grow, and scale your business.' },
  { label: 'Finance & Investing', icon: '📈', desc: 'Build wealth with proven strategies.' },
  { label: 'Technology & Programming', icon: '💻', desc: 'Stay ahead in the digital age.' },
  { label: 'Personal Development', icon: '🎯', desc: 'Unlock your full potential.' },
  { label: 'Marketing & Sales', icon: '📣', desc: 'Grow your audience and revenue.' },
  { label: 'Health & Productivity', icon: '⚡', desc: 'Perform at your very best.' },
]

export default function HomePage() {
  const featured = getFeaturedProducts()

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-accent-900 via-accent-800 to-accent-600 text-white">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${Math.random() * 300 + 50}px`,
                height: `${Math.random() * 300 + 50}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                transform: 'translate(-50%, -50%)',
                opacity: Math.random() * 0.3,
              }}
            />
          ))}
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90">
              Alawset Limited
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Knowledge That{' '}
              <span className="text-yellow-300">Transforms</span> Your Future
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/80 sm:text-xl">
              Premium ebooks on business, finance, technology, and personal development —
              written by experts, built for professionals who are serious about growth.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/shop" className="btn-primary bg-yellow-400 text-gray-900 hover:bg-yellow-300 active:bg-yellow-200 px-8 py-4 text-base">
                Browse the Collection
              </Link>
              <Link href="/contact" className="btn-secondary border-white/30 bg-white/10 text-white hover:bg-white/20 px-8 py-4 text-base">
                Get in Touch
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-white/70">
              <span className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-yellow-300">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                </svg>
                Instant digital download
              </span>
              <span className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-yellow-300">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                </svg>
                PDF & EPUB formats
              </span>
              <span className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-yellow-300">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                </svg>
                25+ expert titles
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="section-heading">Featured Titles</h2>
            <p className="mt-2 text-gray-500">Our most popular ebooks, chosen by thousands of readers.</p>
          </div>
          <Link href="/shop" className="hidden text-sm font-semibold text-accent-600 hover:text-accent-700 sm:block">
            View all titles →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link href="/shop" className="btn-ghost">
            View all titles →
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="section-heading">Browse by Category</h2>
            <p className="mt-2 text-gray-500">Find ebooks that match your current goals and interests.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                href={`/shop`}
                className="flex flex-col items-center rounded-xl border border-gray-200 bg-white p-5 text-center transition-all hover:border-accent-300 hover:shadow-md"
              >
                <span className="text-3xl">{cat.icon}</span>
                <span className="mt-2 text-xs font-semibold text-gray-800">{cat.label}</span>
                <span className="mt-1 text-xs text-gray-500 leading-snug hidden sm:block">{cat.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About / Brand intro */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-600">Our Story</span>
            <h2 className="mt-3 section-heading">Why Alawset Limited?</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-600">
              <p>
                Alawset Limited was founded on a simple but powerful belief: that access to high-quality knowledge should not be a privilege reserved for those who can afford expensive university programmes or live near world-class business schools. We exist to democratise the kind of practical, actionable knowledge that actually changes lives and builds businesses.
              </p>
              <p>
                Every ebook in our catalogue is written by practitioners — people who have actually built the businesses, managed the investments, written the code, and navigated the challenges they write about. We do not publish theory for its own sake. We publish knowledge that works in the real world, with the specificity and depth that makes implementation possible.
              </p>
              <p>
                Our focus on the African professional market means we write and curate content that acknowledges local realities — the Nigerian financial system, the African real estate landscape, the specific challenges of entrepreneurship in emerging markets — while maintaining a global standard of quality. Our readers are professionals in Lagos, Nairobi, Accra, and Johannesburg who are serious about growth and need resources that meet them where they are.
              </p>
              <p>
                Since our founding, we have delivered thousands of ebooks to readers across the continent, and we hear regularly from customers whose careers, businesses, and financial trajectories were materially changed by what they learned. That impact is what drives us to continually add titles, maintain rigorous quality standards, and keep our prices accessible to the market we serve.
              </p>
              <p>
                When you purchase from Alawset Limited, you are not just buying a document — you are investing in a curated body of knowledge assembled by a team that genuinely cares about your outcomes. Every purchase comes with our quality guarantee: if an ebook does not meet your expectations, we will make it right.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/shop" className="btn-primary">
                Start Shopping
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Our Team
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '25+', label: 'Expert Titles' },
              { value: '5,000+', label: 'Satisfied Readers' },
              { value: '6', label: 'Knowledge Categories' },
              { value: '100%', label: 'Digital Delivery' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-gray-100 bg-gray-50 p-6 text-center">
                <div className="text-3xl font-extrabold text-accent-600">{stat.value}</div>
                <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-accent-600">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 text-center text-white sm:grid-cols-3">
            <div>
              <div className="text-2xl font-bold">Instant Access</div>
              <div className="mt-1 text-sm text-accent-200">Download your ebook immediately after payment.</div>
            </div>
            <div>
              <div className="text-2xl font-bold">Secure Checkout</div>
              <div className="mt-1 text-sm text-accent-200">Your payment and personal data are fully protected.</div>
            </div>
            <div>
              <div className="text-2xl font-bold">Quality Guarantee</div>
              <div className="mt-1 text-sm text-accent-200">Not satisfied? Our support team will make it right.</div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
