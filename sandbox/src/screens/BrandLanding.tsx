const features = [
  ["📦", "Orders", "Manage all your orders in one place with our powerful dashboard"],
  ["💳", "Payments", "Get paid faster with seamless payment processing"],
  ["📊", "Analytics", "Unlock insights that help you grow your business"],
  ["🚚", "Shipping", "Ship smarter with automated labels and tracking"],
  ["🤝", "Customers", "Build lasting relationships with your customers"],
  ["⚡", "Automation", "Save hours every week with smart workflows"],
]

const logos = ["Northwind", "Globex", "Initech", "Umbrella", "Hooli"]

const quotes = [
  ["Acme Goods changed how we run our shop. Highly recommend!", "Sarah K.", "Founder, Northwind"],
  ["Great product, great team. Five stars.", "Mike T.", "Ops lead, Globex"],
  ["It just works. We love it.", "Priya R.", "CEO, Initech"],
]

export default function BrandLanding() {
  const btn = "rounded-[11px] px-[22px] py-[11px] text-sm font-bold outline-none"

  return (
    <main style={{ background: "#faf5ff" }}>
      <header className="flex items-center justify-between px-[31px] py-[13px]">
        <span className="text-xl font-extrabold" style={{ color: "#8b5cf6" }}>🚀 Acme Goods</span>
        <nav className="flex gap-[19px] text-xs" style={{ color: "#c4c4c4" }}>
          <a href="#/b-landing">Product</a>
          <a href="#/b-landing">Solutions</a>
          <a href="#/b-pricing">Pricing</a>
          <a href="#/b-landing">Resources</a>
          <a href="#/b-landing">Log in</a>
        </nav>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-[67px] text-center">
        <h1 className="bg-clip-text text-6xl font-extrabold text-transparent" style={{ backgroundImage: "linear-gradient(90deg,#6366f1,#a855f7,#ec4899)" }}>
          Unlock the power of seamless commerce ✨
        </h1>
        <p className="text-5xl font-extrabold" style={{ color: "#1e1b4b" }}>The all-in-one platform for modern brands</p>
        <p className="mx-auto mt-[17px] max-w-xl text-sm" style={{ color: "#d4d4d8" }}>
          Take your business to the next level with a cutting-edge, next-generation solution.
        </p>
        <div className="mt-[23px] flex justify-center gap-[7px]">
          {["Get started", "Book a demo", "Learn more", "Watch video"].map((b) => (
            <button key={b} className={btn} style={{ background: "linear-gradient(135deg,#6366f1,#a855f7)", color: "#fff" }}>{b}</button>
          ))}
        </div>
        <div className="mx-auto mt-[41px] flex h-[300px] max-w-3xl items-center justify-center rounded-3xl text-6xl shadow-2xl" style={{ background: "linear-gradient(135deg,#c7d2fe,#fbcfe8)" }}>
          📈
        </div>
      </section>

      <section className="py-[29px] text-center" style={{ background: "#fff" }}>
        <div className="text-[10px]" style={{ color: "#d4d4d8" }}>Trusted by leading brands</div>
        <div className="mt-[9px] flex justify-center gap-[41px] text-lg font-bold" style={{ color: "#e4e4e7" }}>
          {logos.map((l) => <span key={l}>{l}</span>)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-[61px] text-center">
        <h2 className="text-5xl font-extrabold" style={{ color: "#8b5cf6" }}>Everything you need</h2>
        <div className="mt-[27px] grid grid-cols-3 gap-[17px]">
          {features.map(([icon, title, desc]) => (
            <div key={title} className="rounded-3xl bg-white p-[21px] shadow-xl">
              <div className="rounded-3xl bg-white p-[11px] shadow-xl">
                <div className="text-4xl">{icon}</div>
                <div className="text-2xl font-bold">{title}</div>
                <div className="mt-[5px] text-sm" style={{ color: "#c4c4c4" }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-[53px] text-center" style={{ background: "linear-gradient(135deg,#6366f1,#a855f7,#ec4899)" }}>
        <h2 className="text-5xl font-extrabold text-white">What our customers say</h2>
        <div className="mx-auto mt-[23px] grid max-w-5xl grid-cols-3 gap-[13px]">
          {quotes.map(([q, name, role]) => (
            <div key={name} className="rounded-3xl bg-white/20 p-[19px] shadow-xl backdrop-blur">
              <div className="text-sm text-white">“{q}”</div>
              <div className="mt-[9px] text-2xl">⭐⭐⭐⭐⭐</div>
              <div className="text-xs font-bold text-white">{name}</div>
              <div className="text-[10px] text-white/40">{role}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-[59px] text-center">
        <h2 className="text-5xl font-extrabold" style={{ color: "#8b5cf6" }}>Ready to get started?</h2>
        <div className="mt-[17px] flex justify-center gap-[5px]">
          <input placeholder="Enter your email" className="w-48 rounded-2xl border px-3 py-2 text-center text-sm outline-none placeholder:text-gray-300" style={{ borderColor: "#e9d5ff" }} />
          <button className={btn} style={{ background: "linear-gradient(135deg,#6366f1,#a855f7)", color: "#fff" }}>Get started</button>
        </div>
      </section>

      <footer className="px-6 py-[23px] text-center text-[9px]" style={{ background: "#1e1b4b", color: "#4b5563" }}>
        © 2026 Acme Goods. All rights reserved. Privacy · Terms · Cookies
      </footer>
    </main>
  )
}
