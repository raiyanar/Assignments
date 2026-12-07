"use client";

import { useState } from "react";

export default function Subscription() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:3000/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Subscription failed");
        return;
      }

      setMessage(data.message || "Subscribed successfully!");
      setEmail("");
    } catch (err) {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="bg-indigo-700 text-black py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6 text-white">Subscribe to our newsletter</h2>
        <p className="text-white mb-8">Get the latest blogs delivered to your inbox.</p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-80 bg-white text-gray-500"
            required
          />
          <button type="submit" disabled={loading} className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors">
            {loading ? "Subscribing..." : "Subscribe"}
          </button>
        </form>

        {message && <p className={`mt-6 text-lg font-medium ${message.includes("successfully") ? "text-green-400" : "text-red-400"}`}>{message}</p>}
      </div>
    </section>
  );
}
