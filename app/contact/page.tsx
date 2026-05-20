'use client'

import type { Metadata } from 'next'
import { useState, FormEvent } from 'react'

const faqs = [
  {
    q: 'How do I receive my ebook after purchase?',
    a: 'Immediately after your order is confirmed, an email is sent to the address you provided at checkout. That email contains your personalised download links for every ebook in your order, in both PDF and EPUB formats. The email typically arrives within a few minutes. If it does not appear in your inbox, please check your spam or promotions folder. If you still cannot find it after 15 minutes, contact our support team and we will resend it promptly.',
  },
  {
    q: 'What formats are the ebooks available in?',
    a: 'Every ebook in our catalogue is delivered in both PDF and EPUB format. PDF works perfectly on any device and is ideal for reading on a computer or printing. EPUB is the standard format for e-readers, including Kindle (when converted), Apple Books, Kobo, and reading apps like Calibre and Adobe Digital Editions. You receive both files with every purchase at no extra cost.',
  },
  {
    q: 'Can I read the ebook on my phone or tablet?',
    a: 'Absolutely. Our ebooks are optimised for reading on all screen sizes. The PDF format can be opened with any PDF reader app, including the built-in readers on iOS and Android devices. The EPUB format can be opened with free apps such as Apple Books (on iPhone/iPad), Google Play Books (on Android), or third-party apps like Bookvari or Moon+ Reader. We recommend EPUB for the best mobile reading experience as it reflows text to fit your screen.',
  },
  {
    q: 'What is your refund policy?',
    a: 'We offer a straightforward refund policy for our digital products. If you are not satisfied with a purchase for any reason, contact our support team within 7 days of your order and explain the issue. We review every request individually and genuinely aim to resolve it to your satisfaction, whether that means a replacement, a store credit, or a full refund. Please note that refunds are generally not available if the ebook has been fully downloaded and consumed. Full details are available on our Refunds Policy page.',
  },
  {
    q: 'How long do I have access to my purchased ebooks?',
    a: 'Access to your purchased ebooks is permanent. Once you have downloaded your files, they are yours to keep indefinitely — there is no expiry date and no subscription required to continue reading. We recommend saving the download email and storing the files in a cloud storage service (such as Google Drive, Dropbox, or iCloud) so you always have a backup copy accessible from any device. If you ever lose your files, contact our support team with proof of purchase and we will provide new download links.',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({})
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const validate = () => {
    const newErrors: typeof errors = {}
    if (!form.name.trim()) newErrors.name = 'Your name is required'
    if (!form.email.trim()) {
      newErrors.email = 'Your email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address'
    }
    if (!form.message.trim()) {
      newErrors.message = 'Please enter your message'
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Get in Touch</h1>
        <p className="mt-2 text-gray-500 max-w-2xl">
          Have a question about an ebook, your order, or anything else? Our team is happy to help. You can also find answers to the most common questions in the FAQ below.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Contact form */}
        <div>
          {submitted ? (
            <div className="rounded-2xl border border-green-100 bg-green-50 p-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-green-600">
                  <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                </svg>
              </div>
              <h2 className="mt-4 text-xl font-bold text-green-900">Message Sent!</h2>
              <p className="mt-2 text-sm text-green-700">
                Thank you, {form.name.split(' ')[0]}. We have received your message and will reply to <strong>{form.email}</strong> within one business day.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }}
                className="btn-secondary mt-6"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700" htmlFor="name">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className={`input-field ${errors.name ? 'border-red-400' : ''}`}
                  placeholder="Your full name"
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700" htmlFor="email">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`input-field ${errors.email ? 'border-red-400' : ''}`}
                  placeholder="your@email.com"
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700" htmlFor="message">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`}
                  placeholder="How can we help you today?"
                />
                {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
              </div>

              <button type="submit" className="btn-primary w-full">
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Contact info */}
        <div className="space-y-6">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
            <h2 className="text-lg font-bold text-gray-900">Contact Details</h2>
            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent-100">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-accent-600">
                    <path fillRule="evenodd" d="m11.54 22.351.07.04.028.016a.76.76 0 0 0 .723 0l.028-.015.071-.041a16.975 16.975 0 0 0 1.144-.742 19.58 19.58 0 0 0 2.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 0 0-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 0 0 2.682 2.282 16.975 16.975 0 0 0 1.145.742ZM12 13.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Address</p>
                  <p className="mt-0.5 text-sm text-gray-500">
                    House 9, 7th Avenue, Rofo Estate,<br />
                    Odogunyan, Ikorodu, Lagos, Nigeria
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent-100">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-accent-600">
                    <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                    <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Email</p>
                  <a href="mailto:csteam@alawset.com" className="mt-0.5 text-sm text-accent-600 hover:underline">
                    csteam@alawset.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent-100">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-accent-600">
                    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 0 1 3-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 0 1-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 0 0 6.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 0 1 1.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 0 1-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5Z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Phone / WhatsApp</p>
                  <a href="tel:+2348064711648" className="mt-0.5 text-sm text-accent-600 hover:underline">
                    +234 806 471 1648
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent-100">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-accent-600">
                    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 0 0 0-1.5h-3.75V6Z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Business Hours</p>
                  <p className="mt-0.5 text-sm text-gray-500">Monday – Friday: 9:00 AM – 6:00 PM WAT</p>
                  <p className="text-sm text-gray-500">Saturday: 10:00 AM – 2:00 PM WAT</p>
                  <p className="text-sm text-gray-500">Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
        <p className="mt-2 text-gray-500">Answers to the questions we hear most often.</p>

        <div className="mt-8 space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-xl border border-gray-200 bg-white overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left min-h-[44px]"
                aria-expanded={openFaq === i}
              >
                <span className="text-sm font-semibold text-gray-900 pr-4">{faq.q}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`}
                >
                  <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                </svg>
              </button>
              {openFaq === i && (
                <div className="border-t border-gray-100 px-6 py-4">
                  <p className="text-sm leading-relaxed text-gray-600">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
