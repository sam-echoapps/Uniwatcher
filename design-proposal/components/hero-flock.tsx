import Image from "next/image";
import { CropHandles } from "@/components/crop-frame";
import { cn } from "@/lib/utils";

const FLAP = [
  "/eagle-flap-1.png",
  "/eagle-flap-2.png",
  "/eagle-flap-3.png",
  "/eagle-flap-4.png",
  "/eagle-flap-5.png",
] as const;

function Frame({ src, priority }: { src: string; priority?: boolean }) {
  return (
    <Image
      src={src}
      alt=""
      width={220}
      height={211}
      unoptimized
      priority={priority}
      className="bird-frame rendering-pixelated"
    />
  );
}

function Wings({
  className,
  priority,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <span className={cn("bird-wings", className)}>
      {FLAP.map((src, i) => (
        <span key={src} className={`bird-f${i + 1}`}>
          <Frame src={src} priority={priority} />
        </span>
      ))}
    </span>
  );
}

/** Rutan örnen landar på är inte tom — den visar det hon bevakar.
    Samma siffror som prisexemplet längre ner på sidan: hero lovar,
    sektionen bevisar. `aria-hidden` ärvs från `.hero-flock`; det här
    är en bild av produkten, inte innehåll som ska läsas upp. */
const BEFORE = "€89";
const AFTER = "€74";

function HeroFlip() {
  return (
    <span className="hero-flip">
      <span className="hero-flip-face hero-flip-a font-proof text-base font-medium">
        {BEFORE}
      </span>
      <span className="hero-flip-face hero-flip-b font-proof text-base font-medium">
        {AFTER}
      </span>
      {/* Vid reducerad rörelse finns ingen vändning att läsa av.
          Då står hela diffen still i stället för halva den. Den är tre
          gånger så lång som ett ensamt värde och stannar därför på
          `text-sm` — vid `text-base` spränger den 6.5rem-rutan på mobil. */}
      <span className="hero-flip-static font-proof text-sm">
        {BEFORE} → {AFTER}
      </span>
    </span>
  );
}

export function HeroFlock() {
  return (
    <div className="hero-flock" aria-hidden>
      <div className="hero-stage">
        <div className="hero-perch">
          <div className="hero-perch-box crop-settle">
            <CropHandles />
            <HeroFlip />
          </div>
          <span className="hero-lander">
            <Wings className="hero-lander-wings" priority />
            <span className="hero-lander-rest">
              <Frame src={FLAP[0]} priority />
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
