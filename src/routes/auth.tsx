import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — Nector" },
      { name: "description", content: "Sign in to your Nector portfolio." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    full_name: "",
    phone: "",
    company: "",
    heard_from: "",
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/dashboard" });
    });
  }, [navigate]);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: {
            emailRedirectTo: `${window.location.origin}/dashboard`,
            data: {
              full_name: form.full_name,
              phone: form.phone,
              company: form.company,
              heard_from: form.heard_from,
            },
          },
        });
        if (error) throw error;
        toast.success("Welcome to Nector");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password,
        });
        if (error) throw error;
      }
      navigate({ to: "/dashboard" });
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  async function googleSignIn() {
    setLoading(true);
    const res = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin + "/dashboard",
    });
    if (res.error) {
      toast.error("Google sign-in failed");
      setLoading(false);
      return;
    }
    if (res.redirected) return;
    navigate({ to: "/dashboard" });
  }

  return (
    <main className="mx-auto flex min-h-[80vh] max-w-[460px] flex-col justify-center px-6 py-14">
      <Link to="/" className="mb-6 self-start text-xs uppercase tracking-[0.18em] text-[var(--fog)] no-underline">
        ← Back
      </Link>
      <h1 className="font-display text-4xl text-cream">
        {mode === "signin" ? "Welcome back" : "Open your portfolio"}
      </h1>
      <p className="mt-2 font-serif text-[15px] text-[var(--mist)]">
        {mode === "signin"
          ? "Sign in to your Nector workspace."
          : "Create an account to track your funded programs."}
      </p>

      <Button
        type="button"
        variant="outline"
        className="mt-7 h-11 w-full border-[var(--mist)]/30 bg-transparent text-cream hover:bg-cream/5"
        onClick={googleSignIn}
        disabled={loading}
      >
        Continue with Google
      </Button>

      <div className="my-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[var(--fog)]">
        <div className="h-px flex-1 bg-[var(--mist)]/20" />
        or email
        <div className="h-px flex-1 bg-[var(--mist)]/20" />
      </div>

      <form onSubmit={onSubmit} className="space-y-3">
        {mode === "signup" && (
          <>
            <Field label="Full name" value={form.full_name} onChange={set("full_name")} required />
            <Field label="Phone" value={form.phone} onChange={set("phone")} type="tel" />
            <Field label="Company" value={form.company} onChange={set("company")} />
            <Field label="How did you hear about us?" value={form.heard_from} onChange={set("heard_from")} />
          </>
        )}
        <Field label="Email" value={form.email} onChange={set("email")} type="email" required />
        <Field label="Password" value={form.password} onChange={set("password")} type="password" required minLength={8} />

        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full bg-[var(--copper)] font-sans text-sm font-bold uppercase tracking-[0.1em] text-ink hover:bg-[var(--gold)]"
        >
          {loading ? "Working…" : mode === "signin" ? "Sign in" : "Create account"}
        </Button>
      </form>

      <button
        type="button"
        onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
        className="mt-5 text-center text-sm text-[var(--mist)] underline-offset-4 hover:underline"
      >
        {mode === "signin" ? "New here? Create an account" : "Already have an account? Sign in"}
      </button>
    </main>
  );
}

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs uppercase tracking-[0.14em] text-[var(--fog)]">{label}</Label>
      <Input
        {...props}
        className="h-11 border-[var(--mist)]/25 bg-[rgba(255,255,255,0.04)] text-cream placeholder:text-[var(--fog)]"
      />
    </div>
  );
}