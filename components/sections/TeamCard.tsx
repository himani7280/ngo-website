import { ArrowUpRight } from "lucide-react";
import type { TeamMember } from "@/data/siteData";
import { TeamPhoto } from "@/components/ui/TeamPhoto";
import { Card } from "@/components/ui/Card";

export const TeamCard = ({ member: m, index }: { member: TeamMember; index: number }) => (
  <Card variant="media" href={`/team/${m.id}`} className="text-center">
    <div className="relative overflow-hidden"><TeamPhoto id={m.id} name={m.name} index={index} className="transition duration-700 group-hover:scale-105" />
      <span className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-4 items-center justify-center rounded-full bg-white text-brand opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"><ArrowUpRight className="h-5 w-5" /></span></div>
    <div className="p-6"><h3 className="font-bold text-ink">{m.name}</h3><p className="mt-1 text-sm font-bold text-brand">{m.role}</p></div>
  </Card>
);
