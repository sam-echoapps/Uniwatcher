"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, ChevronDown, Lock } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import type { PlanId } from "@/lib/copy";

const plans: {
  id: PlanId;
  name: string;
  price: string;
  href: string;
  recommended: boolean;
}[] = [
  {
    id: "free",
    name: "Free",
    price: "0 €",
    href: "#start",
    recommended: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "9 €",
    href: "https://changeeagle.com/",
    recommended: true,
  },
  {
    id: "power",
    name: "Power",
    price: "19 €",
    href: "https://changeeagle.com/",
    recommended: false,
  },
];

/**
 * Priset med produktens egen gest: fyra crop-handtag och en ram slår upp
 * runt siffran, som om man just ritat en ruta runt det man vill bevaka.
 * Handtagen ligger alltid i DOM och byter bara opacitet och skala, så
 * ingenting flyttar sig. Det rekommenderade priset har rutan ritad från
 * början — annars finns gesten bara för den som har en mus.
 */
function PriceCrop({
  price,
  drawn,
  onDark,
}: {
  price: string;
  drawn: boolean;
  onDark: boolean;
}) {
  return (
    <span
      data-drawn={drawn}
      className="price-crop relative inline-block align-middle"
    >
      <span
        aria-hidden
        className={cn(
          "price-crop-frame pointer-events-none absolute -inset-2 outline",
          onDark ? "outline-paper/40" : "outline-line",
        )}
      />
      <span
        aria-hidden
        className="price-crop-handle pointer-events-none absolute -top-2.5 -left-2.5 size-1.5 bg-mark"
      />
      <span
        aria-hidden
        className="price-crop-handle pointer-events-none absolute -top-2.5 -right-2.5 size-1.5 bg-mark"
      />
      <span
        aria-hidden
        className="price-crop-handle pointer-events-none absolute -right-2.5 -bottom-2.5 size-1.5 bg-mark"
      />
      <span
        aria-hidden
        className="price-crop-handle pointer-events-none absolute -bottom-2.5 -left-2.5 size-1.5 bg-mark"
      />
      <span className="font-proof text-3xl font-semibold tracking-tight">
        {price}
      </span>
    </span>
  );
}

function PlanCell({
  plan,
}: {
  plan: (typeof plans)[number];
}) {
  const { t } = useLocale();
  const copy = t.pricing.plans[plan.id];
  const dark = plan.recommended;

  return (
    <article
      className={cn(
        "group relative flex flex-col",
        dark ? "bg-ink text-paper" : "bg-card text-ink",
      )}
    >
      {/* Flaggan ligger utanför flödet så plannamnen linjerar i alla tre
          kolumnerna. En remsa över kortet läste som en skiljelinje. */}
      {dark ? (
        <p className="absolute top-5 right-5 text-2xs font-semibold tracking-wide text-paper/60 uppercase">
          {t.pricing.recommended}
        </p>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>
        <p className="mt-5">
          <PriceCrop price={plan.price} drawn={dark} onDark={dark} />
        </p>
        {/* Rutan sticker ut 10 px under siffran — periodtexten måste ligga
            utanför den, annars skär ramen genom texten. */}
        <p className={cn("mt-4 text-xs", dark ? "text-paper/70" : "text-mute")}>
          {copy.period}
        </p>
        <p className={cn("mt-3 text-sm", dark ? "text-paper/80" : "text-mute")}>
          {copy.blurb}
        </p>
        <ul className="mt-5 flex flex-1 flex-col gap-2">
          {copy.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-sm">
              <Check
                aria-hidden
                className={cn(
                  "mt-0.5 size-4 shrink-0",
                  dark ? "text-paper" : "text-add",
                )}
              />
              {feature}
            </li>
          ))}
        </ul>
        <Button
          asChild
          variant={dark ? "secondary" : "outline"}
          className={cn(
            "mt-6 h-11 min-h-11 w-full rounded-md",
            dark &&
              "bg-paper text-ink hover:bg-paper/90 active:bg-paper/80 focus-visible:ring-2 focus-visible:ring-paper",
          )}
        >
          <a href={plan.href}>{copy.cta}</a>
        </Button>
      </div>
    </article>
  );
}

function Comparison() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger
        className={cn(
          "flex min-h-11 w-full items-center justify-center gap-1.5 border-t border-line bg-secondary/50 px-4 text-sm font-medium text-mute transition-colors",
          "hover:bg-secondary hover:text-ink focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        )}
      >
        {open ? t.pricing.compare.close : t.pricing.compare.open}
        <ChevronDown
          aria-hidden
          className={cn(
            "size-4 transition-transform motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="compare-panel overflow-hidden">
        <table className="w-full border-t border-line text-sm">
          <caption className="sr-only">{t.pricing.compare.open}</caption>
          <thead>
            <tr className="border-b border-line bg-secondary/50">
              <th
                scope="col"
                className="px-3 py-2 text-left text-xs font-semibold tracking-wide text-mute uppercase sm:px-4"
              >
                {t.pricing.compare.feature}
              </th>
              {plans.map((plan) => (
                <th
                  key={plan.id}
                  scope="col"
                  className={cn(
                    "px-1 py-2 text-center text-xs font-semibold sm:px-3",
                    plan.recommended ? "text-ink" : "text-mute",
                  )}
                >
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.pricing.compare.rows.map((row) => (
              <tr key={row.label} className="border-b border-line last:border-0">
                <th
                  scope="row"
                  className="px-3 py-2.5 text-left text-sm font-normal text-mute sm:px-4"
                >
                  {row.label}
                </th>
                {plans.map((plan) => (
                  <td
                    key={plan.id}
                    className={cn(
                      "font-proof px-1 py-2.5 text-center text-sm sm:px-3",
                      plan.recommended
                        ? "bg-secondary/40 font-semibold text-ink"
                        : "text-ink",
                    )}
                  >
                    {row.values[plan.id]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function Pricing() {
  const { t } = useLocale();

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-semibold sm:text-4xl">{t.pricing.title}</h2>
        <p className="mt-3 text-mute">{t.pricing.lead}</p>
      </div>

      <div className="mt-10 overflow-hidden rounded-lg border border-line shadow-sm">
        <div className="grid gap-px bg-line md:grid-cols-3">
          {plans.map((plan) => (
            <PlanCell key={plan.id} plan={plan} />
          ))}
        </div>
        <Comparison />
      </div>

      <section
        aria-label={t.pricing.custom.label}
        className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2"
      >
        {[
          {
            ...t.pricing.custom.business,
            href: "https://changeeagle.com/",
          },
          {
            ...t.pricing.custom.enterprise,
            price: null,
            href: "mailto:support@changeeagle.com",
          },
        ].map((tier) => (
          <div
            key={tier.name}
            className="flex flex-col items-start gap-3 bg-card p-4 sm:p-5"
          >
            <p className="flex items-baseline gap-2">
              <span className="font-semibold tracking-tight">{tier.name}</span>
              {tier.price ? (
                <span className="font-proof text-sm text-mute">
                  {tier.price}
                </span>
              ) : null}
            </p>
            <p className="text-sm text-mute">{tier.blurb}</p>
            <Button
              asChild
              variant="outline"
              className="mt-auto h-11 min-h-11 rounded-md"
            >
              <a href={tier.href}>{tier.cta}</a>
            </Button>
          </div>
        ))}
      </section>

      <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-xs text-mute">
        <span className="inline-flex items-center gap-1.5">
          <Lock aria-hidden className="size-3.5" />
          {t.pricing.secure}
          <span className="inline-flex items-center gap-1 font-medium text-ink">
            <Image
              src="/brands/stripe.svg"
              alt=""
              width={16}
              height={16}
              unoptimized
              className="size-3.5"
            />
            Stripe
          </span>
        </span>
        <span aria-hidden>·</span>
        <span>{t.pricing.cancel}</span>
      </p>
    </div>
  );
}
