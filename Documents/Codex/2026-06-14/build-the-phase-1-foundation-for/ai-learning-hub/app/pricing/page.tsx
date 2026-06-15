"use client";

import Link from "next/link";
import { useState } from "react";

export default function PricingPage() {
  // Toggle state: true = Yearly, false = Monthly
  const [isYearly, setIsYearly] = useState(false);

  const pricingPlans = [
    {
      name: "Free Trial",
      price: "₹0",
      period: isYearly ? "year" : "month",
      description: "Perfect for exploring the AI Tutor platform and testing capabilities.",
      features: [
        "Access to AI/ML Basic Tutor",
        "Strictly 25 total text messages limit",
        "Standard responses speed",
        "Hinglish language flexibility",
      ],
      buttonText: "Current Plan",
      buttonHref: "/sign-up",
      premium: false,
    },
    {
      name: "Pro Premium",
      // Agar yearly select hai toh discount pricing (e.g. 6999/yr), nahi toh 799/mo
      price: isYearly ? "₹6,999" : "₹799",
      period: isYearly ? "year" : "month",
      description: "Unlimited interactive learning experience with absolute coverage.",
      features: [
        "100% UNLIMITED messages (No 25 limit gate)",
        "Advanced Expert-level code depth outputs",
        "Priority processing speed (No lag delay)",
        "Access to PyTorch/Scikit-learn lab structures",
        "Interactive Mock Interview module access",
      ],
      buttonText: "Upgrade to Pro",
      buttonHref: "/dashboard/chat",
      premium: true,
    },
  ];

  return (
    <div className="bg-[#0d1117] text-white min-h-screen py-16 px-4">
      {/* Header Section */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Simple, Transparent <span className="text-[#00f0ff]">Pricing</span>
        </h1>
        <p className="text-gray-400 text-base">
          Start for free, trust the teacher, and upgrade only when you need unlimited power.
        </p>

        {/* 🔄 Month / Year Toggle Switch */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <span className={`text-sm font-medium ${!isYearly ? "text-[#00f0ff]" : "text-gray-400"}`}>Monthly</span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="w-12 h-6 bg-gray-800 rounded-full p-1 transition duration-200 focus:outline-none border border-gray-700"
          >
            <div
              className={`w-4 h-4 bg-[#00f0ff] rounded-full transition duration-200 ${
                isYearly ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${isYearly ? "text-[#00f0ff]" : "text-gray-400"}`}>
            Yearly <span className="text-xs bg-cyan-950 text-[#00f0ff] border border-cyan-800 px-2 py-0.5 rounded-full ml-1 font-bold">Save 25%</span>
          </span>
        </div>
      </div>

      {/* 📊 Side-by-Side Responsive Grid */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch px-2">
        {pricingPlans.map((plan, idx) => (
          <div
            key={idx}
            className={`bg-[#161b22] border rounded-2xl p-6 shadow-xl relative flex flex-col justify-between transition duration-200 ${
              plan.premium ? "border-[#00f0ff]" : "border-gray-800"
            }`}
          >
            {plan.premium && (
              <span className="absolute -top-3 right-6 bg-[#00f0ff] text-black text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                Most Popular
              </span>
            )}

            <div>
              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-xs text-gray-400 mb-6 min-h-[32px]">{plan.description}</p>
              
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold tracking-tight text-white">{plan.price}</span>
                <span className="text-gray-400 text-xs">/{plan.period}</span>
              </div>

              <ul className="space-y-3 border-t border-gray-800 pt-5">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2.5 text-xs text-gray-300">
                    <span className="text-[#00f0ff] font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Link
                href={plan.buttonHref}
                className={`block w-full py-2.5 rounded-xl text-xs font-bold text-center transition duration-200 ${
                  plan.premium ? "bg-[#00f0ff] text-black hover:bg-cyan-400" : "bg-gray-800 text-white hover:bg-gray-700"
                }`}
              >
                {plan.buttonText}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
