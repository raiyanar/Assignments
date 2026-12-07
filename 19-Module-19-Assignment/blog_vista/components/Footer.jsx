import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
            <Link href="/" className="group inline-flex items-center gap-3 select-none">
              {/* Custom Geometric "BV" + Spark SVG Emblem */}
              <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-linear-to-tr from-blue-600 via-indigo-600 to-cyan-500 border-2 border-black shadow-[3px_3px_0px_#000000] group-hover:rotate-3 group-hover:scale-105 transition-all duration-300">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white" xmlns="http://w3.org">
                  <path d="M4 6L10.5 19L15 10L12.5 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M17.5 4L18.3 6.2L20.5 7L18.3 7.8L17.5 10L16.7 7.8L14.5 7L16.7 6.2L17.5 4Z" fill="#38BDF8" />
                </svg>
              </span>

              {/* Fat Wordmark with Bold Black Border */}
              <span
                className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-none drop-shadow-[2px_3px_0px_#000000]"
                style={{
                  WebkitTextStroke: "4px #000000",
                  paintOrder: "stroke fill",
                }}>
                Blog
                <span className="text-blue-400">Vista</span>
              </span>
            </Link>

            <p className="mt-4 text-gray-400 text-sm">Explore amazing stories and ideas on our blog platform.</p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-gray-400 hover:text-white">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-gray-400 hover:text-white">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                Instagram
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">&copy; 2026 Blog Vista. All rights reserved.</div>
      </div>
    </footer>
  );
}
