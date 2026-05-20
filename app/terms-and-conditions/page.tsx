import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'The terms and conditions governing your use of the Alawset Limited website and purchase of our ebooks.',
}

export default function TermsAndConditionsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-medium text-accent-600">Legal</p>
        <h1 className="mt-2 text-3xl font-extrabold text-gray-900">Terms and Conditions</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: May 2026</p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-gray-600">
        <section>
          <h2 className="text-lg font-bold text-gray-900">1. Introduction and Acceptance</h2>
          <p>
            These Terms and Conditions (&quot;Terms&quot;) govern your access to and use of the Alawset Limited website and your purchase of digital products from us. By browsing our website or completing a purchase, you confirm that you have read, understood, and agreed to be bound by these Terms. If you do not agree to these Terms, please do not use our website or purchase our products.
          </p>
          <p className="mt-3">
            Alawset Limited (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;) reserves the right to update these Terms at any time. Changes will be posted on this page with a revised &quot;Last updated&quot; date. Continued use of our website following any changes constitutes acceptance of the updated Terms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">2. Products and Services</h2>
          <p>
            Alawset Limited sells digital ebooks in PDF and EPUB formats. All products are digital goods delivered electronically. We make every effort to ensure that product descriptions, sample content, and previews accurately represent the final product, but minor variations in formatting or content presentation may occur across different devices and reading applications.
          </p>
          <p className="mt-3">
            We reserve the right to modify, discontinue, or withdraw any product from sale at any time without prior notice. If a product is discontinued after purchase but before delivery, we will provide a full refund or a suitable alternative product at your election.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">3. Ordering and Payment</h2>
          <p>
            When you place an order on our website, you are making an offer to purchase the selected products at the prices displayed. An order is not accepted until you receive an order confirmation email from us. We reserve the right to decline any order at our discretion.
          </p>
          <p className="mt-3">
            Prices are displayed in Nigerian Naira (NGN) by default, with an optional indicative display in US Dollars (USD) at an approximate exchange rate. The Nigerian Naira price is the definitive price for all transactions. Currency conversion displays are indicative only and may not reflect current exchange rates.
          </p>
          <p className="mt-3">
            Payment must be made in full at the time of purchase. We use secure, third-party payment processors to handle all transactions. We do not store your full card details on our servers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">4. Intellectual Property and Licence</h2>
          <p>
            All ebooks sold by Alawset Limited are protected by copyright and other intellectual property laws. Upon purchase, you are granted a personal, non-exclusive, non-transferable, non-sublicensable licence to download and read the purchased ebook for your personal, non-commercial use only.
          </p>
          <p className="mt-3">
            You may not, without our express written permission:
          </p>
          <ul className="mt-3 list-disc pl-6 space-y-1">
            <li>Copy, reproduce, or duplicate any ebook in whole or in part.</li>
            <li>Share, distribute, sell, resell, or otherwise transfer any ebook to any third party.</li>
            <li>Upload any ebook to any file-sharing platform, website, or service.</li>
            <li>Modify, translate, adapt, or create derivative works from any ebook.</li>
            <li>Remove or obscure any copyright notices, watermarks, or other proprietary notices contained within an ebook.</li>
            <li>Use any ebook for commercial purposes, including teaching, training, or course delivery, without a separate commercial licence.</li>
          </ul>
          <p className="mt-3">
            Violation of these restrictions may result in termination of your licence, legal action, and claims for damages. We actively monitor for unauthorised distribution of our content.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">5. Delivery</h2>
          <p>
            Digital delivery is described in full in our Digital Delivery Policy, which forms part of these Terms. In summary: delivery is made via email within a short period of order confirmation. If you do not receive your delivery email within 30 minutes, please contact our support team.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">6. Refunds and Cancellations</h2>
          <p>
            Our refund policy is described in full in our Refunds Policy, which forms part of these Terms. Because our products are digital goods that are consumed immediately upon delivery, our ability to issue refunds is limited, but we handle each case fairly and individually. Please review our Refunds Policy before purchasing.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">7. Disclaimer of Warranties</h2>
          <p>
            Our ebooks are provided for informational and educational purposes only. The content within our ebooks represents the views and expertise of the authors at the time of writing and should not be construed as professional financial, legal, medical, or other professional advice.
          </p>
          <p className="mt-3">
            We make no warranty that our website will be uninterrupted, error-free, or free from viruses or other harmful components. We do not warrant the accuracy, completeness, or fitness for a particular purpose of any content on our website or within our ebooks, to the fullest extent permitted by applicable law.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">8. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable Nigerian law, Alawset Limited shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our website or products, even if we have been advised of the possibility of such damages. Our total liability to you for any claim arising out of or relating to these Terms or your use of our products shall not exceed the amount paid by you for the product giving rise to the claim.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">9. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Lagos State, Nigeria.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">10. Contact Us</h2>
          <p>
            For any questions regarding these Terms and Conditions, please contact us:
          </p>
          <ul className="mt-3 list-disc pl-6 space-y-1">
            <li>Email: <a href="mailto:csteam@alawset.com" className="text-accent-600 hover:underline">csteam@alawset.com</a></li>
            <li>Phone: <a href="tel:+2348064711648" className="text-accent-600 hover:underline">+234 806 471 1648</a></li>
            <li>Address: House 9, 7th Avenue, Rofo Estate, Odogunyan, Ikorodu, Lagos, Nigeria</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
