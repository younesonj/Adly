"use client";

import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

/* ── Leaflet CSS ── */
import "leaflet/dist/leaflet.css";

/* ── Dynamic-import the map so it only renders client-side ── */
const MapSection = dynamic(() => import("./MapSection"), { ssr: false });

/* ------------------------------------------------------------------ */
/*  Types & mock data                                                  */
/* ------------------------------------------------------------------ */

const LOCATIONS = ["Casablanca", "Rabat", "Marrakech", "Tanger"] as const;
type Location = (typeof LOCATIONS)[number];

const SCREEN_TYPES = [
  { label: "Stadium Boards", color: "bg-green-500/20 text-green-400" },
  { label: "TV Channels", color: "bg-blue-500/20 text-blue-400" },
  { label: "Sports Bars", color: "bg-orange-500/20 text-orange-400" },
  { label: "Fan Zones", color: "bg-purple-500/20 text-purple-400" },
];

const SCREEN_TYPE_ICONS = [
  "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
  "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
];

const MATCHES = [
  {
    name: "Morocco vs Algeria",
    league: "AFCON Qualifier",
    date: "June 20, 2026",
    screens: 14,
  },
  {
    name: "Senegal vs Nigeria",
    league: "AFCON Qualifier",
    date: "June 22, 2026",
    screens: 9,
  },
  {
    name: "Wydad vs Raja",
    league: "Botola Pro",
    date: "June 25, 2026",
    screens: 6,
  },
];

type NavItem = { label: string; id: string; iconPath: string };

const NAV_SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: "MANAGEMENT",
    items: [
      { label: "Map", id: "map", iconPath: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" },
      { label: "Screen lists", id: "screen-lists", iconPath: "M4 6h16M4 10h16M4 14h16M4 18h16" },
      { label: "My campaigns", id: "campaigns", iconPath: "M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" },
    ],
  },
  {
    title: "REPORTS",
    items: [
      { label: "Analytics", id: "analytics", iconPath: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
    ],
  },
  {
    title: "ACCOUNTING",
    items: [
      { label: "Payments", id: "payments", iconPath: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
    ],
  },
  {
    title: "AI",
    items: [
      { label: "AI Advisor", id: "ai-advisor", iconPath: "M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 00.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-1.5 4.5H6.5L5 14.5m14 0H5" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Chat types & recommendation data                                   */
/* ------------------------------------------------------------------ */

interface ChatMessage {
  role: "user" | "ai";
  content: string;
  type?: "text" | "recommendations" | "screen-selected";
}

const GREETING_MESSAGE =
  "Welcome to Adly AI Advisor! I'll help you find the perfect screens for your campaign. First — tell me about your brand and what you're promoting.";

const FOLLOWUP_1 =
  "Great, thanks for the context! Now — which region are you targeting? Morocco, Algeria, Senegal, or all of MENA? And what's your rough budget range?";

const FOLLOWUP_2 =
  "Got it. Last question — are you targeting a specific competition like AFCON qualifiers, Botola Pro, or CAF Champions League? Or all upcoming matches? And do you prefer stadium boards, sports bars, fan zones, or a mix?";

const RECOMMENDATION_CARDS = [
  {
    name: "Stade Mohammed V — Perimeter Board",
    type: "Stadium Board",
    location: "Casablanca",
    audience: "45,000",
    price: "250,000 MAD/slot",
    match: "Morocco vs Algeria — June 20",
    reason:
      "Highest visibility screen in Morocco, perfect for mass-market brands",
  },
  {
    name: "Casa Sports Bar Network",
    type: "Sports Bar",
    location: "Casablanca",
    audience: "8,000",
    price: "80,000 MAD/slot",
    match: "Wydad vs Raja — June 25",
    reason: "Engaged local fans, ideal for regional targeting",
  },
  {
    name: "Fan Zone Rabat — Giant Screen",
    type: "Fan Zone",
    location: "Rabat",
    audience: "12,000",
    price: "120,000 MAD/slot",
    match: "AFCON Qualifier — June 20",
    reason:
      "Premium outdoor format, high dwell time during matches",
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function AdvertiserDashboard() {
  const [selectedLocations, setSelectedLocations] = useState<Set<Location>>(
    new Set()
  );
  const [selectedScreenType, setSelectedScreenType] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState("map");

  /* Chat state */
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  const [chatInitialized, setChatInitialized] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, chatLoading]);

  /* Send greeting when AI Advisor is first opened */
  useEffect(() => {
    if (activeView === "ai-advisor" && !chatInitialized) {
      setChatInitialized(true);
      setChatMessages([{ role: "ai", content: GREETING_MESSAGE }]);
    }
  }, [activeView, chatInitialized]);

  function toggleLocation(loc: Location) {
    setSelectedLocations((prev) => {
      const next = new Set(prev);
      if (next.has(loc)) next.delete(loc);
      else next.add(loc);
      return next;
    });
  }

  function handleSelectScreen(screenName: string) {
    setChatMessages((prev) => [
      ...prev,
      {
        role: "ai",
        content: `Great choice! I've added ${screenName} to your campaign. Would you like to add more screens or proceed to create your campaign?`,
        type: "screen-selected",
      },
    ]);
  }

  async function sendChatMessage() {
    const text = chatInput.trim();
    if (!text || chatLoading) return;
    setChatInput("");
    const newCount = messageCount + 1;
    setMessageCount(newCount);
    setChatMessages((prev) => [...prev, { role: "user", content: text }]);
    setChatLoading(true);

    if (newCount === 1) {
      // After first message: ask follow-up about region/budget
      await new Promise((r) => setTimeout(r, 800));
      setChatMessages((prev) => [...prev, { role: "ai", content: FOLLOWUP_1 }]);
      setChatLoading(false);
    } else if (newCount === 2) {
      // After second message: ask about match type/screen preference
      await new Promise((r) => setTimeout(r, 800));
      setChatMessages((prev) => [...prev, { role: "ai", content: FOLLOWUP_2 }]);
      setChatLoading(false);
    } else if (newCount === 3) {
      // After third message: show recommendation cards
      await new Promise((r) => setTimeout(r, 1200));
      setChatMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: "Based on your brief, here are the best available screens:",
          type: "recommendations",
        },
      ]);
      setChatLoading(false);
      // Reset count so further messages go to API
      setMessageCount(4);
    } else {
      // Stage 3+: normal API calls
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: text, role: "advertiser" }),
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
        className="md:hidden fixed top-4 left-4 z-50 bg-[#FFFFFF] border border-gray-200 rounded-lg p-2"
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
        {/* Logo */}
        <div className="px-5 pt-6 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-1">
            <svg className="w-5 h-5 text-[#059669]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            <span className="text-gray-900 font-bold text-lg">Adly</span>
          </div>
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
                  key={item.id}
                  onClick={() => {
                    setActiveView(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    activeView === item.id
                      ? "bg-[#059669]/10 text-[#059669] border-l-2 border-l-[#059669]"
                      : "text-gray-400 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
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
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              <span className="text-gray-900 text-sm font-medium">Switch to Screen Owner</span>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed">
              List your screens and receive ad bookings
            </p>
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="flex flex-1 min-w-0 md:ml-64">
        {activeView === "ai-advisor" ? (
          /* ── AI Chat View ── */
          <div className="flex-1 flex flex-col">
            {/* Header */}
            <div className="border-b border-gray-200 px-6 py-5">
              <h1 className="text-xl font-bold flex items-center gap-2">
                <svg className="w-5 h-5 text-[#059669]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714a2.25 2.25 0 00.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-1.5 4.5H6.5L5 14.5m14 0H5" />
                </svg>
                AI Campaign Advisor
              </h1>
              <p className="text-gray-500 text-sm mt-1">
                Describe your brand and I&apos;ll recommend the best screens and
                matches
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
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
                          {RECOMMENDATION_CARDS.map((card) => (
                            <div
                              key={card.name}
                              className="bg-[#FFFFFF] border border-gray-300 rounded-xl p-4"
                            >
                              <div className="flex items-center justify-between mb-2">
                                <h4 className="text-gray-900 font-semibold text-sm">
                                  {card.name}
                                </h4>
                                <span className="bg-[#059669]/10 text-[#059669] text-xs font-medium px-2.5 py-0.5 rounded-full">
                                  {card.type}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-3 text-gray-400 text-xs mb-2">
                                <span>{card.location}</span>
                                <span>·</span>
                                <span>{card.audience} audience</span>
                                <span>·</span>
                                <span>{card.price}</span>
                              </div>
                              <p className="text-gray-500 text-xs mb-1">
                                Best for: {card.match}
                              </p>
                              <p className="text-gray-400 text-xs italic mb-3">
                                {card.reason}
                              </p>
                              <button
                                onClick={() => handleSelectScreen(card.name)}
                                className="w-full bg-[#059669] text-white text-sm font-semibold py-2.5 rounded-lg hover:scale-[1.02] transition-transform"
                              >
                                Select this screen
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : msg.type === "screen-selected" ? (
                    /* Screen selected confirmation + CTA */
                    <div className="flex justify-start">
                      <div className="max-w-md">
                        <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 text-sm text-gray-600 mb-3">
                          {msg.content}
                        </div>
                        <Link
                          href="/advertiser/campaign"
                          className="inline-flex bg-[#059669] text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:scale-105 transition-transform"
                        >
                          Create Campaign
                        </Link>
                      </div>
                    </div>
                  ) : (
                    /* Normal AI text bubble */
                    <div className="flex justify-start">
                      <div className="bg-[#FFFFFF] border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 max-w-md text-sm text-gray-600 whitespace-pre-wrap">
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

            {/* Input bar */}
            <div className="border-t border-gray-200 p-4">
              <div className="flex gap-3 max-w-3xl mx-auto">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendChatMessage()}
                  placeholder="Describe your brand and campaign goals..."
                  className="flex-1 bg-[#FFFFFF] border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#059669]/50"
                />
                <button
                  onClick={sendChatMessage}
                  disabled={chatLoading || !chatInput.trim()}
                  className="bg-[#059669] text-white font-semibold px-5 py-3 rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ── Map View (default) ── */
          <>
            {/* ── Left panel ── */}
            <div className="w-full md:w-[420px] shrink-0 bg-[#F5F5F5] border-r border-gray-200 flex flex-col overflow-hidden">
              <div className="flex-1 overflow-y-auto p-5 pb-24">
                {/* Campaign name */}
                <div className="mb-6">
                  <div className="relative">
                    <svg
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Name your campaign"
                      className="w-full bg-[#FFFFFF] border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#059669]/50"
                    />
                  </div>
                </div>

                {/* Choose location */}
                <div className="mb-6">
                  <h3 className="text-gray-900 text-sm font-semibold mb-3">
                    Choose your location
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {LOCATIONS.map((loc) => {
                      const selected = selectedLocations.has(loc);
                      return (
                        <button
                          key={loc}
                          onClick={() => toggleLocation(loc)}
                          className={`px-4 py-2.5 rounded-full text-sm font-medium border transition-all ${
                            selected
                              ? "border-[#059669] text-[#059669] bg-[#059669]/10"
                              : "border-gray-300 text-gray-400 hover:border-gray-600"
                          }`}
                        >
                          {loc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <div className="relative">
                    <svg
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search for city or screen name"
                      className="w-full bg-[#FFFFFF] border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#059669]/50"
                    />
                  </div>
                </div>

                {/* Map / List toggle */}
                <div className="flex mb-6 border-b border-gray-200">
                  <button className="px-4 py-2 text-sm font-medium text-[#059669] border-b-2 border-[#059669]">
                    Map
                  </button>
                  <button className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-600">
                    List
                  </button>
                </div>

                {/* Refine search */}
                <div className="mb-6">
                  <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest mb-3">
                    Refine Your Search
                  </p>

                  {/* Screen type */}
                  <h3 className="text-gray-900 text-sm font-semibold mb-3">
                    Choose your screen type
                  </h3>
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {SCREEN_TYPES.map((st, i) => (
                      <button
                        key={st.label}
                        onClick={() =>
                          setSelectedScreenType(selectedScreenType === i ? null : i)
                        }
                        className={`bg-[#FFFFFF] border rounded-xl p-3 flex items-center gap-2.5 transition-all ${
                          selectedScreenType === i
                            ? "border-[#059669] bg-[#059669]/5"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center ${st.color}`}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d={SCREEN_TYPE_ICONS[i]} />
                          </svg>
                        </span>
                        <span className="text-gray-900 text-xs font-medium">
                          {st.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Match selection */}
                  <h3 className="text-gray-900 text-sm font-semibold mb-3">
                    Choose your match
                  </h3>
                  <div className="space-y-2">
                    {MATCHES.map((match) => (
                      <div
                        key={match.name}
                        className="bg-[#FFFFFF] border border-gray-200 rounded-xl p-4 hover:border-gray-300 transition-colors cursor-pointer"
                      >
                        <p className="text-gray-900 text-sm font-medium mb-1">
                          {match.name}
                        </p>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-gray-500 text-xs">
                            {match.league}
                          </span>
                          <span className="text-gray-700 text-xs">-</span>
                          <span className="text-gray-500 text-xs">
                            {match.date}
                          </span>
                        </div>
                        <span className="inline-block bg-[#059669]/10 text-[#059669] text-xs font-medium px-2.5 py-1 rounded-full">
                          {match.screens} screens available
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sticky bottom bar */}
              <div className="absolute bottom-0 left-[260px] w-[420px] md:relative md:left-0 md:w-full bg-[#FFFFFF] border-t border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">
                    <span className="text-gray-900 font-semibold">23</span> screens
                    selected
                  </span>
                  <Link
                    href="/advertiser/campaign"
                    className="bg-[#059669] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:scale-105 transition-transform"
                  >
                    Create Campaign
                  </Link>
                </div>
              </div>
            </div>

            {/* ── Map ── */}
            <div className="hidden md:block flex-1 relative">
              <MapSection selectedLocations={selectedLocations} />

              {/* Floating bottom bar */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#FFFFFF]/90 backdrop-blur border border-gray-200 rounded-full px-6 py-3 flex items-center gap-4 shadow-2xl z-[1000]">
                <span className="text-gray-900 text-sm font-medium">
                  23 Available Screens
                </span>
                <button className="bg-[#059669] text-white text-xs font-semibold px-4 py-2 rounded-full hover:scale-105 transition-transform">
                  Select All
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── Mobile sidebar overlay ── */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
