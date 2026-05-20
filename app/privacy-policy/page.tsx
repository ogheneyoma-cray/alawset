import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Alawset Limited collects, uses, and protects your personal data.',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="text-sm font-medium text-accent-600">Legal</p>
        <h1 className="mt-2 text-3xl font-extrabold text-gray-900">Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated: May 2026</p>
      </div>

      <div className="space-y-8 text-sm leading-relaxed text-gray-600">
        <section>
          <h2 className="text-lg font-bold text-gray-900">1. Who We Are</h2>
          <p>
            Alawset Limited (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is a digital publishing company registered in Nigeria, with its principal place of business at House 9, 7th Avenue, Rofo Estate, Odogunyan, Ikorodu, Lagos. We operate the website at alawset.com and sell digital ebooks through this platform.
          </p>
          <p className="mt-3">
            This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit our website or make a purchase. By using our site, you consent to the practices described in this policy.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">2. Information We Collect</h2>
          <p>We collect the following categories of personal information:</p>
          <ul className="mt-3 list-disc pl-6 space-y-2">
            <li><strong>Identity data:</strong> First name, last name.</li>
            <li><strong>Contact data:</strong> Email address, phone number, billing address.</li>
            <li><strong>Transaction data:</strong> Details of products purchased, order history, payment confirmation references.</li>
            <li><strong>Technical data:</strong> IP address, browser type and version, time zone setting, browser plug-in types, operating system and platform.</li>
            <li><strong>Usage data:</strong> Information about how you use our website, including pages visited and products viewed.</li>
            <li><strong>Communication data:</strong> Messages and enquiries you submit through our contact form.</li>
          </ul>
          <p className="mt-3">
            We do not collect sensitive personal data such as health information, political opinions, or financial account details beyond what is required to process your payment through our payment processor.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">3. How We Use Your Information</h2>
          <p>We use your personal information for the following purposes:</p>
          <ul className="mt-3 list-disc pl-6 space-y-2">
            <li>To process and fulfil your orders, including sending download links for purchased ebooks.</li>
            <li>To send order confirmations, receipts, and important account-related communications.</li>
            <li>To respond to your enquiries and provide customer support.</li>
            <li>To improve our website, products, and services based on usage patterns.</li>
            <li>To send marketing communications about new titles, promotions, and offers (only where you have consented or we have a legitimate interest, and only where permitted by applicable law).</li>
            <li>To comply with legal obligations and enforce our terms and policies.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">4. Legal Basis for Processing</h2>
          <p>We process your personal data on the following legal bases:</p>
          <ul className="mt-3 list-disc pl-6 space-y-2">
            <li><strong>Contract performance:</strong> Processing necessary to fulfil your purchase orders.</li>
            <li><strong>Legitimate interests:</strong> To improve our services, prevent fraud, and maintain website security.</li>
            <li><strong>Consent:</strong> For marketing communications where you have opted in.</li>
            <li><strong>Legal obligation:</strong> Where we are required to retain records by Nigerian law.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">5. Data Sharing and Disclosure</h2>
          <p>We do not sell your personal information. We may share your information with:</p>
          <ul className="mt-3 list-disc pl-6 space-y-2">
            <li><strong>Payment processors:</strong> To securely process your transactions. These parties are bound by their own privacy policies and security standards.</li>
            <li><strong>Email service providers:</strong> To send transactional emails including order confirmations and download links.</li>
            <li><strong>Analytics providers:</strong> To understand website usage patterns (data is anonymised where possible).</li>
            <li><strong>Legal authorities:</strong> Where required by applicable law, court order, or government regulation.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">6. Data Retention</h2>
          <p>
            We retain your personal data for as long as necessary to fulfil the purposes described in this policy, including for the purposes of satisfying any legal, accounting, or reporting requirements. Transaction records are retained for a minimum of 6 years in accordance with Nigerian tax and commercial law requirements.
          </p>
          <p className="mt-3">
            If you request deletion of your account or personal data, we will delete or anonymise your information within 30 days, except where retention is required by law or where we have a legitimate ongoing interest (such as an unresolved dispute).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">7. Your Rights</h2>
          <p>You have the following rights regarding your personal data:</p>
          <ul className="mt-3 list-disc pl-6 space-y-2">
            <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
            <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data.</li>
            <li><strong>Deletion:</strong> Request deletion of your personal data, subject to legal retention requirements.</li>
            <li><strong>Objection:</strong> Object to processing based on legitimate interests.</li>
            <li><strong>Portability:</strong> Request transfer of your data in a structured, machine-readable format.</li>
            <li><strong>Withdrawal of consent:</strong> Withdraw any consent you have given at any time.</li>
          </ul>
          <p className="mt-3">
            To exercise any of these rights, contact us at <a href="mailto:csteam@alawset.com" className="text-accent-600 hover:underline">csteam@alawset.com</a>.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">8. Cookies and Tracking</h2>
          <p>
            Our website uses cookies — small text files placed on your device — to improve functionality and understand how visitors use our site. Essential cookies are necessary for the website to function and cannot be disabled. Analytics cookies help us understand site usage and are only set with your consent.
          </p>
          <p className="mt-3">
            You can manage or disable cookies through your browser settings at any time. Disabling certain cookies may affect the functionality of our website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">9. Security</h2>
          <p>
            We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, disclosure, alteration, or destruction. These measures include encryption of data in transit (HTTPS/TLS), secure server environments, and restricted access controls.
          </p>
          <p className="mt-3">
            However, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security but are committed to using reasonable and appropriate measures to protect your information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">10. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. When we do, we will revise the &quot;Last updated&quot; date at the top of the page. For significant changes, we may provide additional notice via email or a prominent notice on our website. We encourage you to review this policy periodically.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900">11. Contact Us</h2>
          <p>
            If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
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
