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
  { n: "02", k: "Composites", title: "Studies applied", body: "Peer-reviewed formulas, quality-weighted.", dark: false },
  { n: "03", k: "Values", title: "A · B · C", body: "Impact, savings, cost of inaction.", dark: true },
  { n: "04", k: "Attribution", title: "Derived %", body: "The ratio, discounted by evidence.", dark: true },
  { n: "05", k: "Indicators", title: "Funder-ready", body: "The exact metrics funders ask for.", dark: false },
];

const abc = [
  { letter: "A", title: "Impact Value", body: "Study formulas applied to your data, quality-weighted across the pool." },
  { letter: "B", title: "Government Savings", body: "Avoided public expenditure the program prevents." },
  { letter: "C", title: "Cost of Inaction", body: "The compounding fiscal liability of doing nothing, as a growing annuity." },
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
          {abc.map((c) => (
            <div key={c.letter} className="bg-cream p-6 text-ink">
              <div className="font-display text-[34px] font-extrabold text-copper">{c.letter}</div>
              <h3 className="m-0 mb-1.5 mt-2 font-sans text-[15px] font-extrabold uppercase">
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