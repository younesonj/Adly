"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  Mock data                                                          */
/* ------------------------------------------------------------------ */

const NAV_SECTIONS = [
  {
    title: "MANAGEMENT",
    items: [
      { icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", label: "My Screens", active: true },
      { icon: "M4 6h16M4 10h16M4 14h16M4 18h16", label: "Screen lists", active: false },
      { icon: "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z", label: "My Campaigns", active: false },
    ],
  },
  {
    title: "REPORTS",
    items: [{ icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", label: "Analytics", active: false }],
  },
  {
    title: "MONETIZATION",
    items: [{ icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z", label: "Billing", active: false }],
  },
];

const SCREENS = [
  {
    name: "Stade Mohammed V — Perimeter Board",
    type: "Stadium Board",
    location: "Casablanca",
    audience: "45,000",
    price: "250,000 MAD/slot",
    campaigns: "3 active campaigns",
    fillRate: "87% fill rate",
    status: "Active" as const,
  },
  {
    name: "Casa Sports Bar Network — 12 Screens",
    type: "Sports Bar",
    location: "Casablanca",
    audience: "8,000",
    price: "80,000 MAD/slot",
    campaigns: "1 active campaign",
    fillRate: "60% fill rate",
    status: "Active" as const,
  },
  {
    name: "Fan Zone Rabat — Giant Screen",
    type: "Fan Zone",
    location: "Rabat",
    audience: "12,000",
    price: "120,000 MAD/slot",
    campaigns: "0 active campaigns",
    fillRate: "0% fill rate",
    status: "Inactive" as const,
  },
];

const PENDING_CAMPAIGNS = [
  {
    id: 1,
    brand: "Nike Morocco",
    initials: "NM",
    match: "Morocco vs Algeria",
    date: "June 20, 2026",
    screen: "Stade Mohammed V",
    price: "500,000 MAD",
  },
  {
    id: 2,
    brand: "Inwi Telecom",
    initials: "IT",
    match: "Wydad vs Raja",
    date: "June 25, 2026",
    screen: "Casa Sports Bar Network",
    price: "240,000 MAD",
  },
  {
    id: 3,
    brand: "Adidas MENA",
    initials: "AM",
    match: "AFCON Qualifier",
    date: "June 20, 2026",
    screen: "Fan Zone Rabat",
    price: "360,000 MAD",
  },
];

const TRANSACTIONS = [
  { date: "Jun 5, 2026", campaign: "Derby Campaign", brand: "Nike Morocco", amount: "500,000 MAD", status: "Paid" as const },
  { date: "Jun 3, 2026", campaign: "AFCON Promo", brand: "Adidas MENA", amount: "360,000 MAD", status: "Paid" as const },
  { date: "Jun 1, 2026", campaign: "Telecom Boost", brand: "Inwi Telecom", amount: "240,000 MAD", status: "Pending" as const },
  { date: "May 28, 2026", campaign: "Fan Activation", brand: "Coca-Cola", amount: "420,000 MAD", status: "Paid" as const },
  { date: "May 25, 2026", campaign: "Match Day Ads", brand: "Maroc Telecom", amount: "310,000 MAD", status: "Pending" as const },
];

const TABS = ["My Screens", "Pending Campaigns", "Analytics", "Billing", "AI Assistant"] as const;
type Tab = (typeof TABS)[number];

const STARTER_PROMPTS = [
  "How should I price my stadium board?",
  "Which upcoming matches attract most advertisers?",
  "How do I improve my fill rate?",
];

/* ------------------------------------------------------------------ */
/*  Chat types & guided flow data                                      */
/* ------------------------------------------------------------------ */

interface ChatMessage {
  role: "user" | "ai";
  content: string;
  type?: "text" | "recommendations";
}

const SO_GREETING =
  "Welcome to your AI Screen Advisor! I'll help you maximize your screen revenue. Tell me about your screen — what type is it and where is it located?";

const SO_FOLLOWUP_1 =
  "Thanks for the details! What's your current pricing per slot, and what's your average audience size per match?";

const SO_FOLLOWUP_2 =
  "Got it. Which leagues or matches does your screen currently host — AFCON qualifiers, Botola Pro, CAF Champions League? And what's your current fill rate percentage?";

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function ScreenOwnerDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>("My Screens");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addScreenOpen, setAddScreenOpen] = useState(false);
  const [campaignStates, setCampaignStates] = useState<
    Record<number, "approved" | "rejected" | null>
  >({ 1: null, 2: null, 3: null });
  const [pairingCode, setPairingCode] = useState(["", "", "", "", "", ""]);
  const codeRefs = useRef<(HTMLInputElement | null)[]>([]);

  /* Chat state */
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [soMessageCount, setSoMessageCount] = useState(0);
  const [soChatInitialized, setSoChatInitialized] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, chatLoading]);

  /* Send greeting when AI Assistant tab is first opened */
  useEffect(() => {
    if (activeTab === "AI Assistant" && !soChatInitialized) {
      setSoChatInitialized(true);
      setChatMessages([{ role: "ai", content: SO_GREETING }]);
    }
  }, [activeTab, soChatInitialized]);

  function handleCampaignAction(id: number, action: "approved" | "rejected") {
    setCampaignStates((prev) => ({ ...prev, [id]: action }));
  }

  function handleCodeInput(index: number, value: string) {
    if (!/^\d?$/.test(value)) return;
    const next = [...pairingCode];
    next[index] = value;
    setPairingCode(next);
    if (value && index < 5) {
      codeRefs.current[index + 1]?.focus();
    }
  }

  async function sendChatMessage(text?: string) {
    const msg = (text ?? chatInput).trim();
    if (!msg || chatLoading) return;
    setChatInput("");
    const newCount = soMessageCount + 1;
    setSoMessageCount(newCount);
    setChatMessages((prev) => [...prev, { role: "user", content: msg }]);
    setChatLoading(true);

    if (newCount === 1) {
      await new Promise((r) => setTimeout(r, 800));
      setChatMessages((prev) => [...prev, { role: "ai", content: SO_FOLLOWUP_1 }]);
      setChatLoading(false);
    } else if (newCount === 2) {
      await new Promise((r) => setTimeout(r, 800));
      setChatMessages((prev) => [...prev, { role: "ai", content: SO_FOLLOWUP_2 }]);
      setChatLoading(false);
    } else if (newCount === 3) {
      await new Promise((r) => setTimeout(r, 1200));
      setChatMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: "Here's your personalized revenue optimization plan:",
          type: "recommendations",
        },
      ]);
      setChatLoading(false);
      setSoMessageCount(4);
    } else {
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: msg, role: "screen-owner" }),
        });
        const data = await res.json();
        const raw = data.response || data.error || "No response";
        setChatMessages((prev) => [...prev, { role: "ai", content: raw }]);
      } catch {
        setChatMessages((prev) => [
          ...prev,
          { role: "ai", content: "Failed to connect to the AI service." },
        ]);
      } finally {
        setChatLoading(false);
      }
    }
  }

  return (
    <div className="flex h-screen bg-[#FAFAFA] text-gray-900 overflow-hidden">
      {/* ── Mobile sidebar toggle ── */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-[60] bg-[#FFFFFF] border border-gray-200 rounded-lg p-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* ── Sidebar ── */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 z-50 bg-[#F8F9FA] border-r border-gray-200 flex flex-col shrink-0 transition-transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="px-5 pt-6 pb-4 border-b border-gray-200">
          <Link href="/" className="flex items-center gap-2 mb-1">
            <svg className="w-5 h-5 text-[#059669]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            <span className="text-gray-900 font-bold text-lg">Adly</span>
          </Link>
          <span className="text-gray-500 text-xs">Screen Owner</span>
        </div>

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

        <div className="p-4 border-t border-gray-200">
          <Link href="/advertiser" className="block bg-[#F0F0F0] rounded-xl p-4 hover:bg-gray-200 transition-colors">
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              <span className="text-gray-900 text-sm font-medium">Switch to Advertiser</span>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed">
              Run campaigns to reach your target audience
            </p>
          </Link>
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
      <div className="flex-1 md:ml-64 overflow-hidden flex">
        <div
          className={`flex-1 overflow-y-auto transition-all duration-300 ${
            addScreenOpen ? "mr-[400px]" : ""
          }`}
        >
          <div className="max-w-5xl mx-auto px-6 py-8">
            {/* Tab bar */}
            <div className="flex gap-1 border-b border-gray-200 mb-8 overflow-x-auto">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab
                      ? "text-[#059669] border-b-2 border-[#059669]"
                      : "text-gray-500 hover:text-gray-600"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* ── Tab 1: My Screens ── */}
            {activeTab === "My Screens" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h1 className="text-2xl font-bold">My Screens</h1>
                  <button
                    onClick={() => setAddScreenOpen(true)}
                    className="bg-[#059669] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:scale-105 transition-transform"
                  >
                    + Add New Screen
                  </button>
                </div>

                <div className="space-y-4 mb-8">
                  {SCREENS.map((screen) => (
                    <div
                      key={screen.name}
                      className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-6"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                        <h3 className="text-gray-900 font-semibold">
                          {screen.name}
                        </h3>
                        <span
                          className={`inline-flex self-start text-xs font-medium px-3 py-1 rounded-full ${
                            screen.status === "Active"
                              ? "bg-[#059669]/10 text-[#059669]"
                              : "bg-yellow-500/10 text-yellow-400"
                          }`}
                        >
                          {screen.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-3 text-gray-400 text-sm mb-4">
                        <span>{screen.type}</span>
                        <span>·</span>
                        <span>{screen.location}</span>
                        <span>·</span>
                        <span>{screen.audience} audience</span>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="bg-[#FAFAFA] text-gray-600 text-xs font-medium px-3 py-1.5 rounded-full">
                          {screen.price}
                        </span>
                        <span className="bg-[#FAFAFA] text-gray-600 text-xs font-medium px-3 py-1.5 rounded-full">
                          {screen.campaigns}
                        </span>
                        <span className="bg-[#FAFAFA] text-gray-600 text-xs font-medium px-3 py-1.5 rounded-full">
                          {screen.fillRate}
                        </span>
                      </div>

                      <div className="flex gap-3">
                        <button className="px-4 py-2 text-sm border border-gray-300 text-gray-600 rounded-lg hover:border-gray-300 transition-colors">
                          View Details
                        </button>
                        <button className="px-4 py-2 text-sm border border-[#059669]/40 text-[#059669] rounded-lg hover:border-[#059669] transition-colors">
                          Manage
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Earnings summary */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-5">
                    <p className="text-gray-500 text-xs mb-1">Total Earned</p>
                    <p className="text-gray-900 text-xl font-bold">2,480,000 MAD</p>
                  </div>
                  <div className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-5">
                    <p className="text-gray-500 text-xs mb-1">This Month</p>
                    <p className="text-gray-900 text-xl font-bold">620,000 MAD</p>
                  </div>
                  <div className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-5">
                    <p className="text-gray-500 text-xs mb-1">Pending Payout</p>
                    <p className="text-[#059669] text-xl font-bold">310,000 MAD</p>
                  </div>
                </div>
              </div>
            )}

            {/* ── Tab 2: Pending Campaigns ── */}
            {activeTab === "Pending Campaigns" && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Pending Campaigns</h1>

                <div className="space-y-4">
                  {PENDING_CAMPAIGNS.map((campaign) => {
                    const state = campaignStates[campaign.id];
                    return (
                      <div
                        key={campaign.id}
                        className={`bg-[#FFFFFF] border border-gray-200 rounded-xl p-6 transition-opacity ${
                          state === "rejected" ? "opacity-40" : ""
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <div className="w-11 h-11 rounded-full bg-[#F0F0F0] border border-gray-300 flex items-center justify-center text-sm font-bold text-gray-600 shrink-0">
                              {campaign.initials}
                            </div>
                            <div>
                              <p className="text-gray-900 font-semibold mb-1">
                                {campaign.brand}
                              </p>
                              <div className="text-gray-400 text-sm space-y-0.5">
                                <p>
                                  {campaign.match} — {campaign.date}
                                </p>
                                <p>{campaign.screen}</p>
                              </div>
                              <p className="text-gray-900 font-semibold text-sm mt-2">
                                {campaign.price}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            {state === "approved" && (
                              <span className="bg-[#059669]/10 text-[#059669] text-sm font-medium px-4 py-2 rounded-full">
                                Approved
                              </span>
                            )}
                            {state === "rejected" && (
                              <span className="bg-red-500/10 text-red-400 text-sm font-medium px-4 py-2 rounded-full">
                                Rejected
                              </span>
                            )}
                            {state === null && (
                              <>
                                <button
                                  onClick={() =>
                                    handleCampaignAction(campaign.id, "rejected")
                                  }
                                  className="px-4 py-2 text-sm border border-red-500/40 text-red-400 rounded-lg hover:border-red-500 transition-colors"
                                >
                                  Reject
                                </button>
                                <button
                                  onClick={() =>
                                    handleCampaignAction(campaign.id, "approved")
                                  }
                                  className="px-4 py-2 text-sm bg-[#059669] text-white font-semibold rounded-lg hover:scale-105 transition-transform"
                                >
                                  Approve
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Tab 3: Analytics ── */}
            {activeTab === "Analytics" && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Analytics</h1>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: "Total Impressions", value: "1.2M" },
                    { label: "Avg Fill Rate", value: "72%" },
                    { label: "Revenue This Month", value: "620,000 MAD" },
                    { label: "Campaigns Run", value: "14" },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-5"
                    >
                      <p className="text-gray-500 text-xs mb-1">{m.label}</p>
                      <p className="text-gray-900 text-xl font-bold">{m.value}</p>
                    </div>
                  ))}
                </div>

                {/* Bar chart */}
                <div className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-6">
                  <h3 className="text-gray-900 font-semibold mb-6">
                    Weekly Revenue (MAD)
                  </h3>
                  <div className="flex items-end gap-3" style={{ height: 220 }}>
                    {[
                      { day: "Mon", value: 120000, height: 126 },
                      { day: "Tue", value: 80000, height: 84 },
                      { day: "Wed", value: 160000, height: 168 },
                      { day: "Thu", value: 90000, height: 94 },
                      { day: "Fri", value: 210000, height: 220 },
                      { day: "Sat", value: 180000, height: 189 },
                      { day: "Sun", value: 140000, height: 147 },
                    ].map((bar) => (
                      <div
                        key={bar.day}
                        className="flex-1 flex flex-col items-center gap-2"
                      >
                        <span className="text-gray-400 text-xs">
                          {bar.value.toLocaleString()}
                        </span>
                        <div
                          className="w-full bg-[#059669] rounded-t-md"
                          style={{ height: bar.height }}
                        />
                        <span className="text-gray-500 text-xs">{bar.day}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── Tab 4: Billing ── */}
            {activeTab === "Billing" && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Billing</h1>

                {/* Balance cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  <div className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-5">
                    <p className="text-gray-500 text-xs mb-1">Total Balance</p>
                    <p className="text-gray-900 text-xl font-bold">2,480,000 MAD</p>
                  </div>
                  <div className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-5">
                    <div className="flex items-center gap-1 mb-1">
                      <p className="text-gray-500 text-xs">Retained</p>
                      <span
                        className="text-gray-600 text-xs cursor-help"
                        title="Processing"
                      >
                        (i)
                      </span>
                    </div>
                    <p className="text-gray-900 text-xl font-bold">50,000 MAD</p>
                  </div>
                  <div className="bg-[#059669]/10 border border-[#059669]/20 rounded-xl p-5">
                    <p className="text-[#059669]/70 text-xs mb-1">Available</p>
                    <p className="text-[#059669] text-xl font-bold">
                      2,430,000 MAD
                    </p>
                  </div>
                </div>

                {/* Transactions table */}
                <div className="bg-[#FFFFFF] border border-gray-200 rounded-xl overflow-hidden mb-8">
                  <div className="p-5 border-b border-gray-200">
                    <h3 className="text-gray-900 font-semibold">
                      Recent Transactions
                    </h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left text-gray-500 font-medium px-5 py-3">
                            Date
                          </th>
                          <th className="text-left text-gray-500 font-medium px-5 py-3">
                            Campaign
                          </th>
                          <th className="text-left text-gray-500 font-medium px-5 py-3">
                            Brand
                          </th>
                          <th className="text-left text-gray-500 font-medium px-5 py-3">
                            Amount
                          </th>
                          <th className="text-left text-gray-500 font-medium px-5 py-3">
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {TRANSACTIONS.map((tx, i) => (
                          <tr
                            key={i}
                            className="border-b border-gray-100 last:border-0"
                          >
                            <td className="px-5 py-3.5 text-gray-400">
                              {tx.date}
                            </td>
                            <td className="px-5 py-3.5 text-gray-900">
                              {tx.campaign}
                            </td>
                            <td className="px-5 py-3.5 text-gray-400">
                              {tx.brand}
                            </td>
                            <td className="px-5 py-3.5 text-gray-900 font-medium">
                              {tx.amount}
                            </td>
                            <td className="px-5 py-3.5">
                              <span
                                className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                                  tx.status === "Paid"
                                    ? "bg-[#059669]/10 text-[#059669]"
                                    : "bg-yellow-500/10 text-yellow-400"
                                }`}
                              >
                                {tx.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Stripe connect */}
                <div className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#635BFF]/20 flex items-center justify-center">
                      <span className="text-[#635BFF] font-bold text-sm">S</span>
                    </div>
                    <div>
                      <p className="text-gray-900 font-semibold mb-0.5">
                        Connect your bank account
                      </p>
                      <p className="text-gray-500 text-sm">
                        Add your bank details to receive monthly payouts
                      </p>
                    </div>
                  </div>
                  <button className="bg-[#059669] text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:scale-105 transition-transform shrink-0">
                    Connect Stripe
                  </button>
                </div>
              </div>
            )}

            {/* ── Tab 5: AI Assistant ── */}
            {activeTab === "AI Assistant" && (
              <div className="flex flex-col" style={{ height: "calc(100vh - 140px)" }}>
                {/* Header */}
                <div className="mb-6">
                  <h1 className="text-2xl font-bold flex items-center gap-2">
                    <svg className="w-6 h-6 text-[#059669]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 00.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-1.5 4.5H6.5L5 14.5m14 0H5" />
                    </svg>
                    AI Screen Advisor
                  </h1>
                  <p className="text-gray-500 text-sm mt-1">
                    Ask me anything about pricing, revenue, and upcoming matches
                  </p>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {chatMessages.map((msg, i) => (
                    <div key={i}>
                      {msg.role === "user" ? (
                        <div className="flex justify-end">
                          <div className="bg-[#059669] text-white rounded-2xl rounded-br-md px-4 py-3 max-w-md text-sm">
                            {msg.content}
                          </div>
                        </div>
                      ) : msg.type === "recommendations" ? (
                        /* Recommendation cards block */
                        <div className="flex justify-start">
                          <div className="max-w-2xl w-full">
                            <p className="text-gray-500 text-sm mb-4">
                              {msg.content}
                            </p>
                            <div className="space-y-3">
                              {/* Card 1 — Pricing */}
                              <div className="bg-[#FFFFFF] border border-gray-300 rounded-xl p-4">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="text-gray-900 font-semibold text-sm">
                                    Optimal Pricing Strategy
                                  </h4>
                                  <span className="bg-[#059669]/10 text-[#059669] text-xs font-medium px-2.5 py-0.5 rounded-full">
                                    +20-35% revenue potential
                                  </span>
                                </div>
                                <p className="text-gray-400 text-xs leading-relaxed mb-3">
                                  Based on your screen type and location, we
                                  recommend pricing at 180,000–250,000 MAD/slot
                                  for AFCON matches and 80,000–120,000 MAD/slot
                                  for Botola Pro games. Premium matches command
                                  3x standard rates.
                                </p>
                                <button className="w-full bg-[#059669] text-white text-sm font-semibold py-2.5 rounded-lg hover:scale-[1.02] transition-transform">
                                  Apply recommended pricing
                                </button>
                              </div>

                              {/* Card 2 — Upcoming demand */}
                              <div className="bg-[#FFFFFF] border border-gray-300 rounded-xl p-4">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="text-gray-900 font-semibold text-sm">
                                    High-Demand Matches Coming Up
                                  </h4>
                                  <span className="bg-[#059669]/10 text-[#059669] text-xs font-medium px-2.5 py-0.5 rounded-full">
                                    3 matches this month
                                  </span>
                                </div>
                                <ul className="space-y-2 mb-3">
                                  {[
                                    {
                                      match: "Morocco vs Algeria",
                                      date: "June 20",
                                      advertisers: 14,
                                    },
                                    {
                                      match: "Wydad vs Raja",
                                      date: "June 25",
                                      advertisers: 8,
                                    },
                                    {
                                      match: "AFCON Qualifier",
                                      date: "June 28",
                                      advertisers: 11,
                                    },
                                  ].map((m) => (
                                    <li
                                      key={m.match}
                                      className="flex items-center gap-2 text-gray-600 text-xs"
                                    >
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#059669] shrink-0" />
                                      {m.match} — {m.date} —{" "}
                                      <span className="text-gray-900 font-medium">
                                        {m.advertisers} advertisers looking
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                                <button className="w-full border border-[#059669]/40 text-[#059669] text-sm font-semibold py-2.5 rounded-lg hover:border-[#059669] transition-colors">
                                  Open my availability calendar
                                </button>
                              </div>

                              {/* Card 3 — Fill rate */}
                              <div className="bg-[#FFFFFF] border border-gray-300 rounded-xl p-4">
                                <div className="flex items-center justify-between mb-2">
                                  <h4 className="text-gray-900 font-semibold text-sm">
                                    Fill Rate Improvement Tips
                                  </h4>
                                  <span className="bg-[#059669]/10 text-[#059669] text-xs font-medium px-2.5 py-0.5 rounded-full">
                                    Current: 60% → Target: 85%
                                  </span>
                                </div>
                                <ul className="space-y-2 mb-3">
                                  {[
                                    "Add HD photos of your screen to attract premium brands",
                                    "Enable instant booking — screens with auto-approve get 40% more bookings",
                                    "List your screen on 2 upcoming AFCON matches to unlock priority placement",
                                  ].map((tip) => (
                                    <li
                                      key={tip}
                                      className="flex items-start gap-2 text-gray-600 text-xs"
                                    >
                                      <span className="text-[#059669] mt-0.5">
                                        -
                                      </span>
                                      {tip}
                                    </li>
                                  ))}
                                </ul>
                                <button className="w-full bg-[#059669] text-white text-sm font-semibold py-2.5 rounded-lg hover:scale-[1.02] transition-transform">
                                  Enable instant booking
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Normal AI text bubble */
                        <div className="flex justify-start">
                          <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 max-w-xl text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                            {msg.content}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}

                  {chatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1">
                        <span className="w-2 h-2 bg-[#059669] rounded-full animate-bounce [animation-delay:0ms]" />
                        <span className="w-2 h-2 bg-[#059669] rounded-full animate-bounce [animation-delay:150ms]" />
                        <span className="w-2 h-2 bg-[#059669] rounded-full animate-bounce [animation-delay:300ms]" />
                      </div>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                {/* Starter prompts */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => sendChatMessage(prompt)}
                      className="bg-[#FFFFFF] border border-gray-200 text-gray-600 text-xs px-4 py-2 rounded-full hover:border-[#059669]/40 hover:text-[#059669] transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>

                {/* Input bar */}
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendChatMessage()}
                    placeholder="Ask about pricing, fill rates, match opportunities..."
                    className="flex-1 bg-[#FFFFFF] border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#059669]/50"
                  />
                  <button
                    onClick={() => sendChatMessage()}
                    disabled={chatLoading || !chatInput.trim()}
                    className="bg-[#059669] text-white font-semibold px-5 py-3 rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Add Screen slide-in panel ── */}
        <div
          className={`fixed top-0 right-0 h-screen w-[400px] bg-[#F5F5F5] border-l border-gray-200 z-40 transition-transform duration-300 overflow-y-auto ${
            addScreenOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6">
            <button
              onClick={() => setAddScreenOpen(false)}
              className="absolute top-5 right-5 text-gray-500 hover:text-gray-900 transition-colors"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            <h2 className="text-xl font-bold mb-6">Connect your new screen</h2>

            <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4 mb-8">
              <p className="text-yellow-400 text-sm font-medium mb-1">
                Before getting started, check your screen&apos;s compatibility
              </p>
              <p className="text-yellow-400/70 text-xs leading-relaxed">
                Your screen must run Chrome browser, have at least 8GB RAM, and
                a stable internet connection.
              </p>
            </div>

            <div className="mb-8">
              <p className="text-[#059669] text-sm font-semibold mb-2">
                Step 1 — Open the browser on your screen or smart TV
              </p>
              <p className="text-gray-400 text-sm leading-relaxed">
                Navigate to{" "}
                <span className="text-gray-900 font-medium">
                  player.adly.com
                </span>{" "}
                in your screen&apos;s browser.
              </p>
            </div>

            <div className="mb-8">
              <p className="text-[#059669] text-sm font-semibold mb-2">
                Step 2 — Pair your screen
              </p>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Enter the 6-digit code shown on your screen.
              </p>

              <div className="flex gap-2 mb-4">
                {pairingCode.map((digit, i) => (
                  <input
                    key={i}
                    ref={(el) => {
                      codeRefs.current[i] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleCodeInput(i, e.target.value)}
                    className="w-12 h-12 bg-[#1a1a1a] border border-gray-300 rounded-lg text-center text-gray-900 text-xl font-bold outline-none focus:border-[#059669] transition-colors"
                  />
                ))}
              </div>
            </div>

            <p className="text-gray-500 text-sm leading-relaxed">
              Once linked, complete your screen profile: price, audience size,
              location, screen type.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
