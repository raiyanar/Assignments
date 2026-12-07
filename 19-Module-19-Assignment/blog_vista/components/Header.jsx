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
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-800">
            Blog Vista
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
            <Link href="/categories" className="text-gray-600 hover:text-gray-900">
              Categories
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-gray-900">
              Contact
            </Link>

            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                //give text a dark color
                className="text-indigo-950 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled"
              />
            </form>

            {isLoggedIn ? (
              <button onClick={() => setIsLoggedIn(false)} className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                Logout
              </button>
            ) : (
              <div className="flex gap-2">
                <Link href="/login" className="text-gray-600 hover:text-gray-900 text-sm">
                  Login
                </Link>
                <Link href="/signup" className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                  Signup
                </Link>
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
            <Link href="/categories" className="block px-4 py-2 text-gray-600 hover:bg-gray-50">
              Categories
            </Link>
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
                  className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              <div className="px-4 pt-2 pb-2 space-y-2">
                <span className="block cursor-not-allowed">
                  <Link href="/login" aria-disabled="true" tabIndex={-1} className="block px-4 py-2 text-gray-600 text-sm opacity-50 pointer-events-none">
                    Login
                  </Link>
                </span>
                <span className="block cursor-not-allowed">
                  <Link href="/signup" aria-disabled="true" tabIndex={-1} className="block px-4 py-2 bg-blue-600 text-white rounded text-sm opacity-50 pointer-events-none">
                    Signup
                  </Link>
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
