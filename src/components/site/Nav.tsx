import { Link, useRouterState } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { useAuth } from "@/hooks/use-auth";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/founders", label: "For Founders" },
  { to: "/funders", label: "For Funders" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user } = useAuth();
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/auth")) return null;
  return (
    <div className="sticky top-0 z-50 border-b border-border bg-[rgba(6,43,70,0.94)] backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-9 py-3.5">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <Logo />
          <span className="font-display text-[21px] font-extrabold text-cream">Nector</span>
        </Link>
        <nav className="hidden items-center gap-7 font-sans text-[12px] font-semibold uppercase tracking-[0.1em] md:flex">
          {LINKS.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className="pb-[3px] no-underline transition"
                style={{
                  color: active ? "var(--gold)" : "var(--fog)",
                  borderBottom: `1px solid ${active ? "var(--copper)" : "transparent"}`,
                }}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <Link
          to={user ? "/dashboard" : "/auth"}
          className="bg-gradient-copper rounded-sm px-4 py-2 font-sans text-[12px] font-bold uppercase tracking-[0.08em] text-ink no-underline"
          style={{ background: "linear-gradient(135deg, var(--copper), var(--gold))" }}
        >
          {user ? "Open Portfolio" : "Sign in"}
        </Link>
      </div>
    </div>
  );
}