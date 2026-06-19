import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/founders")({
  head: () => ({
    meta: [
      { title: "For Founders — Nector" },
      { name: "description", content: "You're good at running the program. You're exhausted by reporting it. Nector lifts the translation off your desk." },
      { property: "og:title", content: "For Founders — Nector" },
      { property: "og:description", content: "Raw numbers in, the evidence your funders speak out." },
      { property: "og:url", content: "/founders" },
    ],
    links: [{ rel: "canonical", href: "/founders" }],
  }),
  component: Founders,
});

const cards = [
  { title: "Report once, speak every language", body: "One intake produces grant reports, impact metrics, investor dashboards, and compliance outputs." },
  { title: "Defensible by construction", body: "Every figure traces to a peer-reviewed study and your own data — no invented percentages." },
  { title: "Hours back in your week", body: "Stop rebuilding the same numbers for every funder in a different format." },
  { title: "Credit you actually earned", body: "Need-adjusted and validated against the population you serve." },
];

function Founders() {
  return (
    <section className="bg-gradient-hero px-9 py-[74px]">
      <div className="mx-auto max-w-[1080px]">
        <span className="eyebrow">For founders &amp; program directors</span>
        <h1 className="m-0 mb-4 mt-3.5 max-w-[760px] font-display text-[40px] font-extrabold leading-[1.05] text-cream sm:text-[54px]">
          You're good at running the program.
          <br />
          You're exhausted by reporting it.
        </h1>
        <p className="m-0 mb-12 max-w-[620px] font-serif text-xl leading-relaxed text-fog">
          Nector lifts the translation off your desk — raw numbers in, the evidence your funders
          speak out.
        </p>
        <div className="mb-11 grid gap-5 md:grid-cols-2">
          {cards.map((c) => (
            <div key={c.title} className="rounded-sm bg-cream p-7 text-ink">
              <h3 className="m-0 mb-2 font-display text-[22px] font-bold">{c.title}</h3>
              <p className="m-0 font-serif text-[15px] leading-[1.55] text-[#5a5048]">{c.body}</p>
            </div>
          ))}
        </div>
        <Link
          to="/contact"
          className="bg-gradient-copper inline-block rounded-sm px-8 py-4 font-sans text-[13px] font-bold uppercase tracking-[0.08em] text-ink no-underline shadow-copper"
        >
          Request access →
        </Link>
      </div>
    </section>
  );
}