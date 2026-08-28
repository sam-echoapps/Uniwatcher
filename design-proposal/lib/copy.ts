export const locales = ["sv", "en"] as const;
export type Locale = (typeof locales)[number];

export type WatchType = "price" | "text" | "region";
export type FaqId = "how" | "install" | "where" | "pixels" | "cost";
export type PlanId = "free" | "pro" | "power";
export type AlertChannel =
  | "lock"
  | "mail"
  | "slack"
  | "teams"
  | "discord"
  | "webhook";

export const alertChannels: AlertChannel[] = [
  "lock",
  "mail",
  "slack",
  "teams",
  "discord",
  "webhook",
];

export type Copy = {
  skip: string;
  nav: {
    login: string;
    /** Hero-formulärets knapp. Sidans erbjudande, oförkortat. */
    cta: string;
    /** Headerns knapp. Samma mål, men headern har inte plats för hela löftet. */
    ctaShort: string;
    language: string;
    prices: string;
    faq: string;
    menu: string;
    close: string;
    status: string;
    statusUp: string;
    statusDown: string;
    newTab: string;
  };
  hero: {
    title1: string;
    /** Rad två delad så det sista ordet kan bära sin egen stil. */
    title2: { before: string; accent: string; after: string };
    lead: string;
  };
  form: {
    label: string;
    /** Bara värdnamn — fältet ska visa att schemat inte behövs. */
    placeholder: string;
    empty: string;
    invalid: string;
    loading: string;
    done: string;
    next: string;
    free: string;
    noCard: string;
  };
  watch: {
    title: string;
    lead: string;
    hint: string;
    source: string;
    result: string;
    types: Record<WatchType, { name: string; caption: string }>;
    before: string;
    after: string;
    cards: Record<
      WatchType,
      {
        label: string;
        title: string;
        before: string;
        after: string;
        toast: string;
      }
    >;
  };
  alert: {
    title: string;
    lead: string;
    date: string;
    now: string;
    stock: string;
    sample: string;
    subject: string;
    link: string;
    today: string;
    composer: string;
    standard: string;
    hint: string;
    channels: Record<
      AlertChannel,
      { name: string; caption: string; place: string }
    >;
  };
  pricing: {
    title: string;
    lead: string;
    recommended: string;
    custom: {
      label: string;
      business: { name: string; price: string; blurb: string; cta: string };
      enterprise: { name: string; blurb: string; cta: string };
    };
    secure: string;
    cancel: string;
    compare: {
      open: string;
      close: string;
      feature: string;
      rows: { label: string; values: Record<PlanId, string> }[];
    };
    plans: Record<
      PlanId,
      {
        period: string;
        blurb: string;
        features: string[];
        cta: string;
      }
    >;
  };
  faq: {
    title: string;
    items: { id: FaqId; q: string; a: string }[];
  };
  closer: {
    title1: string;
    title2: string;
    lead: string;
  };
  footer: {
    tagline: string;
    prices: string;
    faq: string;
  };
};

export const copy: Record<Locale, Copy> = {
  sv: {
    skip: "Hoppa till innehållet",
    nav: {
      login: "Logga in",
      cta: "Börja bevaka",
      ctaShort: "Börja gratis",
      language: "Språk",
      prices: "Priser",
      faq: "Vanliga frågor",
      menu: "Meny",
      close: "Stäng",
      status: "Driftstatus",
      statusUp: "Alla system i drift",
      statusDown: "Driftstörning",
      newTab: "öppnas i ny flik",
    },
    hero: {
      title1: "Rita en ruta.",
      title2: { before: "Se vad som", accent: "ändras", after: "." },
      lead:
        "Klistra in en webbsida och rita en ruta runt det som betyder något. Ändras rutan får du veta exakt vad — med före och efter.",
    },
    form: {
      label: "Adress att bevaka",
      placeholder: "exempel.se/priser",
      empty: "Klistra in en adress först.",
      invalid: "Det där ser inte ut som en webbadress. Prova exempel.se.",
      loading: "Kollar…",
      done: "Så startar första bevakningen. Här stannar vi — ingen monitor skapas i den här prototypen.",
      next: "Rita rutan i nästa steg.",
      free: "Gratis att börja",
      noCard: "Inget kreditkort",
    },
    watch: {
      title: "Inte ”något ändrades”. Vad som ändrades.",
      /** Hårt mellanslag i "byts ut" — annars bryts partikelverbet mitt itu på desktop. */
      lead:
        "Ingen mejlar när ett pris sjunker eller ett villkor byts\u00a0ut. Du får veta ändå — och du får se exakt vad.",
      hint: "Tryck en typ för att se exemplet.",
      source: "Sidan du bevakar",
      result: "Aviseringen du får",
      types: {
        price: { name: "En siffra", caption: "När priset sjunker." },
        text: { name: "En mening", caption: "När en mening byts ut." },
        region: { name: "En ruta", caption: "Bara det du ritat runt." },
      },
      before: "Före",
      after: "Efter",
      cards: {
        price: {
          label: "Visa pris: 89 till 74 euro",
          title: "Trail Runner Pro 3",
          before: "€89",
          after: "€74",
          toast: "Priset sjönk 17%.",
        },
        text: {
          label: "Visa mening: leverans byttes",
          title: "Villkor",
          before: "Leverans 3–5 vardagar.",
          after: "Leverans 10–14 vardagar.",
          toast: "Meningen om leverans byttes ut.",
        },
        region: {
          label: "Visa bildruta: vinterkampanj byttes mot vår",
          title: "Kampanj",
          before: "Vinter 25",
          after: "Vår 26",
          toast: "Den markerade regionen ändrades.",
        },
      },
    },
    alert: {
      title: "Aviseringen kommer dit du är.",
      lead: "Samma bevis, olika dörrar. Mejl som standard — eller Slack, Teams, Discord och webhook. Du väljer var det landar. På natten kan det vänta till morgonen.",
      date: "Fredag 28 augusti",
      now: "nu",
      stock: "€89 → €74 · 3 kvar i 42",
      sample: "Trail Runner Pro 3 · −17%",
      subject: "Priset sjönk på Trail Runner Pro 3",
      link: "Se skillnaden",
      today: "Idag 14:22",
      composer: "Skriv ett meddelande",
      standard: "standard",
      hint: "Välj var samma avisering ska visas.",
      channels: {
        lock: {
          name: "Låsskärm",
          place: "",
          caption: "Även när du inte sitter vid mejlen.",
        },
        mail: {
          name: "Mejl",
          place: "Inkorg",
          caption: "Standard. Inget extra att sätta upp.",
        },
        slack: {
          name: "Slack",
          place: "#alerts",
          caption: "Samma avisering, i kanalen.",
        },
        teams: {
          name: "Teams",
          place: "ChangeEagle",
          caption: "Samma avisering, i chatten.",
        },
        discord: {
          name: "Discord",
          place: "#bevakning",
          caption: "Samma avisering, i servern.",
        },
        webhook: {
          name: "Webhook",
          place: "POST /hooks",
          caption: "JSON till ditt eget system.",
        },
      },
    },
    pricing: {
      title: "Börja gratis.",
      lead: "Fem bevakningar för alltid, utan kreditkort. Betala bara om du vill kolla oftare.",
      recommended: "Rekommenderas",
      custom: {
        label: "Större behov",
        business: {
          name: "Business",
          price: "49 € / mån",
          blurb: "Fler bevakningar, teamkonton och delade kanaler.",
          cta: "Välj Business",
        },
        enterprise: {
          name: "Enterprise",
          blurb: "Egen volym, egna villkor, avtal och SLA.",
          cta: "Hör av dig",
        },
      },
      secure: "Säker betalning via",
      cancel: "Avsluta när du vill — bevakningarna ligger kvar.",
      compare: {
        open: "Jämför planerna",
        close: "Stäng jämförelsen",
        feature: "Vad du får",
        rows: [
          {
            label: "Bevakningar",
            values: { free: "5", pro: "50", power: "200" },
          },
          {
            label: "Koll",
            values: { free: "6 tim", pro: "30 min", power: "10 min" },
          },
          {
            label: "Bildkoll",
            values: { free: "1 / dygn", pro: "1 / tim", power: "2 / tim" },
          },
          {
            label: "Krediter / mån",
            values: { free: "500", pro: "15 000", power: "50 000" },
          },
        ],
      },
      plans: {
        free: {
          period: "för alltid",
          blurb: "Några saker som inte får missas.",
          features: [
            "5 bevakningar",
            "Koll var 6:e timme",
            "Bildkoll en gång per dygn",
            "500 krediter per månad",
          ],
          cta: "Börja bevaka",
        },
        pro: {
          period: "per månad, moms in",
          blurb: "När fönstret är litet.",
          features: [
            "50 bevakningar",
            "Koll var 30:e minut",
            "Bildkoll varje timme",
            "15 000 krediter per månad",
          ],
          cta: "Välj Pro",
        },
        power: {
          period: "per månad, moms in",
          blurb: "När du lever på att vara först.",
          features: [
            "200 bevakningar",
            "Koll var 10:e minut",
            "Bildkoll var 30:e minut",
            "50 000 krediter per månad",
          ],
          cta: "Välj Power",
        },
      },
    },
    faq: {
      title: "Vanliga frågor",
      items: [
        {
          id: "how",
          q: "Hur funkar det?",
          a: "Du klistrar in adressen. Sen väljer du vad som ska bevakas: ett pris, om det finns i lager, en viss text, hela sidan, eller en ruta du ritar på en bild. Vi tittar igen på det schema du valt. Första gången villkoret slår in får du ett mejl — med vad som lagts till, vad som tagits bort, eller före- och efterbilder.",
        },
        {
          id: "install",
          q: "Behöver jag installera något?",
          a: "Nej. Inget att ladda ner, inget att lägga in i Chrome. Du klistrar in adressen här. Kreditkort behövs inte för att börja. Öppna sidor funkar. Sidor bakom inloggning eller hård bot-spärr kan vi inte nå.",
        },
        {
          id: "where",
          q: "Vart kommer aviseringen?",
          a: "Till mejlen. Samma avisering kan gå till Slack, Teams, Discord eller en webhook. På natten kan det ligga och vänta till morgonen — du missar inget, du blir bara inte väckt.",
        },
        {
          id: "pixels",
          q: "Varför får jag inte en avisering för varje pixel?",
          a: "Medvetet. Typsnittsutjämning och annat brus räknas bort. En avisering betyder att något en människa skulle kalla en ändring har hänt.",
        },
        {
          id: "cost",
          q: "Vad kostar det?",
          a: "Gratis: fem bevakningar, för alltid, utan kreditkort. Pro är 9 € i månaden med moms. Power 19 € och Business 49 € om du vill kolla oftare och ha fler sidor. Avsluta när du vill — bevakningarna ligger kvar.",
        },
      ],
    },
    closer: {
      title1: "Klistra in sidan",
      title2: "du inte får missa.",
      lead: "Gratis. Rita rutan i nästa steg.",
    },
    footer: {
      tagline: "ChangeEagle. Operated from Sweden.",
      prices: "Priser",
      faq: "Vanliga frågor",
    },
  },
  en: {
    skip: "Skip to content",
    nav: {
      login: "Log in",
      cta: "Start monitoring",
      ctaShort: "Start free",
      language: "Language",
      prices: "Pricing",
      faq: "FAQ",
      menu: "Menu",
      close: "Close",
      status: "Service status",
      statusUp: "All systems operational",
      statusDown: "Service disruption",
      newTab: "opens in a new tab",
    },
    hero: {
      title1: "Draw a box.",
      title2: { before: "See what", accent: "changes", after: "." },
      lead:
        "Paste a web page and draw a box around what matters. When the box changes, you get exactly what changed — before and after.",
    },
    form: {
      label: "Address to watch",
      placeholder: "example.com/pricing",
      empty: "Paste an address first.",
      invalid: "That does not look like a web address. Try example.com.",
      loading: "Checking…",
      done: "That is how the first monitor starts. We stop here — this prototype does not create a monitor.",
      next: "Draw the box in the next step.",
      free: "Free to start",
      noCard: "No credit card",
    },
    watch: {
      title: "Not “something changed”. What changed.",
      lead:
        "Nobody emails you when a price drops or a clause is rewritten. You find out anyway — and you see exactly what.",
      hint: "Press a type to see the example.",
      source: "The page you watch",
      result: "The notification you get",
      types: {
        price: { name: "A number", caption: "When the price drops." },
        text: { name: "A sentence", caption: "When a sentence is replaced." },
        region: { name: "A box", caption: "Only what you drew around." },
      },
      before: "Before",
      after: "After",
      cards: {
        price: {
          label: "Show price: 89 to 74 euro",
          title: "Trail Runner Pro 3",
          before: "€89",
          after: "€74",
          toast: "Price dropped 17%.",
        },
        text: {
          label: "Show sentence: delivery terms swapped",
          title: "Terms",
          before: "Delivery in 3–5 weekdays.",
          after: "Delivery in 10–14 weekdays.",
          toast: "The delivery sentence was replaced.",
        },
        region: {
          label: "Show image region: winter campaign swapped for spring",
          title: "Campaign",
          before: "Winter 25",
          after: "Spring 26",
          toast: "The selected region changed.",
        },
      },
    },
    alert: {
      title: "The notification meets you where you are.",
      lead: "The same proof, different doors. Email by default — or Slack, Teams, Discord and a webhook. You pick where it lands. At night it can wait until morning.",
      date: "Friday 28 August",
      now: "now",
      stock: "€89 → €74 · 3 left in 42",
      sample: "Trail Runner Pro 3 · −17%",
      subject: "Price dropped on Trail Runner Pro 3",
      link: "See the difference",
      today: "Today 14:22",
      composer: "Message",
      standard: "default",
      hint: "Choose where the same notification should appear.",
      channels: {
        lock: {
          name: "Lock screen",
          place: "",
          caption: "Even when you are not in your inbox.",
        },
        mail: {
          name: "Email",
          place: "Inbox",
          caption: "Default. Nothing extra to set up.",
        },
        slack: {
          name: "Slack",
          place: "#alerts",
          caption: "The same notification, in the channel.",
        },
        teams: {
          name: "Teams",
          place: "ChangeEagle",
          caption: "The same notification, in the chat.",
        },
        discord: {
          name: "Discord",
          place: "#watch",
          caption: "The same notification, on the server.",
        },
        webhook: {
          name: "Webhook",
          place: "POST /hooks",
          caption: "JSON into your own system.",
        },
      },
    },
    pricing: {
      title: "Start free.",
      lead: "Five monitors forever, no credit card. Pay only if you want to check more often.",
      recommended: "Recommended",
      custom: {
        label: "Bigger needs",
        business: {
          name: "Business",
          price: "€49 / mo",
          blurb: "More monitors, team seats and shared channels.",
          cta: "Choose Business",
        },
        enterprise: {
          name: "Enterprise",
          blurb: "Your volume, your terms, contract and SLA.",
          cta: "Get in touch",
        },
      },
      secure: "Secure payment via",
      cancel: "Cancel whenever you want — the monitors stay.",
      compare: {
        open: "Compare the plans",
        close: "Close the comparison",
        feature: "What you get",
        rows: [
          {
            label: "Monitors",
            values: { free: "5", pro: "50", power: "200" },
          },
          {
            label: "Checks",
            values: { free: "6 h", pro: "30 min", power: "10 min" },
          },
          {
            label: "Picture checks",
            values: { free: "1 / day", pro: "1 / hour", power: "2 / hour" },
          },
          {
            label: "Credits / mo",
            values: { free: "500", pro: "15,000", power: "50,000" },
          },
        ],
      },
      plans: {
        free: {
          period: "forever",
          blurb: "A few things you cannot miss.",
          features: [
            "5 monitors",
            "Check every 6 hours",
            "Picture check once a day",
            "500 credits per month",
          ],
          cta: "Start monitoring",
        },
        pro: {
          period: "per month, VAT included",
          blurb: "When the window is small.",
          features: [
            "50 monitors",
            "Check every 30 minutes",
            "Picture check every hour",
            "15,000 credits per month",
          ],
          cta: "Choose Pro",
        },
        power: {
          period: "per month, VAT included",
          blurb: "When being first is the job.",
          features: [
            "200 monitors",
            "Check every 10 minutes",
            "Picture check every 30 minutes",
            "50,000 credits per month",
          ],
          cta: "Choose Power",
        },
      },
    },
    faq: {
      title: "FAQ",
      items: [
        {
          id: "how",
          q: "How does it work?",
          a: "You paste the address. Then you pick what to watch: a price, whether it is in stock, a specific sentence, the whole page, or a box you draw on a picture. We look again on the schedule you chose. The first time the condition hits, you get an email — with what was added, what was removed, or before and after pictures.",
        },
        {
          id: "install",
          q: "Do I need to install anything?",
          a: "No. Nothing to download, nothing to add to Chrome. You paste the address here. No credit card to start. Public pages work. Pages behind login or a hard bot wall we cannot reach.",
        },
        {
          id: "where",
          q: "Where does the notification go?",
          a: "To email. The same notification can go to Slack, Teams, Discord or a webhook. At night it can wait until morning — you miss nothing, you just are not woken up.",
        },
        {
          id: "pixels",
          q: "Why doesn’t it notify on every pixel?",
          a: "On purpose. Font smoothing and other noise is ignored. A notification means something a person would call a change has happened.",
        },
        {
          id: "cost",
          q: "What does it cost?",
          a: "Free: five monitors, forever, no credit card. Pro is €9 a month including VAT. Power €19 and Business €49 if you want to check more often and watch more pages. Cancel whenever you want — the monitors stay.",
        },
      ],
    },
    closer: {
      title1: "Paste the page",
      title2: "you cannot miss.",
      lead: "Free. Draw the box in the next step.",
    },
    footer: {
      tagline: "ChangeEagle. Operated from Sweden.",
      prices: "Pricing",
      faq: "FAQ",
    },
  },
};
