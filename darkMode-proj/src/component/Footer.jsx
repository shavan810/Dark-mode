export default function Footer() {
  return (
    <footer className="bg-green-400 dark:bg-gray-800 text-gray-700 dark:text-gray-300 mt-10">
      
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-black dark:text-white">
            My App
          </h2>
          <p className="mt-3 text-sm">
            Building modern UI with React, Vite & Tailwind CSS.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold text-black dark:text-white mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-blue-500">Home</a></li>
            <li><a href="#" className="hover:text-blue-500">About</a></li>
            <li><a href="#" className="hover:text-blue-500">Contact</a></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold text-black dark:text-white mb-3">
            Follow Us
          </h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-500">Facebook</a>
            <a href="#" className="hover:text-blue-500">Twitter</a>
            <a href="#" className="hover:text-blue-500">Instagram</a>
          </div>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-gray-300 dark:border-gray-700 text-center py-4 text-sm">
        © 2026 My App. All rights reserved.
      </div>

    </footer>
  );
}