export default function PrivacyPolicy() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-white-800">
      <h1 className="text-4xl font-bold mb-6 text-center">Privacy Policy</h1>
      <p className="mb-4">
        At <strong>DesiDiet</strong>, we value your privacy and are committed to
        protecting your personal information. This Privacy Policy explains how
        we collect, use, and safeguard your data.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
      <ul className="list-disc list-inside space-y-2">
        <li>Personal details you provide, such as your name and email address.</li>
        <li>Health and dietary preferences you share with our chatbot.</li>
        <li>Device and usage information for improving our services.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
      <p className="mb-4">
        We use your information to provide personalized diet suggestions, improve our
        platform, and communicate with you when necessary. Your data will not be
        sold or shared with third parties without your consent, except where required by law.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">3. Data Security</h2>
      <p className="mb-4">
        We implement strong security measures to protect your data from unauthorized
        access, alteration, or disclosure. However, no method of transmission over
        the internet is 100% secure.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">4. Cookies</h2>
      <p className="mb-4">
        We use cookies to enhance your browsing experience and analyze website traffic.
        You can disable cookies in your browser settings.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">5. Your Rights</h2>
      <p className="mb-4">
        You have the right to access, update, or delete your personal information.
        To make a request, please contact us at{" "}
        <a href="mailto:support@desidiet.com" className="text-red-500 underline">
          support@desidiet.com
        </a>.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">6. Changes to This Policy</h2>
      <p className="mb-4">
        We may update this Privacy Policy from time to time. Changes will be posted
        on this page with the updated date.
      </p>

      <p className="mt-8 text-sm text-white-500">
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
  );
}
