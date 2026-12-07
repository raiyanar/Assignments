import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-cover bg-center bg-no-repeat py-24 md:py-32 px-4 sm:px-6 lg:px-8" style={{ backgroundImage: "url('/heroback.avif')" }}>
      {/* Dark gradient overlay on the left so text remains crisp and readable */}
      <div className="absolute inset-0 bg-linear-to-r from-gray-950/85 via-gray-900/60 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="max-w-2xl text-left">
          <p className="text-blue-400 font-semibold text-base md:text-lg mb-4 uppercase tracking-wider">Welcome to Blog Vista</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">Explore Amazing Stories &amp; Ideas</h1>
          <Link href="/blogs" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg">
            Explore Blogs
          </Link>
        </div>
      </div>
    </section>
  );
}
