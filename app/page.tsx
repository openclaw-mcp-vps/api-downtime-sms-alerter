export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-16 flex flex-col gap-16">

      {/* Hero */}
      <section className="flex flex-col gap-6 text-center">
        <div className="inline-block mx-auto bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff]">
          API Monitoring + SMS Alerts
        </div>
        <h1 className="text-4xl font-bold text-white leading-tight">
          Know when your APIs go down —{" "}
          <span className="text-[#58a6ff]">before your users do</span>
        </h1>
        <p className="text-[#8b949e] text-lg">
          Monitors your API endpoints every minute and fires an SMS to your phone the moment something fails. Configurable retries, escalation rules, and Twilio-powered delivery.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Start Monitoring — $9/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-6 py-3 rounded-lg transition-colors"
          >
            Learn more
          </a>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-[#8b949e]">
          <span>✓ 1-minute check intervals</span>
          <span>✓ Twilio SMS delivery</span>
          <span>✓ Retry &amp; escalation rules</span>
          <span>✓ No credit card to try</span>
        </div>
      </section>

      {/* How it works */}
      <section className="grid sm:grid-cols-3 gap-4">
        {[
          { step: "1", title: "Add your endpoints", desc: "Paste in any API URL. Set your check interval and failure threshold." },
          { step: "2", title: "We monitor 24/7", desc: "Our cron service pings your endpoints and tracks response codes and latency." },
          { step: "3", title: "Get SMS instantly", desc: "When something fails, you get a text within seconds via Twilio." }
        ].map(({ step, title, desc }) => (
          <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-2">
            <div className="text-[#58a6ff] font-bold text-lg">0{step}</div>
            <div className="text-white font-semibold">{title}</div>
            <div className="text-[#8b949e] text-sm">{desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="flex flex-col gap-6 items-center">
        <h2 className="text-2xl font-bold text-white">Simple pricing</h2>
        <div className="w-full max-w-sm bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 flex flex-col gap-5">
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-white">$9</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <ul className="flex flex-col gap-2 text-sm text-[#c9d1d9]">
            {[
              "Up to 20 monitored endpoints",
              "1-minute check intervals",
              "Unlimited SMS alerts via Twilio",
              "Custom retry logic (1–5 retries)",
              "Escalation rules & contact groups",
              "Incident history & uptime reports",
              "Email + SMS notifications"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg text-center transition-colors"
          >
            Get started — $9/mo
          </a>
          <p className="text-xs text-[#8b949e] text-center">Cancel anytime. No lock-in.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="flex flex-col gap-6">
        <h2 className="text-2xl font-bold text-white text-center">FAQ</h2>
        <div className="flex flex-col gap-4">
          {[
            {
              q: "How does the monitoring work?",
              a: "A cron job pings your configured endpoints every minute. If an endpoint returns a non-2xx status or times out, the retry logic kicks in before sending you an SMS."
            },
            {
              q: "Do I need my own Twilio account?",
              a: "Yes — you bring your own Twilio credentials. This keeps SMS costs transparent and gives you full control over your phone numbers and messaging."
            },
            {
              q: "What are escalation rules?",
              a: "You can define multiple contacts and escalation tiers. If the primary contact doesn't acknowledge an alert within N minutes, the next contact is automatically notified."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 flex flex-col gap-2">
              <div className="text-white font-semibold">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pt-4 border-t border-[#30363d]">
        © {new Date().getFullYear()} API Downtime SMS Alerter. Built for developers who ship.
      </footer>
    </main>
  );
}
