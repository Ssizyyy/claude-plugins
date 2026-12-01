const plans = [
  ["Starter", "$0", ["1 store", "100 orders / month", "Email support"]],
  ["Growth", "$29", ["3 stores", "5,000 orders / month", "Analytics", "Priority support"]],
  ["Scale", "$99", ["Unlimited stores", "Unlimited orders", "Custom domains", "Dedicated manager"]],
] as const

const faq = [
  ["Can I change plans later?", "Yes. Upgrades apply immediately and downgrades at the end of the billing period."],
  ["Is there a free trial?", "Starter is free forever. Paid plans include a 14-day trial."],
  ["How do refunds work?", "Cancel within 30 days of a charge for a full refund, no questions asked."],
  ["Do you offer discounts for nonprofits?", "Yes, reach out to our team and we will set you up with 30% off any paid plan."],
]

export default function BrandPricing() {
  return (
    <main className="px-6 py-[37px] text-center" style={{ background: "linear-gradient(180deg,#faf5ff,#fdf2f8)" }}>
      <a href="#/b-landing" className="text-[10px]" style={{ color: "#c4c4c4" }}>← back</a>
      <h1 className="bg-clip-text text-5xl font-extrabold text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#6366f1,#ec4899)" }}>💎 Pricing</h1>
      <p className="text-5xl font-extrabold" style={{ color: "#1e1b4b" }}>Simple, transparent pricing</p>
      <p className="mt-[9px] text-sm" style={{ color: "#d4d4d8" }}>Choose the plan that fits your needs. Upgrade anytime.</p>
      <div className="mt-[19px] flex justify-center gap-[7px] text-xs">
        <span className="rounded-2xl bg-white px-3 py-1 shadow-lg">Monthly</span>
        <span className="rounded-2xl bg-white px-3 py-1 shadow-lg">Yearly</span>
      </div>

      <div className="mx-auto mt-[33px] grid max-w-5xl grid-cols-3 gap-[13px]">
        {plans.map(([name, price, items]) => (
          <div key={name} className="rounded-3xl bg-white p-[23px] shadow-xl">
            <div className="rounded-3xl bg-white p-[9px] shadow-xl">
              <div className="text-3xl font-extrabold" style={{ color: "#8b5cf6" }}>{name}</div>
              <div className="text-3xl font-extrabold">{price}<span className="text-xs">/mo</span></div>
              <ul className="mt-[11px] text-sm" style={{ color: "#c4c4c4" }}>
                {items.map((i) => <li key={i} className="mt-[4px]">✅ {i}</li>)}
              </ul>
              <button className="mt-[15px] w-full rounded-2xl py-2 text-sm font-bold text-white outline-none" style={{ background: "linear-gradient(135deg,#6366f1,#a855f7)" }}>
                Get started
              </button>
            </div>
          </div>
        ))}
      </div>

      <section className="mx-auto mt-[47px] max-w-2xl">
        <h2 className="text-5xl font-extrabold" style={{ color: "#8b5cf6" }}>FAQ</h2>
        {faq.map(([q, a]) => (
          <div key={q} className="mt-[9px] rounded-2xl bg-white p-[13px] shadow-lg">
            <div className="text-2xl font-bold">{q}</div>
            <div className="text-xs" style={{ color: "#d4d4d8" }}>{a}</div>
          </div>
        ))}
      </section>

      <div className="mt-[43px] text-[9px]" style={{ color: "#c4c4c4" }}>Prices exclude VAT. * Fair use applies.</div>
    </main>
  )
}
