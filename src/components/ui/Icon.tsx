import {
  BadgePercent, Baby, Bot, Building2, Car, ClipboardCheck, Cpu, CreditCard, FileCheck2, FileSignature, FileStack, Flame,
  Globe, HandCoins, Handshake, Heart, HeartHandshake, Hourglass, House, Landmark, LayoutGrid, Leaf, Lock, Mail, MapPin,
  MessageCircle, MessageSquareText, Phone, PiggyBank, Receipt, RefreshCw, Route, Scale, ScrollText, Search, ShieldCheck,
  Sofa, Sparkles, Stethoscope, TrendingUp, TriangleAlert, Umbrella, UserRound, Users, Wallet,
} from "lucide-react";

/**
 * Icons that content files can refer to by name.
 * Add an icon here before using its name in src/content.
 */
const icons = {
  BadgePercent, Baby, Bot, Building2, Car, ClipboardCheck, Cpu, CreditCard, FileCheck2, FileSignature, FileStack, Flame,
  Globe, HandCoins, Handshake, Heart, HeartHandshake, Hourglass, House, Landmark, LayoutGrid, Leaf, Lock, Mail, MapPin,
  MessageCircle, MessageSquareText, Phone, PiggyBank, Receipt, RefreshCw, Route, Scale, ScrollText, Search, ShieldCheck,
  Sofa, Sparkles, Stethoscope, TrendingUp, TriangleAlert, Umbrella, UserRound, Users, Wallet,
};

export type IconName = keyof typeof icons;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component className={className} aria-hidden="true" />;
}
