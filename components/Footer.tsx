export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-4">
      <div className="container mx-auto flex justify-between items-center">
        <p className="text-sm">© {new Date().getFullYear()} DesiDiet. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="/privacy-policy" className="hover:text-blue-400">Privacy Policy</a>
          <a href="/termsofservice" className="hover:text-blue-400">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
