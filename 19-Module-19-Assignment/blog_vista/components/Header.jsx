"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/blogs?q=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <header className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="group inline-flex items-center gap-3 select-none">
            {/* Custom Geometric "BV" + Spark SVG Emblem */}
            <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-tr from-blue-600 via-indigo-600 to-cyan-500 border-2 border-black shadow-[2px_2px_0px_#000000] group-hover:rotate-3 group-hover:scale-105 transition-all duration-300">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white" xmlns="http://w3.org">
                <path d="M4 6L10.5 19L15 10L12.5 5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M17.5 4L18.3 6.2L20.5 7L18.3 7.8L17.5 10L16.7 7.8L14.5 7L16.7 6.2L17.5 4Z" fill="#BAE6FD" />
              </svg>
            </span>

            {/* Fat Wordmark with Bold Black Border */}
            <span
              className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-none drop-shadow-[2px_2px_0px_#000000]"
              style={{
                WebkitTextStroke: "4px #000000",
                paintOrder: "stroke fill",
              }}>
              Blog
              <span className="text-blue-500">Vista</span>
            </span>
          </Link>

          <nav className="hidden md:flex gap-6 items-center">
            <Link href="/" className="text-gray-600 hover:text-gray-900">
              Home
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-gray-900">
              About
            </Link>
            <Link href="/blogs" className="text-gray-600 hover:text-gray-900">
              Blogs
            </Link>
            <span className="text-gray-400 cursor-not-allowed select-none">Categories</span>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900">
              Contact
            </Link>

            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="text-indigo-950 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </form>

            {isLoggedIn ? (
              <button onClick={() => setIsLoggedIn(false)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                Logout
              </button>
            ) : (
              /* Desktop: Replaced Links with non-interactive spans */
              <div className="flex items-center gap-3 select-none">
                <span className="bg-gray-600/50  px-3 py-1 text-black rounded text-sm cursor-not-allowed">Login</span>
                <span className="bg-blue-600/50 text-white px-3 py-1 rounded text-sm cursor-not-allowed">Signup</span>
              </div>
            )}
          </nav>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-600">
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link href="/" className="block px-4 py-2 text-gray-600 hover:bg-gray-50">
              Home
            </Link>
            <Link href="/about" className="block px-4 py-2 text-gray-600 hover:bg-gray-50">
              About
            </Link>
            <Link href="/blogs" className="block px-4 py-2 text-gray-600 hover:bg-gray-50">
              Blogs
            </Link>
            <span className="block px-4 py-2 text-gray-400 cursor-not-allowed select-none">Categories</span>
            <Link href="/contact" className="block px-4 py-2 text-gray-600 hover:bg-gray-50">
              Contact
            </Link>
            <div className="px-4 pt-2 pb-2">
              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded text-sm">
                  Go
                </button>
              </form>
            </div>
            {isLoggedIn ? (
              <button onClick={() => setIsLoggedIn(false)} className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50">
                Logout
              </button>
            ) : (
              /* Mobile: Replaced Links with non-interactive spans */
              <div className="px-4 pt-2 pb-2 space-y-2 select-none">
                <span className="block px-4 py-2 text-gray-400 text-sm cursor-not-allowed">Login</span>
                <span className="block px-4 py-2 bg-blue-600/50 text-white rounded text-sm cursor-not-allowed">Signup</span>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
