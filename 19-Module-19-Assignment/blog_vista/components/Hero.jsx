import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-blue-50 py-20 px-4 text-center">
      <div className="max-w-3xl mx-auto">
        <p className="text-blue-600 font-medium text-lg mb-4 uppercase tracking-wider">Welcome to Blog Vista</p>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Explore Amazing Stories &amp; Ideas</h1>
        <Link href="/blogs" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors">
          Explore Blogs
        </Link>
      </div>
    </section>
  );
}
