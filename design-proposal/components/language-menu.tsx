"use client";

import { CheckIcon, ChevronDownIcon } from "lucide-react";

import { useLocale } from "@/components/locale-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { locales, type Locale } from "@/lib/copy";
import { cn } from "@/lib/utils";

/**
 * Språken skriver sitt eget namn — en svensk som råkat hamna på engelska
 * hittar "Svenska", inte "Swedish". Typad på Locale, så ett nytt språk i
 * lib/copy.ts ger kompileringsfel tills det har ett namn här.
 */
const languageNames: Record<Locale, string> = {
  sv: "Svenska",
  en: "English",
};

/** Desktop: en dropdown, för raden ska bära fler nav-items än språkparet. */
export function LanguageMenu({ className }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`${t.nav.language}: ${languageNames[locale]}`}
          className={cn(
            "group/lang inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-md px-2 text-sm text-mute",
            "transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:text-ink",
            "aria-expanded:text-ink",
            className,
          )}
        >
          <span aria-hidden className="uppercase">
            {locale}
          </span>
          <ChevronDownIcon
            aria-hidden
            className="size-3.5 motion-safe:transition-transform group-data-[state=open]/lang:rotate-180"
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="min-w-44 border-line bg-card motion-reduce:animate-none"
      >
        <DropdownMenuRadioGroup
          value={locale}
          onValueChange={(next) => setLocale(next as Locale)}
        >
          {locales.map((code) => (
            <DropdownMenuRadioItem
              key={code}
              value={code}
              className="min-h-11 gap-3 pr-3 text-sm"
            >
              <span>{languageNames[code]}</span>
              <span aria-hidden className="ml-auto text-2xs uppercase text-mute">
                {code}
              </span>
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * Mobil: rak lista inne i menypanelen. Platsen är redan löst där, så ett
 * extra klick för att öppna en dropdown skulle bara vara ett extra klick.
 */
export function LanguageList() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div role="group" aria-label={t.nav.language} className="flex flex-col">
      {locales.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => setLocale(code)}
            className={cn(
              "inline-flex min-h-12 items-center gap-3 rounded-md px-2 text-base",
              "transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:text-ink",
              active ? "text-ink" : "text-mute",
            )}
          >
            <CheckIcon
              aria-hidden
              className={cn("size-4 shrink-0", !active && "opacity-0")}
            />
            <span>{languageNames[code]}</span>
            <span aria-hidden className="ml-auto text-2xs uppercase text-mute">
              {code}
            </span>
          </button>
        );
      })}
    </div>
  );
}
