"use client";

import { AlertProof } from "@/components/alert-proof";
import { FaqList } from "@/components/faq-list";
import { HeroFlock } from "@/components/hero-flock";
import { PixelEagle } from "@/components/pixel-eagle";
import { Pricing } from "@/components/pricing";
import { SiteHeader } from "@/components/site-header";
import { StartForm } from "@/components/start-form";
import { WatchLens } from "@/components/watch-lens";
import { WatchPanel } from "@/components/watch-panel";
import { useLocale } from "@/components/locale-provider";

export function Landing() {
  const { t } = useLocale();

  return (
    <div className="relative flex min-h-full flex-col bg-paper text-ink">
      <div className="bg-depth-wash absolute inset-0 z-0" aria-hidden />
      <div className="bg-depth absolute inset-0 z-0" aria-hidden />
      <div id="watch-root" className="relative z-10 flex min-h-full flex-1 flex-col">
        <a
          href="#innehall"
          className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:top-2 focus-visible:left-2 focus-visible:z-50 focus-visible:bg-paper focus-visible:px-3 focus-visible:py-2 focus-visible:ring-2 focus-visible:ring-ring"
        >
          {t.skip}
        </a>
        <SiteHeader />

      <main id="innehall" className="watch-stage flex-1">
        <section className="px-6 pt-12 pb-6 sm:px-8 sm:pt-16">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <HeroFlock />
            <h1 className="mt-6 text-5xl font-semibold leading-none text-ink sm:text-6xl">
              {t.hero.title1}
              <br />
              {/* Rubriken bär ingen typografisk accent längre. Copyn är
                  fortfarande delad i `before` / `accent` / `after` — den
                  delningen är billig att ha kvar och dyr att återskapa om
                  ordet någon gång ska särbehandlas igen. */}
              {t.hero.title2.before} {t.hero.title2.accent}
              {t.hero.title2.after}
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-mute">
              {t.hero.lead}
            </p>
            <div className="mt-8 w-full">
              <StartForm centered />
            </div>
          </div>
        </section>

        <section
          id="bevakningen"
          className="scroll-mt-16 overflow-x-hidden px-6 pt-6 pb-16 sm:px-8 sm:pb-20"
        >
          <div className="mx-auto max-w-2xl text-center">
            {/* Rubriken är två meningar där den andra rättar den första.
                Utan balans hamnar ”ändrades.” ensamt på rad två och
                rättelsen tappar sin tyngd. */}
            <h2 className="text-3xl font-semibold text-balance sm:text-4xl">
              {t.watch.title}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-mute">{t.watch.lead}</p>
          </div>
          <div className="mx-auto mt-10 max-w-5xl">
            <WatchPanel />
          </div>
        </section>

        <section
          id="aviseringar"
          className="scroll-mt-16 border-t border-line px-6 py-20 sm:px-8 sm:py-24"
        >
          <div className="mx-auto flex max-w-xl flex-col items-center text-center">
            <h2 className="text-3xl font-semibold sm:text-4xl">
              {t.alert.title}
            </h2>
            <p className="mt-3 max-w-lg text-mute">{t.alert.lead}</p>
            <div className="mt-10 w-full">
              <AlertProof />
            </div>
          </div>
        </section>

        <section
          id="priser"
          className="scroll-mt-16 border-t border-line px-6 py-20 sm:px-8 sm:py-24"
        >
          <Pricing />
        </section>

        <section
          id="faq"
          className="scroll-mt-16 border-t border-line px-6 py-20 sm:px-8"
        >
          <div className="mx-auto max-w-xl">
            <h2 className="text-center text-2xl font-semibold">
              {t.faq.title}
            </h2>
            <div className="mt-8">
              <FaqList />
            </div>
          </div>
        </section>

        <section className="border-t border-line px-6 py-20 sm:px-8 sm:py-24">
          <div className="mx-auto flex max-w-xl flex-col items-center text-center">
            <PixelEagle className="size-12" mode="cycle" />
            <h2 className="mt-6 text-4xl font-semibold leading-none sm:text-5xl">
              {t.closer.title1}
              <br />
              {t.closer.title2}
            </h2>
            <p className="mt-4 max-w-sm text-mute">{t.closer.lead}</p>
            <div className="mt-8 w-full">
              <StartForm
                id="start-igen"
                inputId="watch-url-close"
                centered
              />
            </div>
          </div>
        </section>
      </main>
      <WatchLens />

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-6 py-10 text-center text-xs text-mute sm:flex-row sm:justify-between sm:text-left">
          <p>{t.footer.tagline}</p>
          <p>
            <a
              href="#priser"
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.footer.prices}
            </a>
            <span aria-hidden> · </span>
            <a
              href="#faq"
              className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.footer.faq}
            </a>
            <span aria-hidden> · </span>
            <a
              href="mailto:support@changeeagle.com"
              className="inline-flex min-h-11 items-center px-2 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              support@changeeagle.com
            </a>
          </p>
        </div>
      </footer>
      </div>
    </div>
  );
}
