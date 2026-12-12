import {
  Activity,
  BadgeCheck,
  BedDouble,
  Briefcase,
  Building2,
  CalendarCheck,
  Car,
  Clock,
  Droplets,
  Dumbbell,
  Flame,
  Flower2,
  Footprints,
  Gem,
  Hand,
  HeartHandshake,
  House,
  Landmark,
  Leaf,
  Lock,
  MapPin,
  Moon,
  Plane,
  Route,
  ShieldCheck,
  Sparkles,
  Timer,
  TrainFront,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/**
 * Icons are referenced by key in data files so content stays plain,
 * serialisable data rather than component references.
 */
const ICONS = {
  activity: Activity,
  badge: BadgeCheck,
  bed: BedDouble,
  briefcase: Briefcase,
  building: Building2,
  calendar: CalendarCheck,
  car: Car,
  clock: Clock,
  drop: Droplets,
  dumbbell: Dumbbell,
  flame: Flame,
  flower: Flower2,
  feet: Footprints,
  gem: Gem,
  hand: Hand,
  couple: HeartHandshake,
  home: House,
  landmark: Landmark,
  leaf: Leaf,
  lock: Lock,
  pin: MapPin,
  moon: Moon,
  plane: Plane,
  route: Route,
  shield: ShieldCheck,
  sparkles: Sparkles,
  timer: Timer,
  metro: TrainFront,
  users: Users,
  wallet: Wallet,
} satisfies Record<string, LucideIcon>;

export type IconKey = keyof typeof ICONS;

export default function Icon({ name, size = 20 }: { name: IconKey; size?: number }) {
  const C = ICONS[name];
  return <C size={size} strokeWidth={1.8} aria-hidden="true" />;
}
