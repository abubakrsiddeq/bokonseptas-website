import { Img } from "@/components/Img";
import {
  Alert,
  Award,
  Battery,
  Bell,
  Book,
  Building,
  Bulb,
  Calendar,
  Check,
  Clock,
  Compass,
  Eye,
  Flame,
  Grid,
  Heart,
  HomeIcon,
  Laptop,
  List,
  Lock,
  Mail,
  MapPin,
  Message,
  Phone,
  Scale,
  Shield,
  Smartphone,
  Spark,
  Target,
  Users,
  Utensils,
  Video,
} from "@/components/icons";

// Icons that content/pages front matter can name (icon: "bell").
// A path such as "/img/site/bred-erfaring.png" shows that picture instead.
const ICONS = {
  alert: Alert,
  award: Award,
  battery: Battery,
  bell: Bell,
  book: Book,
  building: Building,
  bulb: Bulb,
  calendar: Calendar,
  check: Check,
  clock: Clock,
  compass: Compass,
  eye: Eye,
  flame: Flame,
  grid: Grid,
  heart: Heart,
  home: HomeIcon,
  laptop: Laptop,
  list: List,
  lock: Lock,
  mail: Mail,
  pin: MapPin,
  message: Message,
  phone: Phone,
  scale: Scale,
  shield: Shield,
  smartphone: Smartphone,
  spark: Spark,
  target: Target,
  users: Users,
  utensils: Utensils,
  video: Video,
};

export type IconName = keyof typeof ICONS;

export const isIconName = (name: string): name is IconName => name in ICONS;

export function PageIcon({ name, size = 24, className }: { name: string; size?: number; className?: string }) {
  if (name.startsWith("/img/")) {
    return <Img src={name} alt="" sizes={`${size * 2}px`} className={className} style={{ width: size * 1.6, height: size * 1.6 }} />;
  }
  const Icon = isIconName(name) ? ICONS[name] : Spark;
  return <Icon size={size} className={className} />;
}
