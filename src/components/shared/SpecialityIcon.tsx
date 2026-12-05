import {
  Activity, Baby, Bone, Brain, Ear, Eye, Ribbon, ScanLine, Smile, Sparkles, Stethoscope, Waves, Wind,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  ribbon: Ribbon,
  ear: Ear,
  scan: ScanLine,
  brain: Brain,
  baby: Baby,
  bone: Bone,
  stethoscope: Stethoscope,
  wind: Wind,
  sparkles: Sparkles,
  eye: Eye,
  smile: Smile,
  activity: Activity,
  waves: Waves,
};

export function SpecialityIcon({ name, className }: { name: string; className?: string }) {
  const Icon = map[name] ?? Stethoscope;
  return <Icon className={className} aria-hidden />;
}
