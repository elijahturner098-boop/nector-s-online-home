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
        <ProofCard />
      </div>
    </section>
  );
}

function ProofCard() {
  return (
    <div className="bg-gradient-panel flex aspect-[4/5] flex-col justify-between gap-6 rounded-sm border border-border p-9">
      <span className="eyebrow">From the masthead</span>
      <div className="flex flex-col gap-5">
        <p className="m-0 font-display text-[26px] font-semibold italic leading-[1.18] text-cream sm:text-[30px]">
          &ldquo;Attribution derived,<br/>not assumed.&rdquo;
        </p>
        <div className="h-px w-16 bg-copper" />
        <p className="m-0 font-serif text-[15.5px] leading-[1.55] text-mist">
          Hand us your raw program data. We return the indicators philanthropy, private capital,
          and government already speak — evidence-weighted, source-cited, audit-ready.
        </p>
      </div>
      <div className="grid grid-cols-3 gap-3 border-t border-[rgba(194,118,26,0.3)] pt-5 font-sans text-[10px] font-bold uppercase tracking-[0.14em] text-gold">
        <span>Philanthropy</span>
        <span>Private Capital</span>
        <span>Government</span>
      </div>
    </div>
  );
}

function Ticker() {
  const items = [
    "Attribution Derived, Not Assumed",
    "·",
    "The founder stops being the translator",
    "·",
    "Editorial, exact, quietly confident",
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
