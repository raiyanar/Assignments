import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-cover bg-center bg-no-repeat py-24 md:py-32 px-4 sm:px-6 lg:px-8" style={{ backgroundImage: "url('/bg.webp')" }}>
      {/* Dark gradient overlay on the left so text remains crisp and readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-900/65 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="flex max-w-2xl flex-col items-start text-left">
          {/* 1. Floating Glass Eyebrow Pill */}
          <div className="relative mb-6 inline-flex cursor-default items-center gap-2.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 shadow-[0_0_25px_-5px_rgba(59,130,246,0.4),inset_0_1px_0_0_rgba(255,255,255,0.2)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:scale-105 hover:border-blue-400/60">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-400" />
            </span>

            <p className="bg-gradient-to-r from-blue-300 via-white to-blue-300 bg-[length:250%_100%] bg-clip-text text-xs font-semibold uppercase tracking-[0.22em] text-transparent [animation:trillion-sheen_4.5s_ease-in-out_infinite] md:text-sm">
              Welcome to Blog Mama
            </p>
          </div>

          {/* 2. Jumpy Spring-Physics Hero Headline */}
          <h1 className="mb-8 text-4xl font-bold leading-[1.12] tracking-tight text-white md:text-6xl lg:text-7xl">
            {["Explore", "Amazing"].map((word) => (
              <span
                key={word}
                className="mr-[0.26em] inline-block cursor-default transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:scale-105 hover:text-blue-100">
                {word}
              </span>
            ))}

            {/* Highlighted Hero Word with Ambient Glow + Spring Tilt */}
            <span className="relative mr-[0.26em] inline-block cursor-default transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2.5 hover:rotate-2 hover:scale-110">
              <span aria-hidden="true" className="pointer-events-none absolute -inset-2 -z-10 rounded-full bg-blue-500/30 blur-xl [animation:ambient-breathe_5s_ease-in-out_infinite]" />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-200 to-indigo-400 bg-[length:250%_100%] bg-clip-text text-transparent [animation:trillion-sheen_4.5s_ease-in-out_infinite]">
                Stories
              </span>
            </span>

            {["&", "Ideas"].map((word) => (
              <span
                key={word}
                className="mr-[0.26em] last:mr-0 inline-block cursor-default transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-2 hover:-rotate-1 hover:scale-105 hover:text-blue-100">
                {word}
              </span>
            ))}
          </h1>

          {/* 3. Orbital CTA Button */}
          <Link
            href="/blogs"
            className="group relative inline-flex items-center justify-center rounded-full p-[1.5px] transition-transform duration-300 ease-out hover:-translate-y-0.5 active:scale-[0.98]">
            {/* Ambient Breathe Underglow */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 -z-10 rounded-full bg-gradient-to-r from-blue-600/50 via-indigo-500/50 to-cyan-400/50 blur-xl [animation:ambient-breathe_5s_ease-in-out_infinite]"
            />

            {/* Orbital Spin Conic Border Ring */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
              <span className="absolute inset-[-200%] bg-[conic-gradient(from_0deg,transparent_0_280deg,#60a5fa_320deg,#ffffff_360deg)] [animation:orbital-spin_4s_linear_infinite]" />
            </span>

            {/* Inner Button Core */}
            <span className="relative flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-b from-zinc-900 to-zinc-950 px-8 py-3.5 text-base font-light tracking-wide shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-colors duration-300 group-hover:from-zinc-800 group-hover:to-zinc-950">
              {/* Emblem Sweep Diagonal Light Beam */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent [animation:emblem-sweep_4.5s_ease-in-out_infinite]"
              />

              {/* Trillion Sheen Metallic Text */}
              <span className="relative z-10 bg-gradient-to-r from-white via-blue-200 to-white bg-[length:250%_100%] bg-clip-text text-transparent [animation:trillion-sheen_4.5s_ease-in-out_infinite]">
                Explore Blogs
              </span>

              {/* Animated Arrow */}
              <svg
                className="relative z-10 h-4 w-4 text-blue-400 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
