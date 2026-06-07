"use client";

import { useState } from "react";
import Link from "next/link";

/* ── Mock data ── */

const SELECTED_SCREENS = [
  {
    name: "Stade Mohammed V",
    location: "Casablanca",
    type: "Stadium Board",
    price: 1500000,
    audience: "45,000",
  },
  {
    name: "Complexe Sportif",
    location: "Rabat",
    type: "Stadium Board",
    price: 1250000,
    audience: "28,000",
  },
  {
    name: "Grand Stade",
    location: "Marrakech",
    type: "Stadium Board",
    price: 1000000,
    audience: "16,000",
  },
];

const TOTAL_COST = "3,750,000 MAD";

const NAV_SECTIONS = [
  {
    title: "MANAGEMENT",
    items: [
      { icon: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7", label: "Map", active: false },
      { icon: "M4 6h16M4 10h16M4 14h16M4 18h16", label: "Screen lists", active: false },
      { icon: "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z", label: "My campaigns", active: true },
    ],
  },
  {
    title: "REPORTS",
    items: [{ icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", label: "Analytics", active: false }],
  },
  {
    title: "ACCOUNTING",
    items: [{ icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z", label: "Payments", active: false }],
  },
];

const STEPS = [
  { number: 1, label: "Review Screens" },
  { number: 2, label: "Upload Creative" },
  { number: 3, label: "Confirm & Launch" },
];

/* ── Page ── */

export default function CampaignBuilder() {
  const [step, setStep] = useState(1);
  const [launched, setLaunched] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#FAFAFA] text-gray-900 overflow-hidden">
      {/* ── Mobile sidebar toggle ── */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-[60] bg-[#FFFFFF] border border-gray-200 rounded-lg p-2"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* ── Sidebar ── */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 z-50 bg-[#F8F9FA] border-r border-gray-200 flex flex-col shrink-0 transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="px-5 pt-6 pb-4 border-b border-gray-200">
          <Link href="/" className="flex items-center gap-2 mb-1">
            <svg className="w-5 h-5 text-[#059669]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            <span className="text-gray-900 font-bold text-lg">Adly</span>
          </Link>
          <span className="text-gray-500 text-xs">Advertiser</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {NAV_SECTIONS.map((section) => (
            <div key={section.title} className="mb-6">
              <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest px-3 mb-2">
                {section.title}
              </p>
              {section.items.map((item) => (
                <button
                  key={item.label}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    item.active
                      ? "bg-[#059669]/10 text-[#059669] border-l-2 border-l-[#059669]"
                      : "text-gray-400 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>

        {/* Switch role */}
        <div className="p-4 border-t border-gray-200">
          <div className="bg-[#F0F0F0] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                />
              </svg>
              <span className="text-gray-900 text-sm font-medium">
                Switch to Screen Owner
              </span>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed">
              List your screens and receive ad bookings
            </p>
          </div>
        </div>
      </aside>

      {/* ── Mobile sidebar overlay ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Main content ── */}
      <div className="flex-1 md:ml-64 overflow-y-auto">
        <div className="max-w-3xl mx-auto px-6 py-10">
          {/* Back link */}
          <Link
            href="/advertiser"
            className="inline-flex items-center gap-2 text-gray-500 text-sm hover:text-gray-900 transition-colors mb-8"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Map
          </Link>

          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-10">
            {STEPS.map((s, i) => (
              <div key={s.number} className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      step > s.number
                        ? "bg-[#059669] text-white"
                        : step === s.number
                          ? "bg-[#059669] text-white"
                          : "bg-[#F0F0F0] text-gray-500"
                    }`}
                  >
                    {step > s.number ? (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={3}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      s.number
                    )}
                  </div>
                  <span
                    className={`text-sm font-medium hidden sm:inline ${
                      step >= s.number ? "text-gray-900" : "text-gray-600"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`w-12 h-px ${
                      step > s.number ? "bg-[#059669]" : "bg-gray-800"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* ── Step 1: Review Screens ── */}
          {step === 1 && (
            <div>
              <h1 className="text-2xl font-bold mb-2">Review Selected Screens</h1>
              <p className="text-gray-500 text-sm mb-8">
                Confirm the screens for your campaign.
              </p>

              <div className="space-y-3 mb-8">
                {SELECTED_SCREENS.map((screen) => (
                  <div
                    key={screen.name}
                    className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-gray-900 font-semibold mb-1">
                        {screen.name}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-500">{screen.location}</span>
                        <span className="text-gray-700">•</span>
                        <span className="inline-block bg-[#059669]/10 text-[#059669] text-xs font-medium px-2 py-0.5 rounded-full">
                          {screen.type}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-gray-500 text-xs">Price</p>
                        <p className="text-gray-900 font-semibold text-sm">
                          {screen.price.toLocaleString()} MAD
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-500 text-xs">Audience</p>
                        <p className="text-gray-900 font-semibold text-sm">
                          {screen.audience}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="bg-[#F5F5F5] border border-gray-200 rounded-xl p-5 flex items-center justify-between mb-8">
                <span className="text-gray-400 font-medium">Total Cost</span>
                <span className="text-gray-900 text-xl font-bold">{TOTAL_COST}</span>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full bg-[#059669] text-white font-semibold py-3.5 rounded-full hover:scale-[1.02] transition-transform"
              >
                Next: Upload Creative →
              </button>
            </div>
          )}

          {/* ── Step 2: Upload Creative ── */}
          {step === 2 && (
            <div>
              <h1 className="text-2xl font-bold mb-2">Upload Creative</h1>
              <p className="text-gray-500 text-sm mb-8">
                Add your ad creative and set campaign details.
              </p>

              {/* Upload area */}
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-12 flex flex-col items-center justify-center mb-8 hover:border-gray-600 transition-colors cursor-pointer">
                <svg
                  className="w-12 h-12 text-gray-600 mb-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                  />
                </svg>
                <p className="text-gray-900 font-medium mb-1">
                  Drop your ad creative here
                </p>
                <p className="text-gray-500 text-sm">
                  MP4, JPG, PNG — max 30 seconds
                </p>
              </div>

              {/* Campaign details */}
              <div className="space-y-4 mb-8">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">
                    Campaign Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Morocco Derby Launch"
                    className="w-full bg-[#FFFFFF] border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#059669]/50"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      className="w-full bg-[#FFFFFF] border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#059669]/50 [color-scheme:light]"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      className="w-full bg-[#FFFFFF] border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-[#059669]/50 [color-scheme:light]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3.5 border border-gray-300 text-gray-600 rounded-full hover:border-gray-600 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 bg-[#059669] text-white font-semibold py-3.5 rounded-full hover:scale-[1.02] transition-transform"
                >
                  Next: Confirm & Launch →
                </button>
              </div>
            </div>
          )}

          {/* ── Step 3: Confirm & Launch ── */}
          {step === 3 && !launched && (
            <div>
              <h1 className="text-2xl font-bold mb-2">Confirm & Launch</h1>
              <p className="text-gray-500 text-sm mb-8">
                Review your campaign before going live.
              </p>

              <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-6 mb-8">
                <div className="grid grid-cols-2 gap-y-5 gap-x-8">
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Campaign Name</p>
                    <p className="text-gray-900 font-semibold text-sm">
                      Morocco Derby Launch
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Screens</p>
                    <p className="text-gray-900 font-semibold text-sm">
                      3 screens
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Date Range</p>
                    <p className="text-gray-900 font-semibold text-sm">
                      June 20 – June 25, 2026
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Total Cost</p>
                    <p className="text-gray-900 font-semibold text-sm">
                      {TOTAL_COST}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-1">Estimated Reach</p>
                    <p className="text-[#059669] font-semibold text-sm">
                      89,000 fans
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3.5 border border-gray-300 text-gray-600 rounded-full hover:border-gray-600 transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={() => setLaunched(true)}
                  className="flex-1 bg-[#059669] text-white font-semibold py-3.5 rounded-full hover:scale-[1.02] transition-transform text-lg"
                >
                  Launch Campaign
                </button>
              </div>
            </div>
          )}

          {/* ── Success state ── */}
          {step === 3 && launched && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-20 h-20 rounded-full bg-[#059669]/20 flex items-center justify-center mb-6">
                <svg
                  className="w-10 h-10 text-[#059669]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-2">
                Campaign submitted for approval
              </h2>
              <p className="text-gray-500 max-w-md mb-8">
                Screen owners will review your campaign within 24 hours. You'll
                receive a notification once it's approved.
              </p>
              <Link
                href="/advertiser"
                className="bg-[#059669] text-white font-semibold px-8 py-3.5 rounded-full hover:scale-105 transition-transform"
              >
                Back to Dashboard
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
