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
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Connect</h3>

            <div className="flex items-center gap-3">
              {/* Facebook — Signature Blue (#1877F2) */}
              <a
                href="#"
                aria-label="Facebook"
                className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/3 text-zinc-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#1877F2]/50 hover:bg-[#1877F2]/15 hover:text-[#1877F2] hover:shadow-[0_10px_25px_-5px_rgba(24,119,242,0.4)]">
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              {/* X (Twitter) — Crisp Pure White & Silver Glow */}
              <a
                href="#"
                aria-label="X (Twitter)"
                className="group relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/3 text-zinc-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15 hover:text-white hover:shadow-[0_10px_25px_-5px_rgba(255,255,255,0.25)]">
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Instagram — Pink/Magenta/Amber Gradient Glow */}
              <a
                href="#"
                aria-label="Instagram"
                className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/3 text-zinc-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E1306C]/50 hover:text-white hover:shadow-[0_10px_25px_-5px_rgba(225,48,108,0.45)]">
                {/* Subtle Instagram Gradient Fill on Hover */}
                <span className="pointer-events-none absolute inset-0 bg-linear-to-tr from-[#F58529]/25 via-[#DD2A7B]/25 to-[#8134AF]/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <svg
                  className="relative z-10 h-4 w-4 transition-all duration-300 group-hover:scale-110 group-hover:text-[#F77737]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.75}
                  viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">&copy; 2026 Blog Mama. All rights reserved.</div>
      </div>
    </footer>
  );
}
