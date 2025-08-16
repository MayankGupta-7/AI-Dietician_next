export default function TermsOfService() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 text-white-800">
      <h1 className="text-4xl font-bold mb-6 text-center">Terms of Service</h1>
      <p className="mb-4">
        Welcome to <strong>DesiDiet</strong>. By accessing or using our platform,
        you agree to comply with these Terms of Service. Please read them carefully.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
      <p className="mb-4">
        By using our services, you acknowledge that you have read, understood, and
        agree to be bound by these terms. If you do not agree, please discontinue
        using our platform.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">2. Services Provided</h2>
      <p className="mb-4">
        DesiDiet provides AI-powered diet and fitness recommendations. Our suggestions
        are for informational purposes only and should not replace professional medical advice.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">3. User Responsibilities</h2>
      <ul className="list-disc list-inside space-y-2 mb-4">
        <li>Provide accurate and up-to-date information when using our chatbot.</li>
        <li>Use the service only for lawful purposes.</li>
        <li>Refrain from uploading harmful, offensive, or illegal content.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">4. Disclaimer of Warranties</h2>
      <p className="mb-4">
        Our services are provided on an as is basis. We do not guarantee that the
        recommendations will meet your health needs, and we are not responsible for
        any adverse outcomes.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">5. Limitation of Liability</h2>
      <p className="mb-4">
        DesiDiet will not be liable for any direct, indirect, incidental, or consequential
        damages arising from your use of the platform.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">6. Modifications to the Terms</h2>
      <p className="mb-4">
        We reserve the right to modify these Terms at any time. Continued use of our
        platform after changes are posted constitutes acceptance of the new terms.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">7. Contact Information</h2>
      <p className="mb-4">
        If you have any questions regarding these Terms, please contact us at{" "}
        <a href="mailto:support@desidiet.com" className="text-red-700 underline">
          support@desidiet.com
        </a>.
      </p>

      <p className="mt-8 text-sm text-gray-500">
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
  );
}
