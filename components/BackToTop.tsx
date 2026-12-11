"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowUp, HeartHandshake } from "lucide-react";

export const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 transition duration-500 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <Button href="/donate" variant="gold" arrow={false} className="shadow-lg"><HeartHandshake className="h-4 w-4" />Donate</Button>
      <button type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white shadow-lg transition hover:-translate-y-1"><ArrowUp className="h-5 w-5" /></button>
    </div>
  );
};
