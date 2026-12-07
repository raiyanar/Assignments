import { Suspense } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export const instant = false;

async function CategoriesContent() {
  const res = await fetch("http://localhost:3000/api/blogs", {
    next: { revalidate: 60 },
  });
  const blogs = await res.json();

  // Get unique categories
  const categories = [...new Set(blogs.map((blog) => blog.category))];

  return categories.length === 0 ? (
    <p className="text-gray-600 text-center py-20">No categories found.</p>
  ) : (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {categories.map((category) => (
        <li key={category} className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:bg-blue-50 hover:border-blue-200 transition-colors cursor-pointer">
          <h3 className="text-xl font-semibold text-gray-800">{category}</h3>
        </li>
      ))}
    </ul>
  );
}

export default function CategoriesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Categories</h1>

        <Suspense fallback={<p className="text-gray-600 text-center py-20">Loading...</p>}>
          <CategoriesContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
