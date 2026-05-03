export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          For Pre-Series A Founders
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Burn rate alerts<br />
          <span className="text-[#58a6ff]">before you run out</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your bank accounts, track your burn rate in real time, predict your runway, and get weekly email alerts — so you always know exactly how long your money lasts.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start tracking for $49/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No setup fees.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: "🏦", title: "Bank Integration", desc: "Plaid-powered connections to 10,000+ banks. Read-only access, always secure." },
            { icon: "📉", title: "Runway Prediction", desc: "Algorithms analyze 90-day burn history to forecast your exact zero-cash date." },
            { icon: "📬", title: "Weekly Alerts", desc: "Automated email digests every Monday with burn rate changes and runway shifts." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] uppercase tracking-widest mb-2">Founder Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$49</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Up to 5 bank accounts via Plaid",
              "Real-time burn rate dashboard",
              "Runway prediction (30/60/90 day)",
              "Weekly email alerts via Resend",
              "Custom burn rate thresholds",
              "CSV export for investors"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get started — $49/mo
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">Secured by Lemon Squeezy. Cancel anytime.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the bank connection work?",
              a: "We use Plaid, the industry-standard bank integration layer trusted by thousands of fintechs. The connection is read-only — we can never move money, only read transaction history to calculate your burn rate."
            },
            {
              q: "How accurate is the runway prediction?",
              a: "Our algorithm analyzes your last 90 days of transactions, identifies recurring expenses, and models three scenarios: conservative, expected, and optimistic. Most founders find the expected scenario accurate within 5%."
            },
            {
              q: "Can I cancel before my next billing cycle?",
              a: "Yes. Cancel anytime from your account dashboard and you won't be charged again. You keep access until the end of your current billing period."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Runway Tracker. Built for founders who ship.
      </footer>
    </main>
  );
}
