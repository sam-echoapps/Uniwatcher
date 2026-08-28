"use client";

import type { ComponentProps } from "react";

import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export type ServiceState = "up" | "down";

const STATUS_URL = "https://changeeagle.com/status";

/**
 * Mockat läge. Byt konstanten — eller mata `state` från en loader — när
 * statussidan har ett läsbart API. Inget i JSX:en är låst till "up".
 *
 * Två lägen, inte fyra: en gul "degraded"-prick skulle vara en andra accent
 * och `mark` är sidans enda. Nyanserna hör hemma på statussidan, ett klick bort.
 */
export const SERVICE_STATE: ServiceState = "up";

export function StatusDot({
  state,
  className,
}: {
  state: ServiceState;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "size-2 shrink-0 rounded-full",
        state === "up" ? "bg-status-up" : "bg-status-down",
        className,
      )}
    />
  );
}

/**
 * Trust-signal, inte larm: prick + kort mening, hela raden länkar vidare.
 * Extern flik, och det framgår för skärmläsare.
 */
export function ServiceStatusLink({
  state,
  className,
  ...props
}: Omit<ComponentProps<"a">, "href" | "children"> & {
  state: ServiceState;
}) {
  const { t } = useLocale();
  const label = state === "up" ? t.nav.statusUp : t.nav.statusDown;

  return (
    <a
      href={STATUS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm text-mute",
        "transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:text-ink",
        className,
      )}
      {...props}
    >
      <StatusDot state={state} />
      <span className="sr-only">{t.nav.status}: </span>
      <span>{label}</span>
      <span className="sr-only"> ({t.nav.newTab})</span>
    </a>
  );
}
