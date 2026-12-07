"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function LatestBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        const res = await fetch("http://localhost:3000/api/blogs");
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

  return (
    <section className="py-16 px-4">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Latest Blogs</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {blogs.map((blog) => (
          <div key={blog._id} className="bg-white border rounded-xl shadow hover:shadow-md transition">
            <div className="relative h-48 overflow-hidden rounded-t-xl">
              {blog.imageUrl ? (
                <Image src={blog.imageUrl} alt={blog.title} fill className="object-cover" />
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">No Image</span>
                </div>
              )}
              <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded font-semibold">{blog.category}</span>
            </div>

            <div className="p-4">
              <h3 className="text-xl font-bold text-gray-900 mb-1">{blog.title}</h3>
              <p className="text-gray-600 text-sm mb-3 line-clamp-2">{blog.content}</p>

              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
