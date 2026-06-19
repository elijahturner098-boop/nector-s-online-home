import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Nector" },
      { name: "description", content: "Nectar, given a vector. The name is the method: distilled value with magnitude and direction." },
      { property: "og:title", content: "About — Nector" },
      { property: "og:description", content: "Nectar, given a vector. The name is the method." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <section className="bg-navy px-9 py-[74px]">
      <div className="mx-auto max-w-[860px]">
        <span className="eyebrow">About Nector · The name is the method</span>
        <h1 className="m-0 mb-4 mt-3.5 font-display text-[40px] font-extrabold leading-[1.04] text-cream sm:text-[56px]">
          Nectar, given a{" "}
          <span className="text-gold" style={{ fontStyle: "italic" }}>
            vector
          </span>
          .
        </h1>
        <p className="m-0 mb-7 max-w-[680px] font-serif text-[19px] italic leading-relaxed text-mist">
          <strong className="not-italic text-cream">Nectar</strong> — the distilled essence, the
          concentrated value worth extracting.{" "}
          <strong className="not-italic text-cream">Vector</strong> — magnitude and direction.
          Nector draws the real worth out of messy program data and gives it both: a size, in
          dollars, and a direction — attribution, pointing credit exactly where the evidence says
          it belongs.
        </p>
        <p className="m-0 mb-5 font-serif text-xl leading-[1.6] text-fog">
          Impact reporting has rested too long on a quiet fiction: someone decides a program
          offsets a problem, types the number into a deck, and moves on. The figure looks precise.
          It was invented.
        </p>
        <p className="m-0 mb-10 font-serif text-xl leading-[1.6] text-fog">
          Nector replaces the guess with a derivation. We sit between messy program reality and the
          polished language of capital — absorbing raw data, applying peer-reviewed evidence, and
          producing attribution that holds up under due diligence. The founder stops being the
          translator. The platform becomes the translator.
        </p>

        <div className="mb-5 grid gap-5 md:grid-cols-2">
          {[
            { word: "Nectar", body: "The sweetest, most concentrated value — distilled from raw material. Nector extracts the worth buried in program data: the dollar value of impact, the savings created, the cost of doing nothing." },
            { word: "Vector", body: "Magnitude and direction. The formula gives that value a size — in dollars — and a direction — attribution, pointing credit exactly where the evidence supports it. Derived, never assumed." },
          ].map((c) => (
            <div key={c.word} className="bg-gradient-panel rounded-sm border border-border p-7">
              <div className="mb-2.5 flex items-center gap-2.5">
                <span className="font-display text-3xl font-extrabold italic text-gold">{c.word}</span>
                <span className="h-px flex-1 bg-[rgba(194,118,26,0.4)]" />
              </div>
              <p className="m-0 font-serif text-base leading-relaxed text-fog">{c.body}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-[rgba(194,118,26,0.3)] md:grid-cols-3">
          {[
            { k: "Derived", v: "Attribution is an output of the formula, never a parameter going in." },
            { k: "Evidenced", v: "Every figure traces to a peer-reviewed study and your own data." },
            { k: "Validated", v: "Weighed against the socioeconomic reality of the population served." },
          ].map((p) => (
            <div key={p.k} className="bg-navy p-6">
              <h3 className="m-0 mb-2 font-display text-[19px] font-bold text-gold">{p.k}</h3>
              <p className="m-0 font-serif text-sm leading-[1.5] text-mist">{p.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}