import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div>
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
                <Link href="/categories" className="text-gray-400 cursor-default pointer-events-none select-none hover:text-white">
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
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">&copy; 2026 Blog Mama. All rights reserved.</div>
      </div>
    </footer>
  );
}
