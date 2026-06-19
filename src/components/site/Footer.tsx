import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="border-t border-border bg-navy-deep px-9 pb-7 pt-12">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-[300px]">
            <div className="mb-3 flex items-center gap-2.5">
              <svg viewBox="0 0 120 120" width="22" height="22" aria-hidden="true">
                <rect x="14" y="14" width="20" height="92" fill="var(--cream)" />
                <rect x="86" y="14" width="20" height="92" fill="var(--cream)" />
                <polygon points="14,14 34,14 106,106 86,106" fill="var(--gold)" />
                <polygon points="58,46 66,46 66,74 58,74" fill="var(--navy-deep)" />
              </svg>
              <span className="font-display text-lg font-bold text-cream">Nector</span>
            </div>
            <p className="m-0 font-serif text-sm leading-relaxed text-[#7d93a3]">
              Impact Valuation Intelligence. Attribution derived, not assumed.
            </p>
          </div>
          <div className="flex gap-12 font-sans text-[13px]">
            <FooterCol title="Product">
              <Link to="/how-it-works" className="text-fog no-underline hover:text-gold">How It Works</Link>
              <Link to="/funders" className="text-fog no-underline hover:text-gold">For Funders</Link>
              <Link to="/founders" className="text-fog no-underline hover:text-gold">For Founders</Link>
            </FooterCol>
            <FooterCol title="Company">
              <Link to="/about" className="text-fog no-underline hover:text-gold">About</Link>
              <Link to="/contact" className="text-fog no-underline hover:text-gold">Contact</Link>
            </FooterCol>
          </div>
        </div>
        <div className="my-4 mt-7 h-px bg-[rgba(194,118,26,0.25)]" />
        <p className="m-0 font-sans text-[10.5px] tracking-[0.06em] text-[#5a6b78]">
          © {new Date().getFullYear()} Nector · Impact Valuation Intelligence
        </p>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-gold">{title}</span>
      {children}
    </div>
  );
}