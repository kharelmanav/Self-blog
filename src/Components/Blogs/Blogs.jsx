import React from "react";
import { Link } from "react-router-dom";

export default function Blogs() {
  return (
    <section className="bg-blue-500 m-[10px] rounded-xl p-[20px] min-h-screen text-white">
      <h1 className="text-4xl font-bold mb-6 text-center">Latest Blog Posts</h1>

      <div className="flex flex-col gap-6 max-w-3xl mx-auto">
        <Link to="/blog/1">
          <article className="bg-blue-600 rounded-lg p-4 shadow-md hover:bg-blue-700 transition cursor-pointer">
            <h2 className="text-2xl font-semibold mb-2">Understanding React Router v6</h2>
            <p className="text-white/90">
              A quick guide to the new features and usage of React Router v6.
            </p>
          </article>
        </Link>

        <Link to="/blog/2">
          <article className="bg-blue-600 rounded-lg p-4 shadow-md hover:bg-blue-700 transition cursor-pointer">
            <h2 className="text-2xl font-semibold mb-2">Getting Started with Tailwind CSS</h2>
            <p className="text-white/90">
              Learn how to quickly style your React apps using Tailwind CSS utility classes.
            </p>
          </article>
        </Link>

        <Link to="/blog/3">
          <article className="bg-blue-600 rounded-lg p-4 shadow-md hover:bg-blue-700 transition cursor-pointer">
            <h2 className="text-2xl font-semibold mb-2">JavaScript ES2025 Features to Watch</h2>
            <p className="text-white/90">
              An overview of upcoming JavaScript features and how they will impact development.
            </p>
          </article>
        </Link>
      </div>
    </section>
  );
}
