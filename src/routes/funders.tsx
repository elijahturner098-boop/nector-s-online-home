import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/funders")({
  head: () => ({
    meta: [
      { title: "For Funders — Nector" },
      { name: "description", content: "Attribution you can trust — because it's derived. Not typed in." },
      { property: "og:title", content: "For Funders — Nector" },
      { property: "og:description", content: "Attribution emerges from the evidence, validated against the population served." },
      { property: "og:url", content: "/funders" },
    ],
    links: [{ rel: "canonical", href: "/funders" }],
  }),
  component: Funders,
});

const cols = [
  {
    tag: "Philanthropy",
    items: ["Cost per outcome", "Social Return on Investment", "Counterfactual attribution", "Evidence grade"],
  },
  {
    tag: "Private Capital",
    items: ["Impact multiple of money", "Risk-adjusted attribution", "Downside: cost of inaction", "95% confidence interval"],
  },
  {
    tag: "Government",
    items: ["Avoided public expenditure", "Per-capita savings", "Compliance-ready attribution", "Full audit trail"],
  },
];

function Funders() {
  return (
    <section className="bg-cream px-9 py-[74px] text-ink">
      <div className="mx-auto max-w-[1080px]">
        <span className="eyebrow eyebrow-copper">For funders &amp; investors</span>
        <h1 className="m-0 mb-4 mt-3.5 max-w-[780px] font-display text-[40px] font-extrabold leading-[1.05] sm:text-[54px]">
          Attribution you can trust — because it's derived.
        </h1>
        <p className="m-0 mb-12 max-w-[640px] font-serif text-xl leading-relaxed text-[#5a5048]">
          No one typed in the percentage. It emerges from the ratio of evidenced value to the cost
          of inaction, discounted by the strength of the evidence and validated against the
          population served.
        </p>
        <div className="mb-11 grid gap-5 md:grid-cols-3">
          {cols.map((c) => (
            <div key={c.tag} className="rounded-sm bg-navy p-7 text-cream">
              <span className="font-sans text-[11px] font-black uppercase tracking-[0.14em] text-gold">
                {c.tag}
              </span>
              <div className="mt-3.5 flex flex-col gap-2.5 font-serif text-[15px] text-fog">
                {c.items.map((it) => (
                  <span key={it} className="border-t border-[rgba(194,118,26,0.35)] pt-2.5">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <Link
          to="/contact"
          className="inline-block rounded-sm border border-copper px-7 py-3.5 font-sans text-[13px] font-bold uppercase tracking-[0.08em] text-[#7a4a16] no-underline"
        >
          See a derivation →
        </Link>
      </div>
    </section>
  );
}