// src/app/page.tsx
"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white text-gray-900 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-blue-600">CoolAir Company</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Hum provide karte hain high-performance aur energy-efficient{" "}
          <span className="text-blue-500">Air Conditioners</span> jo aapke ghar
          aur office ko thandak aur comfort dete hain.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition">
          Buy AC Now
        </button>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            Energy Efficient
          </h2>
          <p className="text-gray-600">
            Hamare AC kam bijli use karte hain aur aapke bills ko low rakhte
            hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            Powerful Cooling
          </h2>
          <p className="text-gray-600">
            Instant cooling system jo har weather mein comfort deta hai.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">
            Modern Design
          </h2>
          <p className="text-gray-600">
            Stylish aur compact design jo har room ke liye perfect hai.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} CoolAir Company. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;
