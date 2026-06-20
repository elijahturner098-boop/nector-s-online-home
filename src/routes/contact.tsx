import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Request Access — Nector" },
      { name: "description", content: "Hand us your raw data. Get back the evidence your funders already speak." },
      { property: "og:title", content: "Request Access — Nector" },
      { property: "og:description", content: "Tell us about your program and we'll be in touch." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", org: "", role: "", email: "", message: "" });

  const field = (k: keyof typeof form, placeholder: string) => (
    <input
      placeholder={placeholder}
      value={form[k]}
      onChange={(e) => setForm({ ...form, [k]: e.target.value })}
      className="w-full rounded-sm border border-[#d8cba8] bg-white px-3.5 py-3 font-serif text-base text-ink outline-none focus:border-copper"
    />
  );

  return (
    <section className="bg-gradient-hero min-h-[70vh] px-9 py-[74px]">
      <div className="mx-auto max-w-[620px]">
        <span className="eyebrow">Request access</span>
        <h1 className="m-0 mb-3.5 mt-3.5 font-display text-[40px] font-extrabold leading-[1.05] text-cream sm:text-[48px]">
          Hand us your raw data.
        </h1>
        <p className="m-0 mb-9 font-serif text-[19px] leading-relaxed text-mist">
          Get back the evidence your funders already speak. Tell us about your program and we'll
          be in touch.
        </p>

        {sent ? (
          <div className="rounded-sm bg-cream p-10 text-center text-ink">
            <div className="mb-2 font-display text-3xl font-extrabold text-[#7a4a16]">
              Thank you.
            </div>
            <p className="m-0 font-serif text-[17px] text-[#5a5048]">
              We've received your request and will reach out shortly.
            </p>
          </div>
        ) : (
          <form
            className="flex flex-col gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (submitting) return;
              setSubmitting(true);
              const { error } = await supabase.from("contact_requests").insert({
                name: form.name.trim(),
                organization: form.org.trim() || null,
                role: form.role.trim() || null,
                email: form.email.trim(),
                message: form.message.trim() || null,
                source: "website",
              });
              setSubmitting(false);
              if (error) {
                toast.error("Something went wrong. Please try again.");
                return;
              }
              setSent(true);
            }}
          >
            {field("name", "Name")}
            {field("org", "Organization")}
            {field("role", "Role")}
            {field("email", "Email")}
            <textarea
              placeholder="Tell us about your program (optional)"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={4}
              className="w-full rounded-sm border border-[#d8cba8] bg-white px-3.5 py-3 font-serif text-base text-ink outline-none focus:border-copper"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-gradient-copper mt-1.5 cursor-pointer rounded-sm border-none px-6 py-4 font-sans text-[13px] font-extrabold uppercase tracking-[0.1em] text-ink disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Request access"}
            </button>
            <p className="m-0 mt-1 text-center font-serif text-[13px] italic text-[#7d93a3]">
              We'll respond from the Nector desk within two business days.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}