import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Digital Delivery Policy',
  description: 'How Alawset Limited delivers your purchased ebooks — instantly and securely.',
}

export default function DigitalDeliveryPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-medium text-accent-600">Legal</p>
        <h1 className="mt-2 text-3xl font-extrabold text-gray-900">Digital Delivery Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: May 2026</p>
      </div>

      <div className="prose prose-gray max-w-none space-y-8 text-sm leading-relaxed text-gray-600">
        <section>
          <h2 className="text-lg font-bold text-gray-900">1. How Delivery Works</h2>
          <p>
            All products sold by Alawset Limited are digital goods (ebooks). There is no physical shipment associated with any order. Upon successful completion of your payment and order confirmation, our system will automatically send an email to the address you provided at checkout. This email will contain your personalised download links for all purchased ebooks.
          </p>
          <p className="mt-3">
            Delivery emails are typically sent within 5 minutes of order confirmation. In exceptional cases — such as high order volumes or email delivery delays — this may take up to 30 minutes. If you have not received your delivery email within 30 minutes of placing your order, please check your spam, junk, or promotions folder before contacting support.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">2. File Formats</h2>
          <p>
            Every ebook purchased from Alawset Limited is delivered in two formats:
          </p>
          <ul className="mt-3 list-disc pl-6 space-y-1">
            <li><strong>PDF (Portable Document Format)</strong> — Compatible with all devices and operating systems. Ideal for reading on computers, laptops, and tablets, or for printing. Can be opened with Adobe Acrobat, Preview (macOS), or any browser.</li>
            <li><strong>EPUB (Electronic Publication)</strong> — The standard format for e-readers and mobile reading apps. Compatible with Apple Books, Google Play Books, Kobo, and most dedicated e-reader devices. Offers reflowable text that adapts to your screen size.</li>
          </ul>
          <p className="mt-3">
            Both formats are included in every delivery email at no additional cost.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">3. Download Links and Access Duration</h2>
          <p>
            Download links provided in your delivery email are personalised to your order. Each link is valid for a minimum of 30 days from the date of issue. After this period, links may expire for security reasons; however, your purchase is permanent.
          </p>
          <p className="mt-3">
            If your download links have expired and you need to access your purchased ebooks again, please contact our support team at <a href="mailto:csteam@alawset.com" className="text-accent-600 hover:underline">csteam@alawset.com</a> with your order number and the email address used at checkout. We will verify your purchase and issue fresh download links promptly.
          </p>
          <p className="mt-3">
            We strongly recommend downloading your ebooks as soon as you receive them and storing copies in a cloud storage service such as Google Drive, Dropbox, or iCloud for permanent access from any device.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">4. Technical Requirements</h2>
          <p>To access and read your purchased ebooks, you will need:</p>
          <ul className="mt-3 list-disc pl-6 space-y-1">
            <li>A device with internet access to download the files (any smartphone, tablet, laptop, or desktop computer).</li>
            <li>A PDF reader for the PDF format — available as a free app on all platforms (Adobe Acrobat Reader, Preview, Chrome, etc.).</li>
            <li>An EPUB reader for the EPUB format — available as a free app (Apple Books on iOS/macOS, Google Play Books on Android, Calibre on desktop).</li>
          </ul>
          <p className="mt-3">
            Alawset Limited does not provide technical support for third-party reading applications. If you experience difficulties opening a file, we recommend consulting the documentation of your reading application or trying a different application.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">5. Failed or Missing Deliveries</h2>
          <p>
            If your delivery email has not arrived within 30 minutes of your confirmed order, please take the following steps:
          </p>
          <ol className="mt-3 list-decimal pl-6 space-y-2">
            <li>Check your spam, junk, and promotions folders for an email from <strong>csteam@alawset.com</strong>.</li>
            <li>Verify that the email address you provided at checkout was entered correctly.</li>
            <li>Add <strong>csteam@alawset.com</strong> to your contacts and request a resend by contacting support.</li>
            <li>Contact us at <a href="mailto:csteam@alawset.com" className="text-accent-600 hover:underline">csteam@alawset.com</a> or call <a href="tel:+2348064711648" className="text-accent-600 hover:underline">+234 806 471 1648</a> with your order number.</li>
          </ol>
          <p className="mt-3">
            We will investigate and resend your delivery within one business hour during working hours.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">6. Contact Us</h2>
          <p>
            For all delivery-related enquiries, please contact our customer support team:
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
