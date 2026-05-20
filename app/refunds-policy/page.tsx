import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Refunds Policy',
  description: 'Alawset Limited refund and return policy for digital ebook purchases.',
}

export default function RefundsPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-medium text-accent-600">Legal</p>
        <h1 className="mt-2 text-3xl font-extrabold text-gray-900">Refunds Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: May 2026</p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-gray-600">
        <section>
          <div className="rounded-xl border border-accent-100 bg-accent-50 p-5">
            <p className="font-semibold text-accent-900">Our Commitment</p>
            <p className="mt-1 text-accent-800">
              At Alawset Limited, we stand behind the quality of every ebook we sell. If you are not satisfied with a purchase, we want to hear from you and make it right. Our goal is always a fair outcome for our customers.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">1. General Refund Policy</h2>
          <p>
            Because our products are digital goods delivered electronically, and because the content is accessible immediately upon download, we operate a limited but fair refund policy. This is consistent with industry standards for digital products and with the Federal Competition and Consumer Protection Act (FCCPA) provisions applicable to digital goods.
          </p>
          <p className="mt-3">
            We evaluate all refund requests individually and fairly. We do not apply a blanket &quot;no refunds&quot; policy and will always seek a resolution that is reasonable given the circumstances.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">2. Eligibility for a Refund</h2>
          <p>You may be eligible for a full or partial refund in the following circumstances:</p>
          <ul className="mt-3 list-disc pl-6 space-y-2">
            <li>
              <strong>Non-delivery:</strong> You did not receive your download email within 24 hours of a confirmed order, despite checking your spam folder and following the troubleshooting steps in our Digital Delivery Policy.
            </li>
            <li>
              <strong>Corrupted or unreadable files:</strong> The downloaded files are corrupted, incomplete, or cannot be opened with any standard PDF or EPUB reader application.
            </li>
            <li>
              <strong>Significantly misrepresented content:</strong> The ebook content is materially different from what was described on the product page in a way that substantially affects its value to you.
            </li>
            <li>
              <strong>Duplicate purchase:</strong> You were accidentally charged twice for the same product.
            </li>
            <li>
              <strong>Unauthorised transaction:</strong> You have evidence that the purchase was made without your authorisation.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">3. Refund Timeframe</h2>
          <p>
            Refund requests must be submitted within <strong>7 calendar days</strong> of your order date. Requests submitted after this period will generally not be accepted unless there are exceptional circumstances at our discretion (for example, a billing dispute that was not immediately apparent).
          </p>
          <p className="mt-3">
            To request a refund, you must contact us before the 7-day window closes. Refund requests are not accepted via social media or informal channels — they must be submitted to <a href="mailto:csteam@alawset.com" className="text-accent-600 hover:underline">csteam@alawset.com</a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">4. Situations Where Refunds Are Not Available</h2>
          <p>We generally cannot process refunds in the following situations:</p>
          <ul className="mt-3 list-disc pl-6 space-y-2">
            <li>You have downloaded and read the ebook and changed your mind about the content (buyer&apos;s remorse).</li>
            <li>The ebook did not meet expectations that were not described on the product page.</li>
            <li>You purchased the wrong ebook accidentally — though in this case we may offer a credit or exchange at our discretion.</li>
            <li>More than 7 days have passed since your order date.</li>
            <li>You have shared or redistributed the ebook in violation of our Terms and Conditions.</li>
            <li>Technical issues on your device or reading application — these are outside our control, and we recommend trying a different application.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">5. How to Request a Refund</h2>
          <p>To submit a refund request, email <a href="mailto:csteam@alawset.com" className="text-accent-600 hover:underline">csteam@alawset.com</a> with the subject line &quot;Refund Request — [Your Order Number]&quot; and include the following information:</p>
          <ul className="mt-3 list-disc pl-6 space-y-1">
            <li>Your full name as provided at checkout</li>
            <li>Your order number (found in your confirmation email)</li>
            <li>The email address used to place the order</li>
            <li>The specific ebook(s) you are requesting a refund for</li>
            <li>The reason for your refund request, with as much detail as possible</li>
          </ul>
          <p className="mt-3">
            We will acknowledge your request within one business day and aim to provide a resolution within 3 business days.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">6. Refund Processing</h2>
          <p>
            Approved refunds will be processed to the original payment method used at checkout within 5–10 business days, depending on your payment provider. We will notify you by email when the refund has been issued.
          </p>
          <p className="mt-3">
            In some cases, at our discretion, we may offer a store credit or a replacement product instead of a monetary refund, particularly where the issue was a technical problem with a specific file that we can correct.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">7. Exchanges</h2>
          <p>
            If you purchased the wrong ebook by mistake, we may offer an exchange for another ebook of equal or lesser value at our discretion. Please contact our support team within 7 days of purchase to discuss an exchange. Exchanges for products of greater value will require payment of the difference.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">8. Contact Us</h2>
          <p>
            For refund requests and related enquiries:
          </p>
          <ul className="mt-3 list-disc pl-6 space-y-1">
            <li>Email: <a href="mailto:csteam@alawset.com" className="text-accent-600 hover:underline">csteam@alawset.com</a></li>
            <li>Phone: <a href="tel:+2348064711648" className="text-accent-600 hover:underline">+234 806 471 1648</a></li>
            <li>Hours: Monday–Friday, 9:00 AM – 6:00 PM WAT</li>
          </ul>
          <p className="mt-4">
            You can also reach us through our <Link href="/contact" className="text-accent-600 hover:underline">Contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  )
}
