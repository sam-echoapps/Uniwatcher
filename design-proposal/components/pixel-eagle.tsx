import Image from "next/image";
import { cn } from "@/lib/utils";

const frames = [
  { src: "/eagle-1.png", frame: "eagle-f1" },
  { src: "/eagle-2.png", frame: "eagle-f2" },
  { src: "/eagle-4.png", frame: "eagle-f3" },
] as const;

export function PixelEagle({
  className,
  mode = "still",
}: {
  className?: string;
  mode?: "still" | "cycle" | "hover";
}) {
  const shown = mode === "still" ? frames.slice(0, 1) : frames;

  return (
    <span
      className={cn(
        "eagle-stack relative inline-block size-12",
        mode === "cycle" && "eagle-cycle",
        mode === "hover" && "eagle-hover",
        className,
      )}
    >
      {shown.map((frame, i) => (
        <Image
          key={frame.src}
          src={frame.src}
          alt=""
          width={220}
          height={256}
          unoptimized
          className={cn(
            "eagle-frame rendering-pixelated size-full object-contain",
            frame.frame,
            i === 0 ? "relative" : "absolute inset-0",
          )}
        />
      ))}
    </span>
  );
}
