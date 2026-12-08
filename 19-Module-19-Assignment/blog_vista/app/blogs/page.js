"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const params = new URLSearchParams(window.location.search);
        const q = params.get("q") || "";

        const url = q ? `/api/blogs/search?q=${encodeURIComponent(q)}` : "/api/blogs";

        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch blogs");
        const data = await res.json();
        setBlogs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  if (loading) return <p className="text-center py-10">Loading blogs...</p>;
  if (error) return <p className="text-center text-red-500 py-10">{error}</p>;

  const q = new URLSearchParams(window.location.search).get("q") || "";

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">{q ? `Search results for "${q}"` : "All Blogs"}</h1>

        {blogs.length === 0 ? (
          <p className="text-gray-600 text-center py-20">No blogs found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((blog) => (
              <article
                key={blog._id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-2 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-zinc-300/90 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)]">
                {/* Image Container with Inset Framing */}
                <div className="relative h-52 w-full overflow-hidden rounded-xl bg-zinc-100">
                  {blog.imageUrl ? (
                    <Image src={blog.imageUrl} alt={blog.title} fill className="object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] bg-size-[16px_16px]">
                      <span className="rounded-md bg-white/80 px-2.5 py-1 text-xs font-medium text-zinc-400 backdrop-blur-sm">No Preview</span>
                    </div>
                  )}

                  {/* Subtle Bottom Gradient for Depth */}
                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  {/* Frosted Glass Category Pill */}
                  <span className="absolute top-3 left-3 inline-flex items-center rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[11px] font-medium tracking-wide text-white backdrop-blur-md">
                    {blog.category}
                  </span>
                </div>

                {/* Content Area */}
                <div className="flex flex-1 flex-col justify-between px-3 pt-4 pb-2">
                  <div>
                    <h3 className="mb-2 line-clamp-2 text-lg font-semibold tracking-tight text-zinc-900 transition-colors duration-200 group-hover:text-blue-600">{blog.title}</h3>
                    <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-zinc-500">{blog.content}</p>
                  </div>

                  {/* Footer with Subtle Divider & Animated Arrow */}
                  <div className="flex items-center justify-between border-t border-zinc-100 pt-3 text-xs font-medium text-zinc-400">
                    <time dateTime={new Date(blog.createdAt).toISOString()}>
                      {new Date(blog.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>

                    <span className="inline-flex items-center gap-1 text-zinc-900 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 -translate-x-2">
                      Read
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
