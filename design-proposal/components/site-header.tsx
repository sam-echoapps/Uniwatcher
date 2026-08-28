"use client";

import { MenuIcon, XIcon } from "lucide-react";

import { LanguageList, LanguageMenu } from "@/components/language-menu";
import { useLocale } from "@/components/locale-provider";
import { PixelEagle } from "@/components/pixel-eagle";
import { SERVICE_STATE, ServiceStatusLink } from "@/components/service-status";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const linkClass =
  "inline-flex min-h-11 items-center rounded-md px-2 text-sm text-mute transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:text-ink";

const panelLinkClass =
  "inline-flex min-h-12 items-center rounded-md px-2 text-base text-mute transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:text-ink";

export function SiteHeader() {
  const { t } = useLocale();

  return (
    <header className="sticky top-0 z-40 overflow-x-clip bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex min-h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8">
        <a
          href="#innehall"
          aria-label="ChangeEagle"
          data-watch-logo
          className="group flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <PixelEagle className="size-7" mode="hover" />
          <span className="hidden sm:inline">ChangeEagle</span>
        </a>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <nav
            aria-label={t.nav.menu}
            className="hidden items-center gap-1 lg:flex"
          >
            <ServiceStatusLink state={SERVICE_STATE} />
            <a href="#priser" className={linkClass}>
              {t.nav.prices}
            </a>
            <a href="#faq" className={linkClass}>
              {t.nav.faq}
            </a>
            <a href="https://changeeagle.com/" className={linkClass}>
              {t.nav.login}
            </a>
            <LanguageMenu />
          </nav>

          <Button asChild className="h-11 min-h-11 rounded-md px-3">
            <a href="#start">{t.nav.ctaShort}</a>
          </Button>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function MobileMenu() {
  const { t } = useLocale();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          aria-label={t.nav.menu}
          className="size-11 min-h-11 rounded-md px-0 text-mute hover:text-ink lg:hidden"
        >
          <MenuIcon className="size-5" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        showCloseButton={false}
        className="gap-0 border-line bg-paper p-0 motion-reduce:transition-none sm:max-w-sm"
      >
        <SheetHeader className="flex-row items-center justify-between gap-2 border-b border-line p-3">
          <SheetTitle className="px-2 text-sm font-semibold text-ink">
            {t.nav.menu}
          </SheetTitle>
          <SheetDescription className="sr-only">
            {t.nav.prices} · {t.nav.faq} · {t.nav.status} · {t.nav.language}
          </SheetDescription>
          <SheetClose asChild>
            <Button
              variant="ghost"
              aria-label={t.nav.close}
              className="size-11 min-h-11 rounded-md px-0 text-mute hover:text-ink"
            >
              <XIcon className="size-5" />
            </Button>
          </SheetClose>
        </SheetHeader>

        <nav
          aria-label={t.nav.menu}
          className="flex flex-col gap-0.5 border-b border-line p-3"
        >
          <SheetClose asChild>
            <a href="#priser" className={panelLinkClass}>
              {t.nav.prices}
            </a>
          </SheetClose>
          <SheetClose asChild>
            <a href="#faq" className={panelLinkClass}>
              {t.nav.faq}
            </a>
          </SheetClose>
          <a href="https://changeeagle.com/" className={panelLinkClass}>
            {t.nav.login}
          </a>
          <SheetClose asChild>
            <ServiceStatusLink
              state={SERVICE_STATE}
              className="min-h-12 text-base"
            />
          </SheetClose>
        </nav>

        <div className="p-3">
          <p className="px-2 pb-1 text-2xs uppercase tracking-wide text-mute">
            {t.nav.language}
          </p>
          <LanguageList />
        </div>
      </SheetContent>
    </Sheet>
  );
}
