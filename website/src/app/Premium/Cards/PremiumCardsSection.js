"use client";
import React from "react";


export default function PremiumCardsSection() {
  return (
    <section className="bg-black text-white py-16 px-6 mb-20">
      <div className="max-w-7xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          All Premium plans include
        </h2>
        <ul className="text-gray-300 text-base md:text-lg mb-12 space-y-2">
          <li>✓ Ad-free music listening</li>
          <li>✓ Download to listen offline</li>
          <li>✓ Play songs in any order</li>
          <li>✓ High audio quality</li>
          <li>✓ Listen with friends in real time</li>
          <li>✓ Organize listening queue</li>
          <li>✓ K-Pop listening parties</li>
        </ul>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center">
          {/* Individual Plan */}
          <div className="bg-[#121212] rounded-2xl p-6 text-left shadow-lg hover:scale-105 transition-transform duration-300">
            <div className="bg-pink-300 text-black text-sm font-semibold px-3 py-1 rounded-md inline-block mb-4">
              ₱169 for 2 months
            </div>
            <h3 className="text-2xl font-bold mb-1">Individual</h3>
            <p className="text-gray-400 mb-4">
              ₱169 for 2 months • ₱169 / month after
            </p>
            <ul className="text-gray-300 text-sm space-y-2 mb-6">
              <li>• 1 Premium account</li>
              <li>• Cancel anytime</li>
              <li>• Subscribe or one-time payment</li>
            </ul>
            <div className="space-y-3">
              <button className="w-full bg-pink-400 hover:bg-pink-300 text-black font-semibold py-3 rounded-full transition">
                Try 2 months for ₱169
              </button>
              <button className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 rounded-full transition">
                One-time payment
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              ₱169 for 2 months, then ₱169 per month after. Offer only available
              if you haven’t tried Premium before. Terms apply.
            </p>
          </div>

          {/* Student Plan */}
          <div className="bg-[#121212] rounded-2xl p-6 text-left shadow-lg hover:scale-105 transition-transform duration-300">
            <div className="bg-purple-200 text-black text-sm font-semibold px-3 py-1 rounded-md inline-block mb-4">
              ₱85 for 2 months
            </div>
            <h3 className="text-2xl font-bold mb-1">Student</h3>
            <p className="text-gray-400 mb-4">
              ₱85 for 2 months • ₱85 / month after
            </p>
            <ul className="text-gray-300 text-sm space-y-2 mb-6">
              <li>• 1 verified Premium account</li>
              <li>• Discount for eligible students</li>
              <li>• Cancel anytime</li>
              <li>• Subscribe or one-time payment</li>
            </ul>
            <div className="space-y-3">
              <button className="w-full bg-purple-300 hover:bg-purple-200 text-black font-semibold py-3 rounded-full transition">
                Try 2 months for ₱85
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              ₱85 for 2 months, then ₱85 per month after. Offer reserved for
              students enrolled in an eligible accredited institution of higher
              education. Terms apply.
            </p>
          </div>

          {/* Duo Plan */}
          <div className="bg-[#121212] rounded-2xl p-6 text-left shadow-lg hover:scale-105 transition-transform duration-300">
            <div className="bg-yellow-400 text-black text-sm font-semibold px-3 py-1 rounded-md inline-block mb-4">
              ₱229 for 2 months
            </div>
            <h3 className="text-2xl font-bold mb-1">Duo</h3>
            <p className="text-gray-400 mb-4">
              ₱229 for 2 months • ₱229 / month after
            </p>
            <ul className="text-gray-300 text-sm space-y-2 mb-6">
              <li>• 2 Premium accounts</li>
              <li>• Cancel anytime</li>
            </ul>
            <div className="space-y-3">
              <button className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-3 rounded-full transition">
                Try 2 months for ₱229
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              ₱229 for 2 months, then ₱229 per month after. Offer only available
              if you haven’t tried Premium before. Terms apply.
            </p>
          </div>

          {/* Family Plan */}
          <div className="bg-[#121212] rounded-2xl p-6 text-left shadow-lg hover:scale-105 transition-transform duration-300">
            <div className="bg-blue-200 text-black text-sm font-semibold px-3 py-1 rounded-md inline-block mb-4">
              ₱279 for 2 months
            </div>
            <h3 className="text-2xl font-bold mb-1">Family</h3>
            <p className="text-gray-400 mb-4">
              ₱279 for 2 months • ₱279 / month after
            </p>
            <ul className="text-gray-300 text-sm space-y-2 mb-6">
              <li>• Up to 6 Premium accounts</li>
              <li>• Control content marked as explicit</li>
              <li>• Cancel anytime</li>
            </ul>
            <div className="space-y-3">
              <button className="w-full bg-blue-300 hover:bg-blue-200 text-black font-semibold py-3 rounded-full transition">
                Try 2 months for ₱279
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              ₱279 for 2 months, then ₱279 per month after. Offer only available
              if you haven’t tried Premium before. For family members residing
              at the same address. Terms apply.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
