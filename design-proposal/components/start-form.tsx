"use client";

import { useState } from "react";
import { DotrixIcon } from "@/components/dotrix-icon";
import { useLocale } from "@/components/locale-provider";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Status = "idle" | "empty" | "invalid" | "loading" | "done";

/** Scheman som aldrig ska gå att bevaka, hur de än skrivs. */
const BLOCKED_SCHEME =
  /^(?:javascript|data|file|mailto|tel|blob|about|ftp|ws|wss):/i;
/** Bara `://` räknas som schema. `exempel.se:8080` är värd och port. */
const HAS_SCHEME = /^[a-z][a-z0-9+.-]*:\/\//i;
/** Minst en punkt och en toppdomän som ser ut som en toppdomän. Utan det
    blir `kksl` en giltig URL — den parsar, men den finns inte. */
const HOSTNAME =
  /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:xn--[a-z0-9-]+|[a-z]{2,})$/i;

/**
 * Adressen får skrivas som man säger den: `kksl.com`, inte `https://kksl.com`.
 * Att kräva schemat är att kräva att användaren kan protokollet — och det
 * enda den kunskapen ger oss är fyra tecken vi kan gissa själva. Saknas
 * schema antas https. Returnerar hela adressen, eller null om strängen inte
 * går att läsa som en publik webbadress.
 */
function normalizeUrl(raw: string): string | null {
  const trimmed = raw.trim().replace(/^[\u200b\ufeff]+|[\u200b\ufeff]+$/g, "");
  if (!trimmed) return null;
  if (BLOCKED_SCHEME.test(trimmed)) return null;

  const withScheme = HAS_SCHEME.test(trimmed)
    ? trimmed
    : trimmed.startsWith("//")
      ? `https:${trimmed}`
      : `https://${trimmed}`;

  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  if (!HOSTNAME.test(url.hostname)) return null;
  return url.toString();
}

export function StartForm({
  id = "start",
  inputId = "watch-url",
  centered = false,
}: {
  id?: string;
  inputId?: string;
  centered?: boolean;
}) {
  const { t } = useLocale();
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  /** Adressen som den lästes, inte som den skrevs. Kvitteras i klartext så
      man ser att gissningen blev rätt innan man går vidare. */
  const [resolved, setResolved] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!value.trim()) {
      setStatus("empty");
      return;
    }
    const target = normalizeUrl(value);
    if (!target) {
      setStatus("invalid");
      return;
    }
    setResolved(target);
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 700));
    setStatus("done");
  }

  const busy = status === "loading";
  const error =
    status === "empty"
      ? t.form.empty
      : status === "invalid"
        ? t.form.invalid
        : null;

  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 scroll-mt-24",
        centered && "mx-auto items-center",
      )}
      noValidate
    >
      <Field
        data-invalid={Boolean(error)}
        className={cn("gap-2", centered && "items-center")}
      >
        <FieldLabel htmlFor={inputId} className="sr-only">
          {t.form.label}
        </FieldLabel>
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-stretch">
          <Input
            id={inputId}
            name="url"
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
            placeholder={t.form.placeholder}
            value={value}
            disabled={busy}
            onChange={(e) => {
              setValue(e.target.value);
              if (status !== "idle" && status !== "loading") setStatus("idle");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : hintId}
            className="h-12 w-full min-h-12 shrink-0 bg-card text-base sm:h-11 sm:min-h-11 sm:min-w-0 sm:flex-1 sm:shrink md:text-base"
          />
          <Button
            type="submit"
            disabled={busy}
            className="h-12 w-full rounded-md px-5 sm:h-11 sm:w-auto"
          >
            {busy ? t.form.loading : t.nav.cta}
          </Button>
        </div>
        {error ? (
          <FieldError id={errorId} className={cn(centered && "text-center")}>
            {error}
          </FieldError>
        ) : null}
      </Field>
      {error ? null : status === "done" ? (
        <div
          id={hintId}
          className={cn("flex flex-col gap-1", centered && "items-center")}
          role="status"
        >
          <p className={cn("text-sm text-add", centered && "text-center")}>
            {t.form.done}
          </p>
          {resolved ? (
            <p
              className={cn(
                "font-proof text-2xs break-all text-mute",
                centered && "text-center",
              )}
            >
              {resolved}
            </p>
          ) : null}
        </div>
      ) : (
        <div
          id={hintId}
          className={cn("flex flex-col gap-2", centered && "items-center")}
        >
          <p className={cn("text-sm text-ink", centered && "text-center")}>
            {t.form.next}
          </p>
          <ul
            className={cn(
              "flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-mute",
              centered && "justify-center",
            )}
          >
            <li className="inline-flex items-center gap-1.5">
              <DotrixIcon name="badge" />
              {t.form.free}
            </li>
            <li className="inline-flex items-center gap-1.5">
              <DotrixIcon name="shield" />
              {t.form.noCard}
            </li>
          </ul>
        </div>
      )}
    </form>
  );
}
