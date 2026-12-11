"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { Heart, Lock } from "lucide-react";
import { donatePage as d, formatUSD, cn } from "@/data/siteData";

const field = "w-full rounded-lg border border-ink/15 bg-white px-4 py-3.5 text-[15px] outline-none transition placeholder:text-ink/40 focus:border-brand focus:ring-4 focus:ring-brand/15";

export const DonateWidget = ({ initialCause }: { initialCause?: string }) => {
  const router = useRouter();
  const [freq, setFreq] = useState(d.frequencies[0].id);
  const [amount, setAmount] = useState<number>(d.amounts[1].value);
  const [custom, setCustom] = useState("");
  const total = custom ? Number(custom) || 0 : amount;
  const impact = d.amounts.find((a) => a.value === amount)?.impact;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (total < 5) return;
    // Connect Razorpay / Stripe / PayU here. Demo flow redirects to the thank-you page.
    console.info("[Donate]", { freq, total, ...Object.fromEntries(new FormData(e.currentTarget).entries()) });
    router.push("/thank-you?type=donate");
  };

  return (
    <form onSubmit={onSubmit} className="panel panel-white panel-lg shadow-md">
      <div role="tablist" aria-label="Donation frequency" className="mb-8 grid grid-cols-2 rounded-lg bg-mist p-1.5">
        {d.frequencies.map((f) => <button key={f.id} role="tab" aria-selected={freq === f.id} type="button" onClick={() => setFreq(f.id)} className={cn("rounded-md py-3 text-sm font-extrabold transition", freq === f.id ? "bg-brand text-white shadow-lg" : "text-ink/70")}>{f.label}</button>)}
      </div>
      <p className="mb-3 text-sm font-extrabold uppercase tracking-wider text-ink/60">Choose amount</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {d.amounts.map((a) => (
          <button key={a.value} type="button" onClick={() => { setAmount(a.value); setCustom(""); }} aria-pressed={!custom && amount === a.value}
            className={cn("rounded-2xl border-2 py-4 font-heading text-xl font-extrabold transition", !custom && amount === a.value ? "border-brand bg-brand/10 text-brand" : "border-ink/10 text-navy hover:border-brand/50")}>{formatUSD(a.value)}</button>
        ))}
        <input aria-label="Custom amount in dollars" inputMode="numeric" value={custom} onChange={(e) => setCustom(e.target.value.replace(/\D/g, ""))} placeholder="Other $" className={cn(field, "text-center font-bold")} />
      </div>
      {!custom && impact && <p className="mt-4 flex items-center gap-2 rounded-xl bg-peach px-4 py-3 text-sm font-bold text-navy"><Heart className="h-4 w-4 shrink-0 fill-brand text-brand" />{impact}</p>}

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Full name *" className={field} aria-label="Full name" />
        <input name="email" type="email" required placeholder="Email *" className={field} aria-label="Email" />
        <input name="phone" type="tel" required placeholder="Phone *" className={field} aria-label="Phone" />
        <input name="address" placeholder="Address (for tax receipt)" className={field} aria-label="Address" />
        <select name="cause" defaultValue={initialCause ?? d.causes[0]} className={cn(field, "sm:col-span-2")} aria-label="Cause">{d.causes.map((c) => <option key={c}>{c}</option>)}</select>
      </div>

      <Button type="submit" disabled={total < 5} arrow={false} className="mt-8 w-full">
        <Lock className="h-5 w-5" />{d.submit} {formatUSD(total)}{freq === "monthly" ? " / month" : ""}
      </Button>
      <p className="mt-3 text-center text-xs text-ink/55">Minimum donation $5. Your information is kept private.</p>
    </form>
  );
};
