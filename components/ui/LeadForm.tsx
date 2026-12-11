"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { Loader2, Send } from "lucide-react";
import type { FormConfig } from "@/data/siteData";

const base = "w-full rounded-lg border border-ink/15 bg-white px-4 py-3.5 text-[15px] text-ink outline-none transition placeholder:text-ink/40 focus:border-brand focus:ring-4 focus:ring-brand/15";

export const LeadForm = ({ config, className = "" }: { config: FormConfig; className?: string }) => {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    // Hook your backend / email service here (fetch POST). Demo: simulate and redirect.
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries());
    console.info("[LeadForm]", config.type, payload);
    setTimeout(() => router.push(`/thank-you?type=${config.type}`), 700);
  };

  return (
    <form onSubmit={onSubmit} className={`grid gap-5 sm:grid-cols-2 ${className}`}>
      {config.fields.map((f) => {
        const wide = f.type === "textarea";
        return (
          <label key={f.name} className={wide ? "sm:col-span-2" : ""}>
            <span className="mb-2 block text-sm font-bold text-ink">{f.label}{f.required && <span className="text-brand"> *</span>}</span>
            {f.type === "textarea" ? (
              <textarea name={f.name} required={f.required} rows={5} placeholder={f.placeholder} className={base} />
            ) : f.type === "select" ? (
              <select name={f.name} required={f.required} defaultValue="" className={base}>
                <option value="" disabled>Select an option</option>
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input name={f.name} type={f.type} required={f.required} placeholder={f.placeholder} className={base} />
            )}
          </label>
        );
      })}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={busy} arrow={false}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 transition group-hover:translate-x-1" />}
          {busy ? "Sending..." : config.submit}
        </Button>
      </div>
    </form>
  );
};
