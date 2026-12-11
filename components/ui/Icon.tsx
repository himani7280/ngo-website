import {
  GraduationCap, Heart, Users, MapPin, Search, ClipboardList, HandHeart, BarChart3, ShieldCheck, Percent, Receipt,
  Sprout, Scale, Sparkles, Target, Eye, Ear, Link2, Layers, School, Award, Laptop, BookOpen, Stethoscope, Baby, Flower2,
  Store, Wallet, Megaphone, Leaf, TreePine, Recycle, Droplets, Wheat, Utensils, Package, Hammer, Wrench, Briefcase,
  Camera, Clock, Building2, Gift, Handshake, Mail, Phone, User, Smile, type LucideIcon
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  graduation: GraduationCap, heart: Heart, users: Users, map: MapPin, search: Search, clipboard: ClipboardList,
  hands: HandHeart, chart: BarChart3, shield: ShieldCheck, percent: Percent, receipt: Receipt, sprout: Sprout,
  scale: Scale, spark: Sparkles, target: Target, eye: Eye, ear: Ear, link: Link2, layers: Layers, school: School,
  award: Award, laptop: Laptop, book: BookOpen, stethoscope: Stethoscope, baby: Baby, flower: Flower2, store: Store,
  wallet: Wallet, megaphone: Megaphone, leaf: Leaf, tree: TreePine, recycle: Recycle, droplet: Droplets, wheat: Wheat,
  utensils: Utensils, package: Package, hammer: Hammer, wrench: Wrench, briefcase: Briefcase, camera: Camera,
  clock: Clock, building: Building2, gift: Gift, handshake: Handshake, mail: Mail, phone: Phone, user: User, smile: Smile
};

type Props = { name: string; className?: string; strokeWidth?: number };

export const Icon = ({ name, className = "h-6 w-6", strokeWidth = 1.8 }: Props) => {
  const Cmp = icons[name] ?? Heart;
  return <Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
};
