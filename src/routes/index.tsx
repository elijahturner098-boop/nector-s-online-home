import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nector — Impact Valuation Intelligence" },
      { name: "description", content: "Raw program data in. Investor-ready attribution out. Nector derives attribution from the formula — never a number you guessed." },
      { property: "og:title", content: "Nector — Impact Valuation Intelligence" },
      { property: "og:description", content: "Raw program data in. Investor-ready attribution out." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Ticker />
      <BurdenTransfer />
      <Formula />
      <Audiences />
    </>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-hero px-9 pb-[70px] pt-[84px]">
      <div className="mx-auto grid max-w-[1180px] items-center gap-[54px] md:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-px w-10 bg-copper" />
            <span className="eyebrow">Impact Valuation Intelligence</span>
          </div>
          <h1 className="m-0 mb-5 font-display text-[44px] font-extrabold leading-[1.03] tracking-[-0.01em] text-cream sm:text-[62px]">
            Raw program data in.
            <br />
            <em className="font-semibold not-italic text-gold" style={{ fontStyle: "italic" }}>
              Investor-ready
            </em>{" "}
            attribution out.
          </h1>
          <p className="m-0 mb-8 max-w-[520px] font-serif text-lg leading-relaxed text-fog sm:text-xl">
            Nector turns raw program data into the impact evidence your funders already speak.
            Attribution is <em>derived</em> by the formula — never a number you guessed and typed in.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link
              to="/contact"
              className="bg-gradient-copper rounded-sm px-6 py-3.5 font-sans text-[13px] font-bold uppercase tracking-[0.08em] text-ink no-underline shadow-copper"
            >
              Open the Studio →
            </Link>
            <Link
              to="/how-it-works"
              className="rounded-sm border border-[rgba(239,178,87,0.5)] px-6 py-3.5 font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-gold no-underline"
            >
              How it works
            </Link>
          </div>
        </div>
        <FormulaCard />
      </div>
    </section>
  );
}

function FormulaCard() {
  return (
    <div className="bg-gradient-panel flex aspect-[4/5] flex-col items-center justify-center gap-6 rounded-sm border border-border p-8 text-center">
      <span className="eyebrow">The derivation</span>
      <div className="flex flex-wrap items-center justify-center gap-4 font-display text-cream">
        <span className="text-[28px] italic text-gold">Attribution&nbsp;%</span>
        <span className="text-3xl text-mist">=</span>
        <span className="inline-flex flex-col items-center">
          <span className="border-b-2 border-mist pb-1.5 text-[22px] italic text-mist">1</span>
          <span className="pt-1.5 text-[26px] italic text-gold">y</span>
        </span>
        <span className="text-3xl text-mist">×</span>
        <span className="inline-flex flex-col items-center">
          <span className="border-b-2 border-gold px-4 pb-2 text-3xl">A&nbsp;+&nbsp;B</span>
          <span className="pt-2 text-3xl">C</span>
        </span>
      </div>
      <p className="m-0 max-w-[260px] font-serif text-sm italic text-mist">
        Evidence-weighted ratio of value created to the cost of doing nothing.
      </p>
    </div>
  );
}

function Ticker() {
  const items = [
    "Attribution Derived, Not Assumed",
    "·",
    "The founder stops being the translator",
    "·",
    "Impact ＋ Savings ÷ Cost of Inaction",
    "·",
    "Evidence-Weighted",
    "·",
  ];
  return (
    <div className="overflow-hidden border-y border-border bg-navy-deep py-3">
      <div className="animate-ticker flex w-max font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold">
        {[0, 1].map((k) => (
          <span key={k} className="flex gap-12 pr-12" aria-hidden={k === 1}>
            {items.map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

function BurdenTransfer() {
  return (
    <section className="bg-cream px-9 py-20 text-ink">
      <div className="mx-auto max-w-[820px] text-center">
        <span className="eyebrow eyebrow-copper">Burden transfer</span>
        <h2 className="m-0 mb-4 mt-3.5 font-display text-[34px] font-extrabold leading-[1.08] sm:text-[44px]">
          The founder stops being the translator.
          <br />
          The platform becomes the translator.
        </h2>
        <p className="m-0 font-serif text-[19px] leading-[1.6] text-[#5a5048]">
          Small teams spend their scarcest hours turning program reality into grant reports, impact
          metrics, investor dashboards, and compliance outputs. Nector absorbs the raw data and
          produces the indicators philanthropy, private capital, and government actually ask for.
        </p>
      </div>
    </section>
  );
}

function Formula() {
  return (
    <section className="bg-navy px-9 py-[78px]">
      <div className="mx-auto grid max-w-[1180px] items-center gap-[50px] md:grid-cols-[0.85fr_1.15fr]">
        <div>
          <span className="eyebrow">The formula</span>
          <h2 className="m-0 mb-4 mt-3.5 font-display text-[32px] font-bold leading-tight text-cream sm:text-[40px]">
            Attribution, derived.
          </h2>
          <p className="m-0 mb-6 font-serif text-lg leading-relaxed text-mist">
            Every other tool asks you to decide the attribution percentage. Nector computes it from
            the ratio of evidenced value to the cost of inaction, discounted by the strength of the
            evidence.
          </p>
          <Link
            to="/how-it-works"
            className="inline-block border-b border-copper pb-1 font-sans text-[12.5px] font-bold uppercase tracking-[0.1em] text-gold no-underline"
          >
            See the method →
          </Link>
        </div>
        <div className="bg-gradient-panel flex flex-wrap items-center justify-center gap-6 rounded-sm border border-border p-11 font-display text-cream">
          <span className="text-[28px] italic text-gold">Attribution&nbsp;%</span>
          <span className="text-[34px]">=</span>
          <span className="inline-flex flex-col items-center">
            <span className="border-b-2 border-mist pb-2 text-[22px] italic text-mist">1</span>
            <span className="pt-2 text-[26px] italic text-gold">y</span>
          </span>
          <span className="text-3xl text-mist">×</span>
          <span className="inline-flex flex-col items-center">
            <span className="border-b-2 border-gold px-4 pb-2.5 text-3xl">A&nbsp;+&nbsp;B</span>
            <span className="pt-2.5 text-3xl">C</span>
          </span>
        </div>
      </div>
    </section>
  );
}

function Audiences() {
  const cards = [
    { tag: "Philanthropy", title: "The program officer", body: "Cost per outcome, SROI, counterfactual attribution, evidence grade." },
    { tag: "Private Capital", title: "The impact investor", body: "Impact multiple, risk-adjusted attribution, downside, 95% CI." },
    { tag: "Government", title: "The contract manager", body: "Avoided expenditure, per-capita savings, compliance, audit trail." },
  ];
  return (
    <section className="bg-cream px-9 py-[78px] text-ink">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-11 text-center">
          <span className="eyebrow eyebrow-copper">One engine · three audiences</span>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.tag} className="rounded-sm bg-navy p-7 text-cream">
              <span className="font-sans text-[11px] font-black uppercase tracking-[0.14em] text-gold">
                {c.tag}
              </span>
              <h3 className="m-0 mb-3 mt-2.5 font-display text-[21px] font-bold">{c.title}</h3>
              <p className="m-0 font-serif text-[15px] leading-[1.5] text-mist">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
