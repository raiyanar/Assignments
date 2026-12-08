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
    <header className="bg-white border-b sticky top-0 z-50 border-b-blue-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="group relative inline-flex items-center gap-3.5 rounded-2xl p-px overflow-hidden select-none shadow-[0_4px_20px_-4px_rgba(37,99,235,0.18)] transition-transform duration-500 ease-out hover:scale-[1.02]">
            {/* 1. Continuous Orbital Light Beam (Border Background Animation) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-[-150%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_280deg,#38bdf8_320deg,#2563eb_345deg,transparent_360deg)] animate-[orbital-spin_5s_linear_infinite]"
            />

            {/* 2. Frosted Dual-Surface Capsule (Adapts to White & Black Backgrounds) */}
            <span className="relative flex items-center gap-3.5 rounded-[15px] bg-zinc-500/8 backdrop-blur-xl px-3.5 py-2 ring-1 ring-inset ring-zinc-500/20 overflow-hidden">
              {/* 3. Ambient Breathing Aurora Mesh Behind Logo */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 bg-[radial-gradient(circle_at_30%_50%,rgba(56,189,248,0.16),transparent_60%),radial-gradient(circle_at_80%_50%,rgba(99,102,241,0.16),transparent_60%)] animate-[ambient-breathe_7s_ease-in-out_infinite]"
              />

              {/* Trillion-Dollar Emblem: Obsidian Titanium with Specular Sweep */}
              <span className="relative z-10 flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-linear-to-b from-zinc-800 to-zinc-950 ring-1 ring-inset ring-white/15 shadow-[0_2px_10px_rgba(0,0,0,0.25)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent animate-[emblem-sweep_6s_ease-in-out_infinite]"
                />
                <svg viewBox="0 0 24 24" fill="none" className="relative z-10 w-4.5 h-4.5 text-white" xmlns="http://w3.org">
                  <path d="M4 6L10.5 19L15 10L12.5 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M17.5 4L18.3 6.2L20.5 7L18.3 7.8L17.5 10L16.7 7.8L14.5 7L16.7 6.2L17.5 4Z" className="fill-sky-300" />
                </svg>
              </span>

              {/* Architectural Wordmark: Anodized Platinum & Cobalt Light Sweep */}
              <span className="relative z-10 text-2xl sm:text-3xl tracking-[-0.035em] leading-none inline-flex items-baseline pr-1">
                <span className="font-bold bg-[linear-gradient(110deg,#52525b,42%,#a1a1aa,50%,#52525b,58%,#52525b)] bg-size-[250%_100%] bg-clip-text text-transparent animate-[trillion-sheen_6s_ease-in-out_infinite]">
                  Blog
                </span>
                <span className="font-medium bg-[linear-gradient(110deg,#2563eb,42%,#7dd3fc,50%,#2563eb,58%,#2563eb)] bg-size-[250%_100%] bg-clip-text text-transparent animate-[trillion-sheen_6s_ease-in-out_infinite]">
                  Mama
                </span>
              </span>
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
            <span className="text-gray-600 cursor-default pointer-events-none select-none">Categories</span>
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
                <span className="bg-gray-600  px-3 py-1 text-white rounded text-sm cursor-default pointer-events-none select-none">Login</span>
                <span className="bg-blue-600 text-white px-3 py-1 rounded text-sm cursor-default pointer-events-none select-none">Signup</span>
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
            <span className="block px-4 py-2 text-gray-600 cursor-default pointer-events-none select-none">Categories</span>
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
                <span className="block px-4 py-2 text-black  bg-blue-400 rounded text-sm  cursor-default pointer-events-none select-none">Login</span>
                <span className="block px-4 py-2 bg-blue-600 text-white rounded text-sm  cursor-default pointer-events-none select-none">Signup</span>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
