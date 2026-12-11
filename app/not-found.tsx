import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-24"><div className="container-x max-w-xl text-center">
      <p className="font-heading text-[8rem] font-extrabold leading-none text-brand/90">404</p>
      <h1 className="mt-2 font-bold">This page took a wrong turn</h1>
      <p className="mt-4 text-ink/70">The page you are looking for does not exist or has moved. Let&apos;s get you back to the good work.</p>
      <div className="mt-8 flex justify-center gap-4"><Button href="/">Back to Home</Button><Button href="/donate" variant="ghost">Donate</Button></div>
    </div></section>
  );
}
