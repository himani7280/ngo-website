"use client";
import { useState, type FormEvent } from "react";
import { Button } from "./Button";
import { Check } from "lucide-react";

type Props = { placeholder: string; button: string; dark?: boolean };

export const NewsletterForm = ({ placeholder, button, dark }: Props) => {
  const [done, setDone] = useState(false);
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setDone(true); };
  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-md flex-col gap-2 rounded-lg bg-white p-1.5 shadow-lg sm:flex-row sm:items-center">
      <label className="sr-only" htmlFor={`nl-${dark ? "d" : "l"}`}>Email address</label>
      <input id={`nl-${dark ? "d" : "l"}`} type="email" required placeholder={placeholder} className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-[15px] text-ink outline-none placeholder:text-ink/40" />
      <Button type="submit" arrow={false}>
        {done ? <><Check className="h-4 w-4" /> Subscribed</> : <>{button}</>}
      </Button>
    </form>
  );
};
