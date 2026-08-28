"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowRight, Lock } from "lucide-react";
import { CropFrame, CropMark } from "@/components/crop-frame";
import { PixelEagle } from "@/components/pixel-eagle";
import { useLocale } from "@/components/locale-provider";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAutoplay, useInViewCenter } from "@/lib/use-autoplay";
import { cn } from "@/lib/utils";
import type { WatchType } from "@/lib/copy";

const watchOrder: WatchType[] = ["price", "text", "region"];

const hosts: Record<WatchType, string> = {
  price: "shop.example.com",
  text: "help.example.com",
  region: "northstar.example.com",
};

function BrowserBar({ host }: { host: string }) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line bg-secondary px-2.5 py-1.5">
      <span aria-hidden className="flex shrink-0 gap-1">
        <span className="size-2 rounded-full bg-window-close" />
        <span className="size-2 rounded-full bg-window-min" />
        <span className="size-2 rounded-full bg-window-max" />
      </span>
      <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-sm border border-line bg-card px-2 py-0.5">
        <Lock aria-hidden className="size-2.5 shrink-0 text-mute" />
        <p className="font-proof truncate text-xs text-mute">{host}</p>
      </span>
    </div>
  );
}

function PageShot({
  caption,
  state,
}: {
  caption: string;
  state: "before" | "after";
}) {
  return (
    <div className="relative h-24 overflow-hidden bg-secondary">
      <span aria-hidden className="absolute inset-x-3 top-3 h-2 bg-ink/25" />
      {state === "after" ? (
        <span
          aria-hidden
          className="absolute top-7 right-3 size-8 rounded-full bg-ink/20"
        />
      ) : null}
      <span
        aria-hidden
        className={cn(
          "absolute bottom-7 left-3 h-2 bg-ink/15",
          state === "after" ? "w-2/5" : "w-3/5",
        )}
      />
      <p className="font-proof absolute bottom-2 left-3 text-xs font-medium text-ink">
        {caption}
      </p>
    </div>
  );
}

function SourceCard({ id }: { id: WatchType }) {
  const { t } = useLocale();
  const card = t.watch.cards[id];

  const body: ReactNode =
    id === "region" ? (
      <div className="p-4">
        <p className="text-sm font-semibold text-ink">{card.title}</p>
        <CropFrame className="mt-3 bg-paper">
          <PageShot caption={card.after} state="after" />
        </CropFrame>
      </div>
    ) : (
      <div className="p-4">
        <p className="text-sm font-semibold text-ink">{card.title}</p>
        <p className="font-proof mt-1 text-xs text-mute line-through">
          {card.before}
        </p>
        <CropFrame className="mt-3 w-fit bg-paper">
          <p
            className={cn(
              "px-2 py-1 font-semibold text-ink",
              id === "price" ? "font-proof text-xl" : "text-sm",
            )}
          >
            <CropMark>{card.after}</CropMark>
          </p>
        </CropFrame>
      </div>
    );

  return (
    <div className="min-h-52 overflow-hidden rounded-md border border-line bg-card shadow-sm sm:min-h-56">
      <BrowserBar host={hosts[id]} />
      {body}
    </div>
  );
}

function ResultCard({ id }: { id: WatchType }) {
  const { t } = useLocale();
  const card = t.watch.cards[id];
  const pictures = id === "region";

  return (
    <div
      role="status"
      className="min-h-52 overflow-hidden rounded-md border border-line bg-card shadow-sm sm:min-h-56"
    >
      <div className="flex items-start gap-2.5 p-4">
        <PixelEagle className="size-8 shrink-0" />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-xs font-semibold text-ink">ChangeEagle</p>
            <p className="text-xs text-mute">{t.alert.now}</p>
          </div>
          <p className="mt-0.5 text-sm text-ink">{card.toast}</p>
        </div>
      </div>
      {pictures ? (
        <div className="grid grid-cols-2 gap-3 border-t border-line p-4">
          <figure className="min-w-0">
            <figcaption className="font-proof mb-1 text-xs text-mute">
              {t.watch.before}
            </figcaption>
            <PageShot caption={card.before} state="before" />
          </figure>
          <figure className="min-w-0">
            <figcaption className="font-proof mb-1 text-xs text-mute">
              {t.watch.after}
            </figcaption>
            <PageShot caption={card.after} state="after" />
          </figure>
        </div>
      ) : (
        <dl className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1 border-t border-line p-4">
          <dt className="font-proof text-xs text-mute">{t.watch.before}</dt>
          <dd className="font-proof text-sm text-rem line-through">
            {card.before}
          </dd>
          <dt className="font-proof text-xs text-mute">{t.watch.after}</dt>
          <dd className="font-proof text-sm font-semibold text-add">
            {card.after}
          </dd>
        </dl>
      )}
    </div>
  );
}

function StepLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 text-xs font-semibold tracking-wide text-mute uppercase">
      {children}
    </p>
  );
}

export function WatchPanel() {
  const { t } = useLocale();
  const [watchType, setWatchType] = useState<WatchType>("price");
  const [paused, setPaused] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const centered = useInViewCenter(panelRef);

  useAutoplay({
    delay: 5000,
    paused: paused || !centered,
    onAdvance: () =>
      setWatchType(
        (current) =>
          watchOrder[(watchOrder.indexOf(current) + 1) % watchOrder.length],
      ),
  });

  return (
    <Tabs
      value={watchType}
      onValueChange={(value) => {
        setPaused(true);
        setWatchType(value as WatchType);
      }}
      className="w-full gap-0"
    >
      <div
        ref={panelRef}
        className="rounded-lg border border-line bg-muted p-3 shadow-sm sm:p-5"
      >
        <TabsList
          aria-label={t.watch.hint}
          className="h-auto w-full gap-1 rounded-md border border-line bg-card p-1"
        >
          {watchOrder.map((type) => (
            <TabsTrigger
              key={type}
              value={type}
              className="min-h-11 flex-1 rounded-sm px-2 text-sm text-mute data-[state=active]:bg-ink data-[state=active]:font-medium data-[state=active]:text-paper"
            >
              {t.watch.types[type].name}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-4 grid items-start gap-3 sm:mt-6 sm:grid-cols-[1fr_auto_1fr] sm:gap-5">
          <div>
            <StepLabel>{t.watch.source}</StepLabel>
            <SourceCard id={watchType} />
          </div>

          <div
            aria-hidden
            className="flex justify-center text-mute sm:self-center sm:pt-6"
          >
            <ArrowDown className="size-5 sm:hidden" />
            <ArrowRight className="hidden size-5 sm:block" />
          </div>

          <div>
            <StepLabel>{t.watch.result}</StepLabel>
            <ResultCard id={watchType} />
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-4 border-t border-line pt-3 text-center text-sm text-mute sm:mt-6"
        >
          {t.watch.types[watchType].caption}
        </p>
      </div>
    </Tabs>
  );
}
