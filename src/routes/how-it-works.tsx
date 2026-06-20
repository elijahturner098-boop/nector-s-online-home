import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works — Nector" },
      { name: "description", content: "Five stages from messy program data to investor-ready attribution." },
      { property: "og:title", content: "How It Works — Nector" },
      { property: "og:description", content: "Five stages, messy to investor-ready." },
      { property: "og:url", content: "/how-it-works" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
  component: HowItWorks,
});

const stages = [
  { n: "01", k: "Intake", title: "Raw data", body: "Participants, geography, duration, spend.", dark: false },
  { n: "02", k: "Composites", title: "Studies applied", body: "Peer-reviewed evidence, quality-weighted across the pool.", dark: false },
  { n: "03", k: "Valuation", title: "Value modelled", body: "Outcomes, savings, and the cost of inaction translated into capital language.", dark: true },
  { n: "04", k: "Attribution", title: "Derived, not declared", body: "Discounted by the strength of the underlying evidence — no guessed percentages.", dark: true },
  { n: "05", k: "Indicators", title: "Funder-ready", body: "The exact metrics funders ask for.", dark: false },
];

const pillars = [
  { tag: "Editorial", title: "Source-cited", body: "Every indicator carries its provenance — the study, the method, the date." },
  { tag: "Honest", title: "Uncertainty priced in", body: "The evidence discount is a feature. We never imply certainty we lack." },
  { tag: "Operational", title: "Audit-ready", body: "Outputs land in the language philanthropy, capital, and government already use." },
];

function HowItWorks() {
  return (
    <section className="bg-navy px-9 py-[74px]">
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center">
          <span className="eyebrow">How it works</span>
        </div>
        <h1 className="m-0 mb-3.5 mt-2 text-center font-display text-[40px] font-extrabold text-cream sm:text-[52px]">
          Five stages, messy to investor-ready.
        </h1>
        <p className="mx-auto mb-13 mt-0 max-w-[640px] text-center font-serif text-[19px] text-mist">
          Program reality on one end, the polished language of capital on the other.
        </p>
        <div className="mb-15 mt-10 grid gap-3.5 md:grid-cols-5">
          {stages.map((s) => (
            <div
              key={s.n}
              className={
                s.dark
                  ? "bg-gradient-panel rounded-sm border border-border p-5 text-cream"
                  : "rounded-sm bg-cream p-5 text-ink"
              }
            >
              <span
                className="font-sans text-[11px] font-black"
                style={{ color: s.dark ? "var(--gold)" : "var(--copper)" }}
              >
                {s.n} · {s.k.toUpperCase()}
              </span>
              <h3 className="m-0 mb-1.5 mt-2 font-display text-[19px] font-bold">{s.title}</h3>
              <p
                className="m-0 font-serif text-[13.5px] leading-snug"
                style={{ color: s.dark ? "#b9c6d1" : "#5a5048" }}
              >
                {s.body}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-11 grid gap-px overflow-hidden rounded-sm bg-[#e0d6c0] md:grid-cols-3">
          {pillars.map((c) => (
            <div key={c.tag} className="bg-cream p-6 text-ink">
              <span className="font-sans text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-copper">
                {c.tag}
              </span>
              <h3 className="m-0 mb-1.5 mt-2 font-display text-[21px] font-bold">
                {c.title}
              </h3>
              <p className="m-0 font-serif text-sm leading-[1.5] text-[#5a5048]">{c.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-11 text-center">
          <Link
            to="/contact"
            className="bg-gradient-copper inline-block rounded-sm px-8 py-4 font-sans text-[13px] font-bold uppercase tracking-[0.08em] text-ink no-underline shadow-copper"
          >
            Try it in the Studio →
          </Link>
        </div>
      </div>
    </section>
  );
}