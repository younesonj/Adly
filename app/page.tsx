import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2">
            <svg
              className="w-7 h-7 text-[#059669]"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            <span className="text-gray-900 font-bold text-xl tracking-tight">
              Adly
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/advertiser"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Advertisers
            </Link>
            <Link
              href="/screen-owner"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Screen Owners
            </Link>
            <a
              href="#how-it-works"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Pricing
            </a>
            <a
              href="#"
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Login
            </a>
          </div>

          <a
            href="#"
            className="hidden md:inline-flex bg-[#059669] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:scale-105 transition-transform"
          >
            Get Started
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center bg-[#FAFAFA]">
        <Image
          src="https://images.unsplash.com/photo-1530522601271-72b3b4ad5ef5?w=1600&q=80"
          alt="Football stadium at night with LED perimeter boards"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/75" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <p className="text-[#059669] text-sm font-bold uppercase tracking-widest mb-4">
            The Football Ad Marketplace
          </p>
          <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-2xl mb-6">
            Unlock the Power of Football&apos;s Audience
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mb-10">
            Connect brands with engaged fans globally through digital
            in-stadium inventory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/advertiser"
              className="bg-[#059669] text-white font-semibold px-8 py-3.5 rounded-full text-center hover:scale-105 transition-transform"
            >
              Find Inventory
            </Link>
            <Link
              href="/screen-owner"
              className="border-2 border-[#059669] text-[#059669] font-semibold px-8 py-3.5 rounded-full text-center hover:scale-105 transition-transform"
            >
              List Your Screen
            </Link>
          </div>
        </div>
      </section>

      {/* ── For Advertisers ── */}
      <section id="advertisers" className="bg-[#FAFAFA] py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-[#059669] text-sm font-bold uppercase tracking-widest mb-4">
              For Advertisers
            </p>
            <h2 className="text-gray-900 text-3xl md:text-4xl font-bold mb-6">
              Maximize Campaign Reach
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Access premium digital advertising inventory across football
              stadiums worldwide. Reach millions of passionate fans during the
              moments they&apos;re most engaged.
            </p>
            <ul className="space-y-4">
              {[
                "Real-time inventory across MENA stadiums",
                "Target by match, league, region, kickoff time",
                "Proof-of-delivery reports after every campaign",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-[#059669] mt-0.5 shrink-0"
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
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <Image
              src="https://prodisplay.com/wp-content/uploads/2022/03/LED-Pitch-Side-Advertising-tv-broadcast.jpg"
              alt="Football stadium crowd with LED boards"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#059669]/20 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── For Screen Owners ── */}
      <section id="screen-owners" className="bg-[#F5F5F5] py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          {/* Dashboard mockup */}
          <div className="bg-[#FFFFFF] rounded-2xl border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="text-gray-900 font-medium">
                Campaign Dashboard
              </span>
              <span className="bg-[#059669]/10 text-[#059669] text-xs font-medium px-3 py-1 rounded-full">
                ● Live
              </span>
            </div>

            {/* Metric cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { label: "Total Earnings", value: "2,480,000 MAD" },
                { label: "Active Screens", value: "12" },
                { label: "Fill Rate", value: "87%" },
              ].map((m) => (
                <div
                  key={m.label}
                  className="bg-[#FAFAFA] rounded-lg p-3"
                >
                  <p className="text-gray-500 text-xs mb-1">{m.label}</p>
                  <p className="text-gray-900 font-bold text-sm">{m.value}</p>
                </div>
              ))}
            </div>

            {/* Bar chart */}
            <div className="flex items-end gap-2 mb-2" style={{ height: 210 }}>
              {[120, 160, 140, 190, 130, 210, 170].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-[#059669] rounded-t-md"
                  style={{ height: h }}
                />
              ))}
            </div>
            <div className="flex gap-2 mb-6">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <span
                  key={d}
                  className="flex-1 text-center text-gray-500 text-xs"
                >
                  {d}
                </span>
              ))}
            </div>

            {/* Stat pills */}
            <div className="flex gap-3">
              <span className="text-[#059669] text-xs font-medium bg-[#059669]/10 px-3 py-1.5 rounded-full">
                ↑ +12% vs last month
              </span>
              <span className="text-gray-400 text-xs font-medium bg-white/5 px-3 py-1.5 rounded-full">
                3 campaigns running
              </span>
            </div>
          </div>

          <div>
            <p className="text-[#059669] text-sm font-bold uppercase tracking-widest mb-4">
              For Screen Owners
            </p>
            <h2 className="text-gray-900 text-3xl md:text-4xl font-bold mb-6">
              Data-Driven Insights
            </h2>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Understand exactly how your screens perform with comprehensive
              analytics. Track impressions, fill rates, and revenue in real time
              from a single dashboard.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Transparent reporting means you always know what ran, when it ran,
              and how much you earned. No black boxes — just clear, actionable
              data to help you maximize the value of your inventory.
            </p>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="bg-[#FAFAFA] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-gray-900 text-3xl md:text-4xl font-bold text-center mb-16">
            How It Works
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                step: 1,
                iconPath: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7",
                title: "Explore Inventory",
                desc: "Search and filter stadiums and screens by match and location.",
              },
              {
                step: 2,
                iconPath: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
                title: "Create Campaign",
                desc: "Set budget, duration, target screens, upload your creative.",
              },
              {
                step: 3,
                iconPath: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
                title: "Launch & Run",
                desc: "Ads go live during matches, fully automated delivery.",
              },
              {
                step: 4,
                iconPath: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
                title: "Measure Impact",
                desc: "Real-time performance analytics and campaign reports.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-[#FFFFFF] rounded-2xl p-8 border border-gray-200 border-l-4 border-l-[#059669] hover:border-[#059669]/20 hover:border-l-[#059669] transition-colors"
              >
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#059669] text-white font-bold flex items-center justify-center text-sm">
                  {item.step}
                </div>
                <svg className="w-8 h-8 text-[#059669] mb-3" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={item.iconPath} />
                </svg>
                <h3 className="text-gray-900 text-xl font-semibold">
                  {item.title}
                </h3>
                <p className="text-gray-400 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#F5F5F5] pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12">
            <a href="#" className="flex items-center gap-2 mb-6 md:mb-0">
              <svg
                className="w-6 h-6 text-[#059669]"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              <span className="text-gray-900 font-bold text-lg">Adly</span>
            </a>

            <div className="flex items-center gap-5">
              {/* Twitter */}
              <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="text-gray-900 text-sm font-semibold mb-4">
                Platform
              </h4>
              <ul className="space-y-3">
                {["Advertisers", "Screen Owners", "API"].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-gray-500 text-sm hover:text-gray-600 transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 text-sm font-semibold mb-4">
                Support
              </h4>
              <ul className="space-y-3">
                {["FAQs", "Documentation", "Contact"].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-gray-500 text-sm hover:text-gray-600 transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 text-sm font-semibold mb-4">
                Company
              </h4>
              <ul className="space-y-3">
                {["About Us", "Careers", "Blog"].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-gray-500 text-sm hover:text-gray-600 transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-gray-900 text-sm font-semibold mb-4">Legal</h4>
              <ul className="space-y-3">
                {["Terms", "Privacy"].map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-gray-500 text-sm hover:text-gray-600 transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-100 pt-8">
            <p className="text-gray-600 text-sm text-center">
              &copy; 2026 Adly. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
