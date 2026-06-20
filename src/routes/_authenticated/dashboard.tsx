import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Plus, Trash2, LogOut, Mail } from "lucide-react";

type Program = {
  id: string;
  name: string;
  organization: string | null;
  sector: string | null;
  funded_amount: number | null;
  impact_score: number | null;
  status: string;
  notes: string | null;
  created_at: string;
};

type ContactRequest = {
  id: string;
  name: string;
  organization: string | null;
  role: string | null;
  email: string;
  message: string | null;
  status: string;
  source: string;
  created_at: string;
};

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [{ title: "Portfolio — Nector" }],
  }),
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [profile, setProfile] = useState<{ full_name: string | null; company: string | null } | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: p } = await supabase
        .from("profiles")
        .select("full_name, company")
        .eq("id", data.user.id)
        .maybeSingle();
      setProfile(p);
    });
  }, []);

  const { data: programs = [], isLoading } = useQuery({
    queryKey: ["programs"],
    queryFn: async (): Promise<Program[]> => {
      const { data, error } = await supabase
        .from("portfolio_programs")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as Program[];
    },
  });

  const { data: requests = [], isLoading: loadingRequests } = useQuery({
    queryKey: ["contact_requests"],
    queryFn: async (): Promise<ContactRequest[]> => {
      const { data, error } = await supabase
        .from("contact_requests")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as ContactRequest[];
    },
  });

  const setRequestStatus = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("contact_requests").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["contact_requests"] }),
  });

  const stats = useMemo(() => {
    const totalFunded = programs.reduce((s, p) => s + Number(p.funded_amount ?? 0), 0);
    const scored = programs.filter((p) => p.impact_score != null);
    const avgImpact =
      scored.length > 0 ? scored.reduce((s, p) => s + Number(p.impact_score ?? 0), 0) / scored.length : 0;
    const active = programs.filter((p) => p.status === "active").length;
    return { totalFunded, avgImpact, active, total: programs.length };
  }, [programs]);

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("portfolio_programs").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["programs"] });
      toast.success("Program removed");
    },
  });

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <main className="mx-auto max-w-[1200px] px-6 py-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--mist)]/15 pb-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--copper)]">Funder portfolio</p>
          <h1 className="mt-1 font-display text-4xl text-cream">
            {profile?.full_name ? `Welcome, ${profile.full_name.split(" ")[0]}` : "Your portfolio"}
          </h1>
          {profile?.company && (
            <p className="mt-1 font-serif text-sm text-[var(--mist)]">{profile.company}</p>
          )}
        </div>
        <div className="flex gap-2">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[var(--copper)] text-ink hover:bg-[var(--gold)]">
                <Plus className="mr-1 h-4 w-4" /> Add program
              </Button>
            </DialogTrigger>
            <AddProgramDialog onDone={() => setOpen(false)} />
          </Dialog>
          <Button variant="outline" onClick={signOut} className="border-[var(--mist)]/30 bg-transparent text-cream hover:bg-cream/5">
            <LogOut className="mr-1 h-4 w-4" /> Sign out
          </Button>
        </div>
      </header>

      <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat label="Programs" value={String(stats.total)} />
        <Stat label="Active" value={String(stats.active)} />
        <Stat label="Total funded" value={`$${formatNum(stats.totalFunded)}`} />
        <Stat label="Avg impact" value={stats.avgImpact ? stats.avgImpact.toFixed(1) : "—"} />
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl text-cream">Funded programs</h2>
        {isLoading ? (
          <p className="mt-6 text-[var(--mist)]">Loading…</p>
        ) : programs.length === 0 ? (
          <div className="mt-6 rounded border border-dashed border-[var(--mist)]/25 p-12 text-center">
            <p className="font-serif text-[var(--mist)]">No programs yet. Add your first to start tracking impact.</p>
          </div>
        ) : (
          <div className="mt-5 overflow-hidden rounded border border-[var(--mist)]/15">
            <table className="w-full text-left font-sans text-sm">
              <thead className="bg-[rgba(255,255,255,0.04)] text-[11px] uppercase tracking-[0.14em] text-[var(--fog)]">
                <tr>
                  <th className="px-4 py-3">Program</th>
                  <th className="px-4 py-3">Sector</th>
                  <th className="px-4 py-3 text-right">Funded</th>
                  <th className="px-4 py-3 text-right">Impact</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {programs.map((p) => (
                  <tr key={p.id} className="border-t border-[var(--mist)]/10 text-cream">
                    <td className="px-4 py-3">
                      <div className="font-semibold">{p.name}</div>
                      {p.organization && <div className="text-xs text-[var(--fog)]">{p.organization}</div>}
                    </td>
                    <td className="px-4 py-3 text-[var(--mist)]">{p.sector ?? "—"}</td>
                    <td className="px-4 py-3 text-right">${formatNum(Number(p.funded_amount ?? 0))}</td>
                    <td className="px-4 py-3 text-right text-[var(--gold)]">
                      {p.impact_score != null ? Number(p.impact_score).toFixed(1) : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-sm bg-[rgba(239,178,87,0.12)] px-2 py-0.5 text-[11px] uppercase tracking-wider text-[var(--gold)]">
                        {p.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => del.mutate(p.id)}
                        className="text-[var(--fog)] hover:text-[var(--copper)]"
                        aria-label="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="mt-12">
        <div className="flex items-center gap-3">
          <Mail className="h-5 w-5 text-[var(--gold)]" />
          <h2 className="font-display text-2xl text-cream">Incoming requests</h2>
          {requests.filter((r) => r.status === "new").length > 0 && (
            <span className="rounded-sm bg-[var(--copper)] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-ink">
              {requests.filter((r) => r.status === "new").length} new
            </span>
          )}
        </div>
        {loadingRequests ? (
          <p className="mt-6 text-[var(--mist)]">Loading…</p>
        ) : requests.length === 0 ? (
          <div className="mt-6 rounded border border-dashed border-[var(--mist)]/25 p-10 text-center">
            <p className="font-serif text-[var(--mist)]">No requests yet. Submissions from the website's contact form will appear here.</p>
          </div>
        ) : (
          <div className="mt-5 space-y-3">
            {requests.map((r) => (
              <div key={r.id} className="rounded border border-[var(--mist)]/15 bg-[rgba(255,255,255,0.02)] p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display text-lg text-cream">{r.name}</span>
                      {r.status === "new" && (
                        <span className="rounded-sm bg-[rgba(239,178,87,0.18)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--gold)]">New</span>
                      )}
                    </div>
                    <a href={`mailto:${r.email}`} className="font-sans text-sm text-[var(--gold)] hover:underline">{r.email}</a>
                    <p className="mt-0.5 font-serif text-sm text-[var(--mist)]">
                      {[r.role, r.organization].filter(Boolean).join(" · ") || "—"}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xs text-[var(--fog)]">{new Date(r.created_at).toLocaleString()}</span>
                    <select
                      value={r.status}
                      onChange={(e) => setRequestStatus.mutate({ id: r.id, status: e.target.value })}
                      className="rounded-sm border border-[var(--mist)]/25 bg-navy px-2 py-1 text-xs text-cream"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>
                {r.message && (
                  <p className="mt-3 whitespace-pre-wrap border-t border-[var(--mist)]/10 pt-3 font-serif text-sm text-[var(--mist)]">
                    {r.message}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded border border-[var(--mist)]/15 bg-[rgba(255,255,255,0.02)] p-5">
      <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--fog)]">{label}</p>
      <p className="mt-2 font-display text-3xl text-cream">{value}</p>
    </div>
  );
}

function formatNum(n: number) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);
}

function AddProgramDialog({ onDone }: { onDone: () => void }) {
  const qc = useQueryClient();
  const [f, setF] = useState({
    name: "",
    organization: "",
    sector: "",
    funded_amount: "",
    impact_score: "",
    status: "active",
    notes: "",
  });
  const [saving, setSaving] = useState(false);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) throw new Error("Not signed in");
      const { error } = await supabase.from("portfolio_programs").insert({
        user_id: u.user.id,
        name: f.name.trim(),
        organization: f.organization.trim() || null,
        sector: f.sector.trim() || null,
        funded_amount: f.funded_amount ? Number(f.funded_amount) : 0,
        impact_score: f.impact_score ? Number(f.impact_score) : null,
        status: f.status,
        notes: f.notes.trim() || null,
      });
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["programs"] });
      toast.success("Program added");
      onDone();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to add");
    } finally {
      setSaving(false);
    }
  }

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((s) => ({ ...s, [k]: e.target.value }));

  return (
    <DialogContent className="border-[var(--mist)]/20 bg-navy text-cream sm:max-w-[480px]">
      <DialogHeader>
        <DialogTitle className="font-display text-2xl">Add a funded program</DialogTitle>
      </DialogHeader>
      <form onSubmit={save} className="space-y-3">
        <Row label="Program name" required>
          <Input required maxLength={120} value={f.name} onChange={set("name")} />
        </Row>
        <Row label="Organization">
          <Input maxLength={120} value={f.organization} onChange={set("organization")} />
        </Row>
        <div className="grid grid-cols-2 gap-3">
          <Row label="Sector">
            <Input value={f.sector} onChange={set("sector")} maxLength={80} />
          </Row>
          <Row label="Status">
            <Input value={f.status} onChange={set("status")} maxLength={40} />
          </Row>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Row label="Funded amount ($)">
            <Input type="number" min="0" step="any" value={f.funded_amount} onChange={set("funded_amount")} />
          </Row>
          <Row label="Impact score (0–10)">
            <Input type="number" min="0" max="10" step="0.1" value={f.impact_score} onChange={set("impact_score")} />
          </Row>
        </div>
        <Row label="Notes">
          <Textarea rows={3} maxLength={1000} value={f.notes} onChange={set("notes")} />
        </Row>
        <DialogFooter>
          <Button type="submit" disabled={saving} className="bg-[var(--copper)] text-ink hover:bg-[var(--gold)]">
            {saving ? "Saving…" : "Add program"}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}

function Row({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs uppercase tracking-[0.14em] text-[var(--fog)]">
        {label} {required && <span className="text-[var(--copper)]">*</span>}
      </Label>
      {children}
    </div>
  );
}