import {
  AudioLines,
  Clapperboard,
  Disc3,
  Drama,
  FastForward,
  Image,
  ImagePlay,
  Music,
  Replace,
  Scaling,
  Shuffle,
  Type,
  UserRound,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";
import type { WorkflowIcon as Name } from "@/content/site";

// The same icon for each workflow as the app's picker uses.
const ICONS: Record<Name, LucideIcon> = {
  type: Type,
  image: Image,
  "image-play": ImagePlay,
  user: UserRound,
  replace: Replace,
  shuffle: Shuffle,
  drama: Drama,
  "fast-forward": FastForward,
  scaling: Scaling,
  disc: Disc3,
  clapperboard: Clapperboard,
  music: Music,
  wand: WandSparkles,
  "audio-lines": AudioLines,
};

export function WorkflowIcon({ name, className }: { name: Name; className?: string }) {
  const Icon = ICONS[name];
  return <Icon aria-hidden="true" className={className} />;
}
