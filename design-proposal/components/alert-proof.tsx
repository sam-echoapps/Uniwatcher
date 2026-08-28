"use client";

import Image from "next/image";
import { useId, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, Hash, Mail, Smartphone, Webhook } from "lucide-react";
import { PixelEagle } from "@/components/pixel-eagle";
import { useLocale } from "@/components/locale-provider";
import { alertChannels, type AlertChannel } from "@/lib/copy";
import { useAutoplay, useInViewCenter } from "@/lib/use-autoplay";
import { cn } from "@/lib/utils";

// The lock screen and the inbox row are read at a glance; the chat and
// webhook views carry a heading, a body and a before/after pair.
// `ms` must match the `--dwell` of `dwell` in app/globals.css.
const dwell: Record<AlertChannel, { ms: number; meter: string }> = {
  lock: { ms: 4000, meter: "dwell-brief" },
  mail: { ms: 4000, meter: "dwell-brief" },
  slack: { ms: 5500, meter: "dwell-full" },
  teams: { ms: 5500, meter: "dwell-full" },
  discord: { ms: 5500, meter: "dwell-full" },
  webhook: { ms: 5500, meter: "dwell-full" },
};

const brandMarks: Partial<Record<AlertChannel, string>> = {
  slack: "/brands/slack.svg",
  teams: "/brands/microsoftteams.svg",
  discord: "/brands/discord.svg",
};

function ChannelIcon({
  id,
  className,
}: {
  id: AlertChannel;
  className?: string;
}) {
  const src = brandMarks[id];
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={20}
        height={20}
        unoptimized
        className={cn("size-5 object-contain", className)}
      />
    );
  }

  const Icon = id === "lock" ? Smartphone : id === "mail" ? Mail : Webhook;
  return <Icon aria-hidden className={className} />;
}

function StatusBar({ tone }: { tone: "light" | "dark" }) {
  const bar = tone === "dark" ? "bg-paper/85" : "bg-ink/70";
  const strong = tone === "dark" ? "bg-paper" : "bg-ink";
  const text = tone === "dark" ? "text-paper" : "text-ink";

  return (
    <div className="flex items-center justify-between px-5 pt-2.5">
      <p className={cn("font-proof text-xs", text)}>14:22</p>
      <div aria-hidden className="flex items-center gap-1">
        <span className="flex items-end gap-px">
          <span className={cn("h-1 w-0.5", bar)} />
          <span className={cn("h-1.5 w-0.5", bar)} />
          <span className={cn("h-2 w-0.5", bar)} />
          <span className={cn("h-2.5 w-0.5", strong)} />
        </span>
        <span
          className={cn(
            "ml-1 h-2.5 w-5 rounded-sm border",
            tone === "dark" ? "border-paper/80" : "border-ink/60",
          )}
        >
          <span className={cn("ml-px block h-full w-3", strong)} />
        </span>
      </div>
    </div>
  );
}

function Phone({
  tone,
  screen,
  children,
}: {
  tone: "light" | "dark";
  screen: string;
  children: ReactNode;
}) {
  return (
    <div className="device-frame mx-auto w-72 overflow-hidden border border-line bg-ink p-1.5 shadow-sm">
      <div
        className={cn(
          "device-screen relative flex h-80 flex-col overflow-hidden text-left",
          screen,
        )}
      >
        <div
          className={cn(
            "absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full",
            tone === "dark" ? "bg-ink" : "bg-ink/90",
          )}
        >
          <span className="absolute top-1.5 right-3 size-1.5 rounded-full bg-mute" />
        </div>
        <StatusBar tone={tone} />
        {children}
      </div>
    </div>
  );
}

function Avatar({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex size-8 shrink-0 items-center justify-center overflow-hidden bg-paper",
        className,
      )}
    >
      <PixelEagle className="size-7" />
    </span>
  );
}

function LockScreen() {
  const { t } = useLocale();

  return (
    <Phone tone="dark" screen="bg-ink">
      <p className="mt-6 text-center text-xs text-paper/70">{t.alert.date}</p>
      <p className="font-heading mt-1 text-center text-5xl leading-none font-semibold tracking-tight text-paper">
        14:22
      </p>
      <div className="ios-notify mx-3 mt-6 bg-paper/95 p-3 shadow-sm">
        <div className="flex items-start gap-2.5">
          <PixelEagle className="size-8 shrink-0" />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-xs font-semibold text-ink">ChangeEagle</p>
              <p className="text-xs text-mute">{t.alert.now}</p>
            </div>
            <p className="text-sm font-medium text-ink">{t.alert.sample}</p>
            <p className="text-xs text-mute">{t.alert.stock}</p>
          </div>
        </div>
      </div>
    </Phone>
  );
}

function MailScreen() {
  const { t } = useLocale();

  return (
    <Phone tone="light" screen="bg-card">
      <div className="mt-3 flex items-center gap-1 border-b border-line px-3 pb-2">
        <ChevronLeft aria-hidden className="size-4 text-mail-unread" />
        <p className="text-sm font-semibold text-ink">
          {t.alert.channels.mail.place}
        </p>
      </div>
      <div className="flex gap-2 border-b border-line px-3 py-3">
        <span
          aria-hidden
          className="mt-1.5 size-2 shrink-0 rounded-full bg-mail-unread"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <p className="truncate text-sm font-semibold text-ink">
              ChangeEagle
            </p>
            <p className="shrink-0 text-xs text-mute">14:22</p>
          </div>
          <p className="mt-0.5 truncate text-sm text-ink">{t.alert.subject}</p>
          <p className="mt-0.5 line-clamp-2 text-xs text-mute">
            {t.watch.cards.price.toast} {t.alert.stock}
          </p>
        </div>
      </div>
      <div aria-hidden className="space-y-3 px-3 py-3 opacity-40">
        {[0, 1, 2].map((row) => (
          <div key={row} className="space-y-1.5 pl-4">
            <span className="block h-2 w-1/3 bg-ink/20" />
            <span className="block h-2 w-4/5 bg-ink/10" />
          </div>
        ))}
      </div>
    </Phone>
  );
}

function ProofFields({
  tone,
}: {
  tone: "light" | "dark";
}) {
  const { t } = useLocale();
  const card = t.watch.cards.price;
  const dark = tone === "dark";

  return (
    <dl className="mt-2 grid grid-cols-2 gap-x-3">
      <div>
        <dt
          className={cn(
            "font-proof text-xs",
            dark ? "text-discord-mute" : "text-mute",
          )}
        >
          {t.watch.before}
        </dt>
        <dd
          className={cn(
            "font-proof text-sm line-through",
            dark ? "text-rem-on-dark" : "text-rem",
          )}
        >
          {card.before}
        </dd>
      </div>
      <div>
        <dt
          className={cn(
            "font-proof text-xs",
            dark ? "text-discord-mute" : "text-mute",
          )}
        >
          {t.watch.after}
        </dt>
        <dd
          className={cn(
            "font-proof text-sm font-semibold",
            dark ? "text-add-on-dark" : "text-add",
          )}
        >
          {card.after}
        </dd>
      </div>
    </dl>
  );
}

function Composer({
  tone,
  label,
}: {
  tone: "light" | "dark";
  label: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "mt-auto border-t px-3 py-2.5",
        tone === "dark" ? "border-paper/10" : "border-line",
      )}
    >
      <p
        className={cn(
          "rounded-full border px-3 py-1.5 text-xs",
          tone === "dark"
            ? "border-paper/15 bg-discord-embed text-discord-mute"
            : "border-line text-mute",
        )}
      >
        {label}
      </p>
    </div>
  );
}

function SlackScreen() {
  const { t } = useLocale();

  return (
    <Phone tone="light" screen="bg-card">
      <div className="mt-2 flex items-center gap-1.5 bg-slack-brand px-3 py-2.5">
        <Hash aria-hidden className="size-3.5 text-paper/70" />
        <p className="text-sm font-semibold text-paper">
          {t.alert.channels.slack.place.replace("#", "")}
        </p>
      </div>
      <div className="flex gap-2 px-3 py-3">
        <Avatar className="rounded-md" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-black text-ink">ChangeEagle</p>
            <span className="rounded-sm bg-slack-app px-1 text-2xs font-bold tracking-wide text-paper uppercase">
              app
            </span>
            <p className="text-xs text-mute">14:22</p>
          </div>
          <p className="mt-0.5 text-sm text-ink">{t.alert.sample}</p>
          <div className="mt-2 border-l-4 border-add bg-secondary/60 py-2 pr-2 pl-2.5">
            <p className="text-sm font-semibold text-ink">
              {t.watch.cards.price.toast}
            </p>
            <ProofFields tone="light" />
            <p className="mt-2 text-xs font-medium text-slack-brand underline">
              {t.alert.link}
            </p>
          </div>
        </div>
      </div>
      <Composer tone="light" label={t.alert.composer} />
    </Phone>
  );
}

function TeamsScreen() {
  const { t } = useLocale();

  return (
    <Phone tone="light" screen="bg-teams-surface">
      <div className="mt-2 flex items-center gap-2 border-b border-line bg-card px-3 py-2.5">
        <Avatar className="size-6 rounded-full" />
        <p className="text-sm font-semibold text-ink">
          {t.alert.channels.teams.place}
        </p>
      </div>
      <p className="mt-3 text-center text-xs text-mute">{t.alert.today}</p>
      <div className="mx-3 mt-2 overflow-hidden rounded-md border border-line bg-card shadow-sm">
        <span aria-hidden className="block h-1 bg-teams-brand" />
        <div className="p-3">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-semibold text-ink">ChangeEagle</p>
            <span className="rounded-sm bg-teams-brand px-1 text-2xs font-bold tracking-wide text-paper uppercase">
              bot
            </span>
          </div>
          <p className="mt-1.5 text-sm text-ink">{t.watch.cards.price.toast}</p>
          <ProofFields tone="light" />
          <p className="mt-3 w-fit rounded-sm border border-teams-brand px-2 py-1 text-xs font-semibold text-teams-brand">
            {t.alert.link}
          </p>
        </div>
      </div>
      <Composer tone="light" label={t.alert.composer} />
    </Phone>
  );
}

function DiscordScreen() {
  const { t } = useLocale();

  return (
    <Phone tone="dark" screen="bg-discord-app">
      <div className="mt-2 flex items-center gap-1.5 border-b border-paper/10 px-3 py-2.5">
        <Hash aria-hidden className="size-4 text-discord-mute" />
        <p className="text-sm font-semibold text-discord-text">
          {t.alert.channels.discord.place.replace("#", "")}
        </p>
      </div>
      <div className="flex gap-2 px-3 py-3">
        <Avatar className="rounded-full" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-semibold text-discord-text">
              ChangeEagle
            </p>
            <span className="rounded-sm bg-discord-brand px-1 text-2xs font-bold tracking-wide text-paper uppercase">
              bot
            </span>
            <p className="text-xs text-discord-mute">14:22</p>
          </div>
          <div className="mt-1.5 rounded-sm border-l-4 border-discord-brand bg-discord-embed p-2.5">
            <p className="text-xs text-discord-mute">{t.alert.sample}</p>
            <p className="mt-0.5 text-sm font-semibold text-discord-text">
              {t.watch.cards.price.toast}
            </p>
            <ProofFields tone="dark" />
            <p className="mt-2 text-xs font-medium text-discord-brand">
              {t.alert.link}
            </p>
          </div>
        </div>
      </div>
      <Composer tone="dark" label={t.alert.composer} />
    </Phone>
  );
}

function WebhookScreen() {
  const { t } = useLocale();

  return (
    <Phone tone="dark" screen="bg-ink">
      <div className="mt-2 flex items-center justify-between gap-2 border-b border-paper/15 px-3 py-2.5">
        <p className="font-proof truncate text-xs text-paper/70">
          {t.alert.channels.webhook.place}
        </p>
        <p className="font-proof shrink-0 text-xs font-semibold text-add-on-dark">
          200 OK
        </p>
      </div>
      <pre className="font-proof overflow-x-auto px-3 py-3 text-xs leading-relaxed text-paper/90">
        {`{
  "source": "changeeagle",
  "type": "price",
  "title": "${t.alert.sample}",
  "before": "${t.watch.cards.price.before}",
  "after": "${t.watch.cards.price.after}",
  "url": "shop.example.com"
}`}
      </pre>
    </Phone>
  );
}

const screens: Record<AlertChannel, () => ReactNode> = {
  lock: LockScreen,
  mail: MailScreen,
  slack: SlackScreen,
  teams: TeamsScreen,
  discord: DiscordScreen,
  webhook: WebhookScreen,
};

export function AlertProof() {
  const { t } = useLocale();
  const [channel, setChannel] = useState<AlertChannel>("lock");
  const [takenOver, setTakenOver] = useState(false);
  const [held, setHeld] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const centered = useInViewCenter(rootRef);
  const hintId = useId();
  const Screen = screens[channel];

  const running = useAutoplay({
    delay: dwell[channel].ms,
    paused: takenOver || held || !centered,
    onAdvance: () =>
      setChannel(
        (current) =>
          alertChannels[
            (alertChannels.indexOf(current) + 1) % alertChannels.length
          ],
      ),
  });

  return (
    <div ref={rootRef} className="w-full">
      <figure>
        <div key={channel} className="crop-settle flex justify-center">
          <Screen />
        </div>
        <div
          aria-hidden
          className={cn(
            "mx-auto mt-2 h-0.5 w-72 bg-line transition-opacity duration-500",
            running ? "opacity-100" : "opacity-0",
          )}
        >
          <span
            key={`${channel}-${running}`}
            data-run={running}
            className={cn(
              "meter-fill block h-full bg-mute",
              dwell[channel].meter,
            )}
          />
        </div>
        <figcaption className="mt-4 text-center text-sm text-mute">
          {t.alert.channels[channel].caption}
        </figcaption>
      </figure>
      <p id={hintId} className="sr-only">
        {t.alert.hint}
      </p>
      <ul
        aria-labelledby={hintId}
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1"
      >
        {alertChannels.map((id) => {
          const selected = id === channel;
          const item = t.alert.channels[id];
          return (
            <li key={id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setTakenOver(true);
                  setChannel(id);
                }}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm transition-colors",
                  "hover:text-ink focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:text-ink",
                  selected ? "text-ink" : "text-mute",
                )}
              >
                <ChannelIcon
                  className={cn("size-5", !selected && "opacity-60")}
                  id={id}
                />
                <span>{item.name}</span>
                {id === "mail" ? (
                  <span className="text-xs text-mute">({t.alert.standard})</span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
