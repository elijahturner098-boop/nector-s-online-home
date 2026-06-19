import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nector — The connective tissue for modern teams" },
      { name: "description", content: "Nector unifies your tools, data, and workflows into one sweet, intelligent layer. Less switching, more flow." },
      { property: "og:title", content: "Nector — The connective tissue for modern teams" },
      { property: "og:description", content: "Unify your tools, data, and workflows into one intelligent layer." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground bg-grain">
      <Nav />
      <Hero />
      <Logos />
      <Features />
      <HowItWorks />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}

function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={"flex items-center gap-2 " + className}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="none">
        <path d="M16 3 L27 9 V23 L16 29 L5 23 V9 Z" stroke="url(#g)" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="4" fill="url(#g)" />
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="32" y2="32">
            <stop offset="0" stopColor="oklch(0.85 0.17 82)" />
            <stop offset="1" stopColor="oklch(0.70 0.18 45)" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display text-2xl tracking-tight">nector</span>
    </div>
  );
}

function Nav() {
  const links = ["Product", "Integrations", "Pricing", "Customers"];
  return (
    <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
      <Logo />
      <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
        {links.map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="transition hover:text-foreground">
            {l}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <a href="#" className="hidden text-sm text-muted-foreground hover:text-foreground sm:inline">
          Sign in
        </a>
        <a
          href="#cta"
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          Get started
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative px-6 pb-24 pt-16 sm:pt-24">
      <div className="pointer-events-none absolute inset-0 bg-glow" />
      <div className="relative mx-auto max-w-5xl text-center">
        <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Now in private beta · Series A backed
        </div>
        <h1 className="font-display text-5xl leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
          The connective tissue
          <br />
          for <em className="text-gradient-honey not-italic">modern teams</em>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          Nector unifies your tools, data, and workflows into one intelligent layer —
          so your team spends less time switching tabs and more time shipping.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#cta"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-honey px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition hover:translate-y-[-1px]"
          >
            Start free trial
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href="#product"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-sm text-foreground backdrop-blur transition hover:bg-card"
          >
            Watch the demo
          </a>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  const nodes = [
    { label: "Slack", x: "8%", y: "20%" },
    { label: "Linear", x: "85%", y: "15%" },
    { label: "Notion", x: "15%", y: "75%" },
    { label: "GitHub", x: "78%", y: "78%" },
    { label: "Figma", x: "50%", y: "8%" },
    { label: "Stripe", x: "92%", y: "50%" },
    { label: "HubSpot", x: "5%", y: "50%" },
  ];
  return (
    <div className="relative mx-auto mt-20 h-[420px] max-w-4xl">
      <div className="absolute inset-0 rounded-3xl border border-border bg-card/40 backdrop-blur-sm" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 800 420">
        {nodes.map((n, i) => (
          <line
            key={i}
            x1="400"
            y1="210"
            x2={(parseFloat(n.x) / 100) * 800}
            y2={(parseFloat(n.y) / 100) * 420}
            stroke="oklch(0.82 0.16 78 / 0.3)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        ))}
      </svg>
      {nodes.map((n) => (
        <div
          key={n.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 animate-float-slow rounded-full border border-border bg-card px-4 py-2 text-xs text-muted-foreground shadow-lg"
          style={{ left: n.x, top: n.y, animationDelay: `${Math.random() * 4}s` }}
        >
          {n.label}
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          <div className="absolute inset-0 animate-pulse rounded-full bg-primary/40 blur-2xl" />
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-honey shadow-glow">
            <Logo className="!gap-0 [&_span]:hidden" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Logos() {
  const brands = ["Linear", "Vercel", "Ramp", "Loom", "Notion", "Arc"];
  return (
    <section className="border-y border-border/60 bg-card/20 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-8 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Trusted by teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-70">
          {brands.map((b) => (
            <span key={b} className="font-display text-2xl text-muted-foreground">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    {
      title: "One graph, every tool",
      body: "Connect 80+ apps in minutes. Nector keeps your data in sync across Slack, Linear, Notion, GitHub and more — bidirectionally, in real time.",
    },
    {
      title: "Workflows that think",
      body: "Compose automations with plain English. Our agent reasons across your stack, drafts the work, and waits for your one-tap approval.",
    },
    {
      title: "Context that travels",
      body: "Every message, ticket and doc carries its history. Search anything, open it anywhere, hand it off without losing a thread.",
    },
    {
      title: "Built for trust",
      body: "SOC 2 Type II. End-to-end encryption. Granular role-based access. Your data stays yours — we just make it dance.",
    },
  ];
  return (
    <section id="product" className="px-6 py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-primary">The platform</p>
          <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-6xl">
            Sweet on the outside.
            <br />
            <em className="text-gradient-honey not-italic">Powerful underneath.</em>
          </h2>
        </div>
        <div className="mt-20 grid gap-4 sm:grid-cols-2">
          {items.map((it, i) => (
            <div
              key={it.title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card/60 p-8 transition hover:border-primary/40"
            >
              <div className="mb-12 font-display text-5xl text-primary/40">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-2xl tracking-tight">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.body}</p>
              <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition group-hover:bg-primary/20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { k: "Connect", v: "Plug in your stack with one-click OAuth. We map your schema automatically." },
    { k: "Compose", v: "Describe a workflow in plain language. Nector turns it into a typed, testable pipeline." },
    { k: "Conduct", v: "Run, monitor and iterate. Your team gets the assist; you keep the steering wheel." },
  ];
  return (
    <section id="integrations" className="border-t border-border/60 px-6 py-32">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-primary">How it works</p>
          <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            Three steps to a
            <br />
            quieter inbox.
          </h2>
        </div>
        <div className="space-y-px overflow-hidden rounded-3xl border border-border">
          {steps.map((s, i) => (
            <div
              key={s.k}
              className="grid grid-cols-[auto_1fr] items-baseline gap-8 bg-card/40 p-8 transition hover:bg-card/70"
            >
              <div className="font-display text-3xl text-muted-foreground">
                0{i + 1}
              </div>
              <div>
                <h3 className="font-display text-2xl tracking-tight">{s.k}</h3>
                <p className="mt-2 max-w-lg text-sm text-muted-foreground">{s.v}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const stats = [
    { n: "80+", l: "Native integrations" },
    { n: "12hrs", l: "Saved per teammate / week" },
    { n: "99.99%", l: "Uptime SLA" },
    { n: "4.9/5", l: "Customer rating" },
  ];
  return (
    <section className="border-t border-border/60 px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l}>
            <div className="font-display text-6xl text-gradient-honey">{s.n}</div>
            <div className="mt-2 text-sm text-muted-foreground">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="cta" className="px-6 py-32">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-card/60 p-12 text-center sm:p-20">
        <div className="absolute inset-0 bg-glow" />
        <div className="relative">
          <h2 className="font-display text-5xl leading-tight tracking-tight sm:text-7xl">
            Taste the <em className="text-gradient-honey not-italic">flow.</em>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-muted-foreground">
            Set up your workspace in under five minutes. Free for the first 30 days,
            no card required.
          </p>
          <form className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 rounded-full border border-border bg-background px-5 py-3 text-sm outline-none transition focus:border-primary"
            />
            <button
              type="submit"
              className="rounded-full bg-gradient-honey px-6 py-3 text-sm font-medium text-primary-foreground shadow-glow transition hover:translate-y-[-1px]"
            >
              Request access
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <Logo />
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Nector Labs, Inc. Made with patience and pollen.
        </p>
        <div className="flex gap-6 text-xs text-muted-foreground">
          <a href="#" className="hover:text-foreground">Privacy</a>
          <a href="#" className="hover:text-foreground">Terms</a>
          <a href="#" className="hover:text-foreground">Security</a>
        </div>
      </div>
    </footer>
  );
}
