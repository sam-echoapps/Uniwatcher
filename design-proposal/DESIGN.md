# DESIGN.md — ChangeEagle landing

Light mode. Landing säljer stilen. Dashboard senare ärver tokens, inte den här sidans hero.

## Brief

- **Produkt:** ChangeEagle bevakar en *del* av en publik webbsida. När den delen ändras får du vad som lagts till, vad som tagits bort, och före/efter-bilder. Inte “något ändrades”.
- **Publik:** Folk som inte får missa ett fönster — priser, lager, villkor, konkurrenter. Mix konsument (deal) och proffs (dokument, inköp). Opereras från Sverige. EN/SV.
- **Sidans jobb:** Första monitorn igång. Inte demo-bokning.

## Offer / CTA / proof

- **Offer:** Rita en ruta. När den ändras får du vad som hände, med bilder. Gratis att börja. Inget kreditkort. Under formuläret: Dotrix-prickar (badge + sköld), `mute`. Inte `mark`.
- **CTA:** Börja bevaka. I headern kortas den till Börja gratis — se Headern.
- **Proof:** Aviseringen *är* beviset. Mejl som standard. Slack, Teams, Discord, webhook om du vill. “Operated from Sweden” i foten, tyst.

Hero-tes: *Rita en ruta. Se vad som ändras.*

**Rubrikstegen ska bära hela historien ensam.** Testet är att läsa bara `h1` och `h2`, i ordning, utan bröd. Föll man igenom det testet förut: *Rita en ruta. Se vad som ändras.* → *Siffran, meningen, rutan.* → *Aviseringen kommer dit du är.* → *Börja gratis.* Steg två var tre substantiv utan verb — en vacker rad för den som redan förstått produkten, en gåta för alla andra — och ingen rubrik sa vad vi löser eller ens att det handlar om en webbsida. Problemet fanns bara i brödtext, alltså bara för den som redan bestämt sig för att läsa.

Steg två bär nu produktens enda riktiga skiljelinje i klartext: **Inte ”något ändrades”. Vad som ändrades.** Det är samma mening som står i briefen längst upp, och den hör hemma i en rubrik, inte i en fotnot. Problemet — att ingen mejlar när ett pris sjunker eller ett villkor byts ut — ligger kvar i ingressen direkt under, där det får vara konkret. Hero-ingressen namnger objektet (*en webbsida*) som rubriken inte kan namnge utan att tappa sin rytm.

Stegen är alltså: *rita en ruta, se vad som ändras* → *inte något, utan vad* → *det når dig där du är* → *börja gratis*. Löfte, skiljelinje, leverans, tröskel. En rubrik som inte bär ett av de fyra leden ska inte vara en rubrik.

## Referenser (rytm, inte palett)

1. [Aside på Mobbin](https://mobbin.com/sites/aside-b21f6e0b-d990-466d-a184-aa191cf15a72/f346ae41-4365-46a4-b27e-bbcac33cbe63/preview) — luft, en tes, produkten som fönster, en mörk CTA. Inte molnhimlen. Inte pill-knappar överallt. (Centrerad tes är OK — Craft/Selfridges-rytm, inte Aside-split.)
2. [heyclicky.com](https://www.heyclicky.com/) — friktionen att komma igång. Röst som vågar. Inte kaomoji, inte video-först, inte lowercase-lek på en bevakningstjänst som handlar om pengar och villkor.

## Ämnets värld

Beskärningsverktyg, kontaktark, överstrykningspenna på ett utskrift, före/efter i bevismapp. Pixelörnen är avataren: tre PNG (`/eagle-1.png` orange knapp, `/eagle-2.png` cyan, `/eagle-4.png` grön), transparent, ingen svart platta. Knappen snappar mellan de tre i avslutet och i loggan. Nav bara på hover. Konceptet är **ramen du ritar**.

**Hero har ett eget örnark.** Där är den färgade knappen borttagen — en örn som står på en orange platta står på ingenting, och hero behöver att den står på *rutan*. `/eagle-flap-1…5.png` är samma sprajt utan platta, i fem vinglägen framställda ur `eagle-1.png` genom att vingpartiet ovanför axellinjen (rad 0–117 av 211) komprimeras vertikalt. Samma pixelrutnät, samma två kulörer, inget nyritat. Ram 1 är den heraldiska ställningen — vingar uppe, klor ner — och är därför både första bilden i flykten och vilobilden när örnen sitter.

Djup bakom hero: streckad grid från shadcn `background-pattern24` (streckad linje + radiell mask), normaliserad till `--line` / `--muted`. Inte mesh. Inte glow-orbs. Gridet är starkast upptill och dör ut.

Sektion 2 är en **bevispanel**, inte en fanning. **Tre flikar, inte fler:** en siffra, en mening, en ruta. Tre sorters bevis — tal, text, bild — inte tre varianter av samma. Lager är en siffra till och hela sidan är en vagare ruta; de tillhör FAQ:n där produktens fulla omfång står, inte demon. Taket är hur många flikar som ryms på 360 px utan horisontell scroll: en scrollbar i en flikrad är en design som gett upp. Ingen flik får låna ett annat exempel. Panelen är `muted` med ram; korten är `card` så de lyfter ur den. Panelmönster från shadcn `feature211` (muted yta bär sektionen) och `feature175` (flikrad inuti inramad yta), tokens och egen komposition — inte deras pills eller serif. Flikar är Radix `tabs`, ink-fylld aktiv, 44 px, lika breda. Auto-loop som stannar vid tryck; `prefers-reduced-motion`: ingen loop. Korthöjden är låst så inget studsar.

Panelen namnger båda leden: **Sidan du bevakar → Aviseringen du får**, med pil (höger på `sm`, ner under). Sektionens ingress beskriver aldrig sin egen layout — ”till vänster / till höger” är den mest bortkastade meningen på en landningssida, för läsaren ser redan att det finns en vänster och en höger. Rubriken namnger de tre flikarna; ingressen bär insatsen: *Ingen mejlar när ett pris sjunker eller ett villkor byts ut. Du får veta ändå.* Två meningar, den andra kort, två rader på 360 px. Att produktens eget svar *är* ett mejl gör frånvaron av mejl till rätt fiende. Insatsen sägs i pris och villkor, aldrig i ”business intelligence” eller ”insikter” — konkret sak, inte kategori. ”byts ut” hålls ihop med hårt mellanslag, annars bryts partikelverbet mitt itu på desktop. Källkortet har en tunn webbläsarrad — trafikljusprickar och ett inramat adressfält, 35 px — så man ser att det är någon annans sida och inte vår; crop-ramen sitter på det som ändras. Kvittot är etikett + värde — Före `rem` genomstruken, Efter `add` halvfet. Inte två valrutor. Inte tre lika feature-kort. Aviseringar: **samma avisering, olika dörrar** — låsskärm, mejl, Slack, Teams, Discord, webhook. Slack/Teams/Discord är märkena, inte metaforer. Inte en Trusted-by-logorad. Mejl är standard. iPhone är en yta, inte hela beviset.

Priser efter bevis, före FAQ. En tavla med tre celler på landing: Free, Pro, Power. Pro är rekommenderad — ink-cell, pappers-CTA, tyst etikett i hörnet. Inte 1.05x-skala. Inte `mark` på knappar. Free är dörren i hero; Business 49 € och Enterprise i en egen rad under. Jämförelsetabellen ligger i tavlans fot och fälls ut. Struktur från shadcn `pricing45` (kort + grupperad jämförelse) och `pricing30` (kollapsad jämförelse) — deras palett, pills och `overflow-x-auto`-tabell är utrivna, tokens och 360 px gäller.

## Palett (light) — en accent

| Token | OKLCH | Roll |
|---|---|---|
| paper | `oklch(0.972 0.008 242)` | Lightbox-vitt, kallt. Inte gräddvitt. |
| ink | `oklch(0.24 0.028 252)` | Text och primär knapp |
| mute | `oklch(0.48 0.02 252)` | Brödtext, nav |
| line | `oklch(0.88 0.012 242)` | Ramar, crop-linje i vila |
| mark | `oklch(0.84 0.15 92)` | **Enda accenten.** Crop-handtag och överstrykning. Ingen annanstans. |
| add | `oklch(0.42 0.09 155)` | `+` i diff (semantik, inte brand) |
| rem | `oklch(0.50 0.12 25)` | `−` i diff (semantik, inte brand) |
| status-up | `oklch(0.56 0.13 152)` | Driftprick i navet, i drift. 4,08:1 mot paper. |
| status-down | `oklch(0.58 0.16 25)` | Driftprick i navet, störning. 4,29:1 mot paper. |

Mörkt läge: finns i produkten idag. Landing låser light. `.dark` tokens får vänta till dashboard.

**Främmande miljöer är ett undantag med egen budget.** Regeln är inte ”ingen färg utom `mark`” utan ”ingen färg utom `mark` *i vår egen yta*”. Där sidan ritar upp någon annans gränssnitt beskriver färgen innehållet, inte oss — en Discord-avisering som är ljus känns inte som Discord, och en webbläsarrad med grå prickar känns inte som en webbläsare. Två familjer i dag:

- **Kanalytor** i `#aviseringar`: `slack-brand`, `slack-app`, `teams-brand`, `teams-surface`, `discord-app`, `discord-embed`, `discord-text`, `discord-mute`, `discord-brand`, `mail-unread`.
- **Fönsterkrom** i källkortets webbläsarrad i `#bevakningen`: `window-close`, `window-min`, `window-max`. Tre 8 px-prickar i rött, bärnsten och grönt plus ett inramat adressfält — det är hela kromet. Ingen bakåt/framåt-pil, ingen bevel, ingen 2000-talspastisch: sektionens bevis är diffen och crop-rutan, och krom som ritar knappar man inte kan trycka på tävlar med beviset i ett kort som är 224 px högt. Krommet ska säga ”annan miljö” på en tiondels sekund och sedan hålla tyst.

Villkoren är desamma för båda: namngivna tokens i `globals.css`, exponerade i `@theme inline`, aldrig hex i TSX, rent dekorativa (`aria-hidden`), och de läcker aldrig ut i sidans egen palett. `add-on-dark` och `rem-on-dark` är samma diff-semantik justerad för mörka ytor.

**`window-min` mot `mark`.** Den gula fönsterprickan sitter ~70 px från crop-handtagen i samma kort, och två gula element med olika betydelse i samma vy är en riktig risk. Därför är `window-min` dragen mot bärnsten — hue 62 mot `mark`s 92, och en nivå mörkare: `rgb(253,158,61)` mot `mark`s `rgb(238,199,67)`. Formen skiljer också (rund prick, fyrkantigt handtag), men det som faktiskt löser läsningen är sällskapet: en gul prick mellan en röd och en grön är ett trafikljus, inte ett handtag. Ensam hade den varit tvetydig — därför får ingen av de tre färgerna plockas bort.

## Typ

Två familjer, båda bär text. Rubriker: **Sora** (Google) — en av Cherifs display-sans. Bröd och UI: **Recursive**. Inte Inter, inte Geist.

- Display: Sora, vikt 600, tight tracking.
- Bröd: Recursive, vikt 400, `CASL=0`.
- Bevis: Recursive Mono för priser, URL:er, `+`/`−`.

Recursive laddas med `axes: ["MONO"]` i `next/font`. Utan det laddas bara `wght` och `font-variation-settings` i `.font-proof` blir en tyst no-op — `font-proof` såg ut som brödtext i månader. Fler axlar än `MONO` behövs inte: `CASL 0` och `CRSV 0` är redan default.

**Hero-accenten är borttagen.** Sista ordet i `h1` — *ändras* / *changes* — stod i pixeltypsnitt: först Pixelify Sans, sedan Doto, sedan Pixelify igen. Tre omgångar på ett enda ord, med mätningar på var sida, och utfallet blev detsamma varje gång — den som läste rubriken undrade vad som hänt med typsnittet i stället för att läsa vad det stod. Det är svaret på frågan. Ett ord som ska bära sidans argument får inte vara det ord man fastnar på av fel skäl.

Skälet för accenten var att pixelordet band rubriken till pixelörnen. Den bindningen finns kvar utan den: örnen står i samma hero, `rendering-pixelated` håller henne skarp, crop-handtagen är signaturen och rutan under henne visar ett värde som ändrar sig. Rubriken behövde aldrig göra om det jobbet — den behövde bara vara läsbar, vilket den nu är utan undantag.

Copyn är fortfarande delad (`hero.title2` är `before` / `accent` / `after`) trots att inget renderas olika. Delningen kostar ingenting att behålla och är dyr att återskapa i två språk. Men om ordet någon gång ska särbehandlas igen ska skälet vara något annat än att det betyder förändring — det skälet är prövat tre gånger och räcker inte.

Lekfullheten sitter i crop-handtagen och i örnen, inte i typen. Typen har inga undantag alls: ingen andra familj i `h1`, inga pixelord i `h2`, chips, priser eller bröd. Det är inte en försiktighet utan en gräns som testats — varje gång ett ord fick egen typ blev typen det man såg, inte ordet. På landing: örnen är pekare i innehållet (inte i formulär). Hover-crop på `h1`/`h2`, bilder och loggan — inte bröd, chips eller priser i löptext. Inte `cursor: none` över hela sidan.

Undantaget är **prislappen i `#priser`**, och skälet är att regeln ovan handlar om något annat. Den skyddar mot att crop-hovern blir ett allmänt textmönster: drar man musen över en sida och rutan blinkar upp kring varje siffra är den inte längre en gest utan en effekt. Prislappen är inte löptext — den är sakens pris, tre av dem, i den sektion där man väljer. Rutan sitter på det man ska bevaka, kopplad till kortets knapp via `:focus-within`, och den finns ingen annanstans i sektionen: inte på `49 €` i Business-raden, inte på Stripe-raden, inte i FAQ. Regeln gäller alltså fortfarande — den lyder *inte priser i löptext*, inte *inga priser*.

## Layout

Centrerad tes, mer luft. Ingen mitten-nav — logga till vänster, allt annat i ett höger-kluster: driftstatus, Priser, Vanliga frågor, Logga in, språkvalet, Börja gratis. Aktiv `ink`, vila `mute`. Under fältet: nästa steg i klartext, sedan Dotrix-prickarna. Under formuläret: **en bevispanel i två led**, källa till vänster och avisering till höger, stackat under `sm`. Bevis: samma avisering på låsskärm, mejl, Slack, Teams, Discord, webhook — varje kanal ritad som den plattformen faktiskt ser ut, inte samma generiska kort med bytt logga. Inte tre textblock. Avslut: samma formulär. Inte tre lika feature-kort. Inte 01/02/03 i hero.

### Headern

Sex saker ska in där det tidigare stod fyra, så raden bryts i två lägen. Under `lg`: logga, CTA, hamburgare — resten ligger i en panel från höger (Radix `sheet`, fokusfälla, `Escape`, scrollås på sidan bakom). Från `lg`: hela raden inline. Ingen mellanvariant, för det är vid `lg` raden faktiskt får plats.

**Språkväxlingen är en dropdown på desktop och en rak lista i panelen på mobil.** Den tidigare regeln — textpar, inte glob-dropdown — var rätt så länge headern bara bar fyra saker. För två språk kostar en dropdown ett extra klick för samma val, och det är objektivt sämre. Men textparet kostar bredd i varje läge, och den bredden behövs nu till Priser, Vanliga frågor och driftstatus. Dropdownen är priset för att raden ska rymma nav-items som faktiskt leder någonstans. Fortfarande inga flaggor, ingen glob-ikon: triggern är språkkoden i versaler plus en chevron, menyn listar språken med sitt eget namn (Svenska, English). På mobil, där panelen redan löst platsen, finns ingen anledning att gömma valet bakom ännu ett klick — där ligger språken som en rak lista med bock på det aktiva. Blir språken fler någon gång är dropdownen redan rätt form.

**Driftstatus i navet.** Prick + kort mening (”Alla system i drift”), hela raden länkar till `changeeagle.com/status` i ny flik. Trust-signal, inte larm — ingen pulsande prick, ingen badge-pill. Två lägen, `--status-up` och `--status-down`: samma kulörer som `add`/`rem` men ett steg ljusare, för en 8 px prick i `add` läser som svart. Egna namn så diff-semantiken inte börjar betyda uptime. Ingen gul ”degraded” — gult är `mark` och `mark` är sidans enda accent; nyanserna hör hemma på statussidan.

**Headerns CTA är kortare än hero-CTA:n.** Hero säger fortfarande *Börja bevaka* — det är erbjudandet. Headern säger *Börja gratis* / *Start free*: samma mål, men headern behöver inte upprepa hela löftet när rubriken står ovanför, och EN kortas från 145 px till 96 px. ”Gratis” bär dessutom samma ord som prisrubriken.

Träffytor: allt klickbart är minst 44 px. Det gäller språkvalet, nav, statusraden, hamburgaren, panelens rader, header-CTA, typflikar, kanalchips, pris-CTA och foten.

Ingen horisontell scroll någonstans, inte heller inuti en komponent. Om en rad inte ryms på 360 px är raden för lång — korta den, stapla den eller ta bort något. Scrollbaren är symptomet, inte lösningen.

```
[ 🦅 ChangeEagle   ● Alla system i drift  Priser  Vanliga frågor  Logga in  SV ⌄  [Börja gratis] ]
[ 🦅                                                              [Börja gratis]  ☰ ]   ← under lg


                   Rita en ruta.
                   Se vad som ändras.

                   [ https://… ]  [ Börja bevaka ]
                   Rita rutan i nästa steg.


                   Siffran, meningen, rutan.

   ┌ panel ────────────────────────────────────────────────┐
   │ [  En siffra  |  En mening  |    ▉En ruta▉         ]   │
   │                                                        │
   │ SIDAN DU BEVAKAR            AVISERINGEN DU FÅR         │
   │ ┌ northstar.example.com ┐   ┌ 🦅 ChangeEagle    nu ┐   │
   │ │   ┌□  kampanj  □┐     │ → │ Regionen ändrades.   │   │
   │ └───────────────────────┘   │ Före  Vinter 25      │   │
   │                             │ Efter Vår 26         │   │
   │                             └──────────────────────┘   │
   │              Bara det du ritat runt.                   │
   └────────────────────────────────────────────────────────┘


                   Aviseringen kommer dit du är.

                      ┌─ iPhone ──────┐   samma telefon,
                      │ 14:22      ▮▮ │   olika app inuti
                      │ # alerts      │   (här: Slack)
                      │ 🦅 ChangeEagle│
                      │  APP    14:22 │
                      │ ┃ Priset sjönk│
                      │ ┃ €89 → €74   │
                      │ Skriv…        │
                      └───────────────┘
                    Samma avisering, i kanalen.

                   [ Låsskärm Mejl Slack Teams Discord Webhook ]


                          Börja gratis.

   ┌ tavla ─────────────┬─────────────────┬──────────────────┐
   │ Free               │ Pro  REKOMMEND. │ Power            │
   │                    │                 │                  │
   │  0 €               │  □ 9 € □        │  19 €            │
   │  för alltid        │  □     □        │  per månad       │
   │  ✓ 5 bevakningar   │  per månad      │  ✓ 200 bevakn.   │
   │  ✓ …               │  ✓ 50 bevakn.   │  ✓ …             │
   │  [ Börja bevaka ]  │  [  Välj Pro  ] │  [ Välj Power ]  │
   ├────────────────────┴─────────────────┴──────────────────┤
   │              Jämför planerna  ⌄                          │
   ├──────────────┬──────────┬──────────┬─────────────────────┤
   │ VAD DU FÅR   │   Free   │   Pro    │   Power             │
   │ Bevakningar  │    5     │    50    │    200              │
   │ Koll         │  6 tim   │  30 min  │   10 min            │
   └──────────────┴──────────┴──────────┴─────────────────────┘
   ┌ Business 49 € ─────────┬ Enterprise ─────────────────────┐
   └────────────────────────┴─────────────────────────────────┘
              🔒 Säker betalning via Stripe · Avsluta när du vill
```

Rutan runt `9 €` är ritad i vila på Pro och slår upp på de andra vid hover eller när kortets knapp får fokus. Jämförelseraden är stängd i vila.

Kanalbeviset: **en telefonram, sex appar.** Ramen och statusraden är konstanta så jämförelsen blir ärlig — det är samma avisering, inte sex olika produkter. Allt annat innanför glaset följer plattformens egen konvention, för det är igenkänningen som säljer: låsskärmen är iOS-notis på mörkt, mejlet en inkorgsrad med olästprick, Slack en aubergine kanalrubrik med `APP`-bricka och attachment med färgad vänsterkant, Teams ett adaptive card med lila remsa och `BOT`-bricka, Discord mörk yta med embed och blurple `BOT`-tag, webhook rå JSON med `200 OK`. Chattvyerna får ett dött skrivfält i botten — utan det ser skärmen övergiven ut.

Diffen (`€89 → €74`) står med samma add/rem-semantik i alla sex. Det är den fasta punkten mellan vyerna.

Ordningen är **beviset först, dörrarna sedan**: telefonen, bildtexten som säger vilken dörr man tittar på, och därunder kanalraden. Man ska se aviseringen innan man vet att den går att byta kanal — annars läser raden som en inställning istället för ett bevis. Bildtexten sitter kvar hos telefonen eftersom den beskriver glaset, inte raden. Hela blocket är 530 px på 360 px bredd, så telefon och kanalrad ryms i samma vy: klickar man längst ner ser man ändå vad som ändrades.

Priser: **en tavla, sedan en rad.** Free / Pro / Power är självbetjäning och tävlar mot varandra — men de är inte tre flytande kort med luft emellan. De är tre celler i *ett* inramat block, hairline emellan, med jämförelsefoten som fjärde våning. Djupet i sektionen kommer därifrån: `paper` under, tavlans ram, de vita cellerna, Pro:s mörka fält, den nedsänkta foten. Fem värdenivåer och inte en gradient. Tre kort med `gap-4` var det som gjorde sektionen platt — de läste som tre lösa lappar, inte som ett prisblad.

Pro har ingen remsa över kortet och skalas inte upp. `Rekommenderas` står tyst i cellens övre högra hörn, utanför flödet, så plannamnen linjerar i alla tre kolumnerna. En remsa tvärs över cellen läste som en skiljelinje mellan Free och Pro, inte som en flagga för Pro.

Business och Enterprise är samtal, inte klick, och hör därför inte in i tavlan — de ligger i en egen delad rad under, med `outline`-knapp så de inte tävlar med Pro. Att stoppa fem kort i rad krymper de tre som faktiskt konverterar.

**Priset bär crop-rutan.** Hovra ett pris, eller tabba till kortets knapp, och de fyra `mark`-handtagen och en 1 px `outline` slår upp runt siffran — som om man just ritat en ruta runt det man vill bevaka. Det är produktens gest applicerad på prislappen, inte en hover-effekt lånad utifrån. Pro har rutan ritad från början: annars finns gesten bara för den som har en mus, och den ska vara upptäckbar på en telefon också. Handtagen ligger alltid i DOM och byter bara `opacity` och `scale`; ramen är `outline` och inte `border`, för en border hade knuffat siffran. Priset flyttar sig aldrig. Effekten är ren dekor — den bär ingen information och låser ingen funktion, så att den saknas på touch kostar ingenting.

**Jämförelsen fälls ut, aldrig priset.** Foten i tavlan öppnar en fyrradig tabell över de tre självbetjäningsplanerna med korta mono-värden: `5 / 50 / 200`, `6 tim / 30 min / 10 min`. Kortens punktlistor är prosa och går inte att jämföra i huvudet; tabellen är siffror i kolumner och gör det. Det som fälls ihop är alltså *detaljerna*, inte kostnaden — alla fem priser står framme i vila. Att gömma ett pris bakom ett klick på en prissida är att ta betalt för information någon redan bestämt sig för att leta efter. Panelen animerar sin egen höjd via `--radix-collapsible-content-height`, så höjdändringen är avsiktlig i stället för ett hopp. Ingen jämförelsetabell får horisontell scroll: värdena kortas till de ryms på 360 px.

Under raden: `Lock` + **Stripe**-märket i Stripes egen lila, sedan avbokningsraden. Stripe-loggan är samma undantag som plattformsytorna — ett trust-märke betyder inget avfärgat i `mute`. Ingen annan betalikonrad, inga kortlogor. `stripe.svg` bär sin hex i `public/`, aldrig i TSX.

Radius litet (`--radius: 0.4rem`). Crop-ramen nästan skarp. Knappar `rounded-md`, inte pills. Telefonens hörn är enhetsmetafor, inte varumärkesradie. Radierna *inuti* skärmen tillhör plattformen, inte oss.

## Signatur

Crop-ramen med fyra fyrkantiga handtag i `mark`. Det enda elementet sidan ska minnas. Resten tyst.

I hero står ramen ovanför rubriken och örnen landar på dess överkant. Det är inte en andra signatur bredvid den första — det är samma signatur med ett vittne. Rörelsen pekar på ramen; ramen är målet, inte dekoren runt målet. Regeln *resten tyst* gäller fortfarande, och den är skälet till att flocken är liten, blek och håller sig ovanför rubrikens överkant.

**Ramen i hero är inte tom.** Den visade ingenting, och en tom ruta ovanför en rubrik som säger *rita en ruta* är en instruktion utan objekt — man ser gesten men aldrig varför man skulle göra den. Nu står ett pris i den: €89 blir €74.

Ordningen är hela poängen, och den går åt det här hållet: **priset ändras först, örnen kommer sedan.** Hon lyfter in från vänster, värdet vänder medan hon fortfarande är i luften, hon landar på det som redan är sant och sitter kvar med det. Det gör henne till aviseringen, inte till vittnet. Vänder värdet medan hon sitter blir hon i stället någon som råkade se det hända — och då är produkten en åskådare, inte ett bud. Det är hela affärsidén i vilken ordning två saker sker.

Priset står i `font-proof` en grad och en vikt över brödet (`text-base`, 500). Det ska gå att läsa som ett värde, inte gissas som en textur — men inte heller konkurrera med `h1` en rad under. Den statiska diffen vid reducerad rörelse stannar på `text-sm`: den är tre gånger så lång och spränger 6,5 rem-rutan på mobil annars.

Ramen återkommer på tre ställen och det är avsiktligt: i hero (*det här händer*), runt regionen i bevispanelen (*så här ser det ut*), runt priset (*det här kostar det*). Tre gånger samma gest på tre led i samma mening — inte tre dekorationer. Det är också gränsen: en fjärde plats gör handtagen till mönster, och då minns man ingenting. Ny användning av ramen ska motiveras med vilket led i meningen den bär, annars ska den inte in.

Bytet från *det här gör man* till *det här händer* är en verklig förskjutning och ska läsas som en. Hero-ramen lånar ett drag av bevispanelen. Gränsen som håller dem isär är att hero visar **ett** värde som vänder, utan etiketter, utan före/efter-rubriker och utan färg — panelen är den som förklarar. Får hero-ramen en andra rad, en etikett eller en `add`/`rem`-kulör är den inte längre en signatur utan en andra bevispanel, och då ska den tillbaka till att vara tom.

## Motion

Ett ögonblick: handtagen sätter sig, ramen ritas, EFTER fälls in. Örnens knapp snappar mellan tre PNG. `prefers-reduced-motion`: visa slutläget / stilla ram 1.

Prisrutan är samma gest på en annan klocka. `.crop-settle` spelar en gång vid mount och tar en halv sekund; en hover måste svara direkt, så `.price-crop-*` är `transition` i stället för `animation` — 180 ms för ramen, 220 ms för handtagen, samma `cubic-bezier(.16, 1, .3, 1)` som resten av familjen. Handtagen sätter sig medsols med 40 ms mellan varje: ramen ritas först, greppen kommer efter, precis som i ett crop-verktyg. Under `prefers-reduced-motion: reduce` faller transitionerna bort men rutan syns ändå — reducerad rörelse ska ta bort rörelsen, inte informationen.

**Hero är stop-motion, inte transition.** Allt som rör sig i hero-flocken ligger på ett rutnät om 80 ms — 12,5 bilder i sekunden, "on twos" av 25. Varje varaktighet är en multipel av 80 ms och varje timing-funktion är `steps()`, aldrig easing: positionen hoppar från läge till läge precis som vinglägena byts. Ryckigheten är uttrycket. Mjuk interpolation någonstans i det här lagret förstör det, för då blir det en CSS-transition med en fågel på.

Örnen glider in från vänster, flarar, träffar rutans överkant med en bildrutas kompression och en bildrutas studs, och sitter still i tio sekunder innan den lyfter igen. Hela varvet är 16 s, varav 12 s stillastående — hero ska vara en stilla sida där något råkar landa, inte en skärmsläckare. Bakom den korsar tre till fyra små örnar himlen på egna varv; de är blekare och mindre ju längre bort de är, och de flyger aldrig lägre än rubrikens överkant.

Lagret är rent dekorativt: `aria-hidden`, tom `alt`, `pointer-events: none`, egen klippt scen så ingen örn kan orsaka horisontell scroll, och bara `transform` och `opacity` animeras. Höjden är reserverad i flödet — rubriken flyttar sig aldrig.

`prefers-reduced-motion: reduce` ger en fryst bildruta ur samma film: örnen sitter på rutan, flocken står stilla på komponerade platser i olika vinglägen. Inte en amputerad animation — en stillbild som får vara en stillbild.

**Flippen i hero-ramen** ligger på örnens klocka, inte sin egen: samma 16 s, samma 0,32 s fördröjning. Värdet vänder vid **5 %** — hon lyfte in vid 0 % och landar först vid 15 %, så bytet sker med henne synlig men fortfarande i luften — och ställs tillbaka vid **95 %**, långt efter att hon lämnat vid 86 %. Att båda vändningarna ligger utanför de tolv sekunderna hon sitter still är avsiktligt: rutan ska ha ändrat sig *innan* hon når den. Återställningen skjuts till 95 % just för att den inte ska läsa som en andra händelse — vid 90 % är hon fortfarande nära nog rutan för att det ska se ut som att hon vände tillbaka den. Själva vändningen tar 320 ms, fyra rutor på hero-rutnätet, och är det enda i flocken som easar i stället för att stega: en flapp är en fysisk sak som vrider sig, inte en bildruta som byts. Två ytor roterar tillsammans om `rotateX`, `backface-visibility` avgör vilken som syns. `prefers-reduced-motion: reduce` visar hela diffen still — `€89 → €74` — i stället för halva den. Reducerad rörelse ska ta bort rörelsen, inte upplysningen.

**En karusell i taget.** Bevispanelen och kanalbeviset stegar båda av sig själva, men aldrig samtidigt: var och en kräver att den äger mittbandet av vyn (`useInViewCenter`, `rootMargin: -45%`). Två block som ligger under varandra kan inte dela det bandet, så överlämningen sker när man scrollar förbi gränsen. Utanför bandet tickar ingenting — inte heller osynligt.

Kanalbeviset håller kvar varje kanal olika länge: 4 s för låsskärm och mejl, 5,5 s för Slack, Teams, Discord och webhook, som har rubrik, brödtext och ett före/efter-par att hinna läsa. Under telefonen ligger en 2 px hårfin mätare i telefonens bredd som fylls från vänster — samma klocka som bytet, `scaleX` på compositorn, inget som påverkar layout. Den är dekor för skärmläsare och fadar ut så fort karusellen står still. Manuellt val stoppar den för gott: användaren har tagit över, och då ska ingenting flytta sig under handen. Hover och tangentbordsfokus i kanalraden håller den också. `prefers-reduced-motion`: ingen autoplay, ingen mätare.

## Förbjudet

Inter, Geist, lila gradient, gräddvitt+serif+terrakotta, mörk mesh, glow-orbs, sparkle, bento, tre lika feature-kort, Trusted-by-logor, mittenpris 1.05x, gradient-text, “Built for modern teams”, molnhimmel som bakgrund, kaomoji, 01/02/03 i hero, accenten `mark` på knappar eller rubriker.

## Gränsen (stilen landing måste sälja)

Allvar i typ, färg och copy. Lek på ett ställe: ramen — handtagen, och värdet som vänder i den innan örnen landar. Enkelhet: en handling, Börja bevaka.
