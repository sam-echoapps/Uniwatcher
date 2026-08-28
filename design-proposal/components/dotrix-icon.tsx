import { cn } from "@/lib/utils";

const icons = {
  badge: "dotrix-icon-badge",
  shield: "dotrix-icon-shield",
} as const;

export function DotrixIcon({
  name,
  className,
}: {
  name: keyof typeof icons;
  className?: string;
}) {
  return (
    <span aria-hidden className={cn("dotrix-icon", icons[name], className)} />
  );
}
