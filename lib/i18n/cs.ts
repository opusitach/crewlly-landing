// Czech copy of the landing page (the default locale, served at /).
// The English copy (./en.ts) must have the same shape: the Dict type is derived from this file.
// Legal pages (app/(cs)/privacy-policy, app/(cs)/cookies) are Czech only and don't use these dictionaries.

export const cs = {
  meta: {
    title: "Crewlly – rozpis směn, spropitné a výplaty pro gastro",
    description:
      "Rozpis směn za pár minut, spropitné a výplaty se spočítají samy. Směny, povinnosti, spropitné a výplaty týmu v jedné aplikaci pro kavárny, bary a restaurace.",
    ogTitle: "Crewlly – rozpis směn, spropitné a výplaty",
    ogDescription: "Směny, povinnosti, spropitné a výplaty celého týmu v jedné aplikaci.",
    ogLocale: "cs_CZ",
  },

  values: {
    trialDays: "14 dní",
    setupDays: "24 hodin",
    priceFrom: "990 Kč",
  },

  header: {
    nav: [
      { href: "#funkce", label: "Funkce" },
      { href: "#jak-to-funguje", label: "Jak to funguje" },
      { href: "#cena", label: "Cena" },
      { href: "#faq", label: "Časté dotazy" },
    ],
    brandLabel: "Crewlly, na začátek stránky",
    mainNav: "Hlavní navigace",
    mobileNav: "Mobilní navigace",
    openMenu: "Otevřít menu",
    closeMenu: "Zavřít menu",
    cta: "Vyzkoušet zdarma",
    languageLabel: "Jazyk",
  },

  hero: {
    titleStart: "Rozpis směn za pár minut.",
    titleAccent: "Spropitné a výplaty se spočítají samy",
    lead: "Konec rozpisů v Excelu a změn ztracených ve WhatsAppu. Směny, povinnosti, spropitné a výplaty celého týmu máte v jedné aplikaci pro kavárny, bary a restaurace",
    bullets: [
      "Jasné povinnosti pro každou pozici",
      "Spropitné podle odpracovaných hodin, bez debat",
      "Vše nastavíme společně s vámi, bez závazků",
    ],
    cta: "Vyzkoušet zdarma",
    imageAlt: "Přehled provozovny v aplikaci Crewlly",
  },

  pain: {
    title: "Zní vám to povědomě?",
    lead: "Rozpis, tržby a spropitné jsou rozházené po chatech, tabulkách a sešitech. Crewlly je dá na jedno místo",
    /** Same order as CHIPS in components/Pain.tsx. */
    chips: ["WhatsApp", "Excel", "Sešit", "Papírek", "Telefon", "SMS"],
    /** Same order as QUESTIONS in components/Pain.tsx. */
    questions: ["Kdo jde v sobotu?", "Kde je rozpis?", "Kolik dostanu?", "Proč kasa nesedí?"],
    venue: "Váš podnik",
    without: "Bez Crewlly",
    with: "S Crewlly",
    withoutLabel:
      "Bez Crewlly: rozpis, tržby a spropitné jsou rozházené po WhatsAppu, Excelu, sešitu, papírcích, telefonech a SMS",
    withLabel: "S Crewlly: váš podnik má jedno propojení na Crewlly, kde jsou směny, povinnosti, spropitné i výplaty",
    link: "1 propojení",
    /** Same order as MODULES in components/Pain.tsx. */
    modules: ["Směny", "Povinnosti", "Spropitné", "Výplaty"],
    noteStart: "Všechno na jednom místě.",
    noteBold: "Každý ví, co dělat",
  },

  features: {
    title: "Všechno, co potřebujete pro tým, na jednom místě",
    /** Same order as FEATURES in components/FeatureShowcase.tsx. */
    showcase: [
      {
        title: "Plánování směn",
        text: "Rozpis na celý týden máte hotový za pár minut. Tým ho vidí hned v telefonu a o každé změně dostane upozornění",
        screenTitle: "Rozpis směn",
        shot: "Screenshot: týdenní rozpis směn (mobil)",
      },
      {
        title: "Povinnosti a zaučení podle pozic",
        text: "Pro každou pozici – baristu, číšníka, kuchaře – si nastavíte vlastní úkoly a pravidla. Zaměstnanec je má na směně vždy před očima, manažer kontroluje, co je hotové. Nováček ví, co dělat, od prvního dne",
        screenTitle: "Povinnosti",
        shot: "Screenshot: povinnosti na směně (mobil)",
      },
      {
        title: "Spropitné podle odpracovaných hodin",
        text: "Spravedlivě a automaticky. Žádné počítání na papírku a žádné debaty na konci směny",
        screenTitle: "Spropitné",
        shot: "Screenshot: rozdělení spropitného (mobil)",
      },
    ],
    /** Same order as EXTRAS in components/MiniFeatures.tsx. */
    extras: [
      {
        title: "Pokladna",
        text: "Můžete nastavit informační pokladnu pro vytváření přehledů (bez přijímání plateb a vystavování účtenek)",
      },
      { title: "Upozornění", text: "Tým se o nové směně nebo změně dozví hned" },
      { title: "Pokuty a bonusy", text: "Jasná pravidla, která se rovnou propíšou do výplaty" },
      { title: "Mzdy", text: "Hodiny, spropitné, bonusy i pokuty spočítané na konci měsíce" },
    ],
  },

  benefits: {
    title: "Co z toho máte",
    scrollHint: "Scrollujte dál",
    /** Same order as ICONS in components/Benefits.tsx. */
    items: [
      {
        title: "Majitel",
        text: "Standardy podniku se dodržují, i když tam zrovna nejste. Přehled o nákladech na personál a výplaty bez chyb",
      },
      {
        title: "Manažer",
        text: "Rozpis směn bez telefonování a přepisování. Vidíte, kdo kdy pracuje a co je na směně hotové",
      },
      {
        title: "Tým",
        text: "Směny a povinnosti vždy po ruce v telefonu. Spravedlivé spropitné, méně debat, lepší atmosféra",
      },
    ],
  },

  steps: {
    eyebrow: "Jak to funguje",
    title: "Začít je jednoduché",
    cta: "Vyzkoušet zdarma",
    items: [
      { title: "Ozvete se nám", body: "Nechte nám kontakt nebo nám napište na Telegramu či WhatsAppu" },
      {
        title: "Vše nastavíme společně s vámi",
        body: "Do {setupDays} společně připravíme zaměstnance, pozice a jejich povinnosti, směny i pravidla spropitného",
      },
      { title: "Zkoušíte zdarma", body: "Platíte, až když vám Crewlly dává smysl" },
    ],
  },

  pricing: {
    title: "Cena",
    from: "Od",
    perMonth: "měsíčně",
    included: ["Všechny funkce", "Nastavení na míru", "Podpora v češtině", "Průběžné aktualizace"],
    note: "Přesnou cenu domluvíme podle velikosti vašeho podniku",
    trial: "Prvních {trialDays} zdarma",
    cta: "Vyzkoušet zdarma",
  },

  faq: {
    title: "Časté dotazy",
    items: [
      [
        "Nahrazuje Crewlly pokladní systém?",
        "Ne. Pokladní systém řeší prodej, Crewlly řeší lidi: směny, povinnosti, spropitné a výplaty. Funguje vedle vaší pokladny",
      ],
      [
        "Můžu si povinnosti a pravidla nastavit podle sebe?",
        "Ano. Každá pozice může mít vlastní úkoly a pravidla a kdykoli je upravíte. Při zavedení je s vámi nastavíme my",
      ],
      [
        "Jak dlouho trvá zavedení?",
        "Zabere to jen pár hodin, pokud budete k dispozici, a společně s vámi přizpůsobíme aplikaci vašemu podniku a vašim pravidlům",
      ],
      [
        "Musí si zaměstnanci něco instalovat?",
        "Ne, aplikace funguje přes web, takže není třeba nic instalovat, vše funguje přes browser",
      ],
      [
        "Jak přesně se počítá spropitné?",
        "Spropitné lze vypočítat podle různých vzorců, které si sami nastavíte: buď podle počtu odpracovaných hodin, nebo rovným dílem pro celý tým. V prvním případě budou ti zaměstnanci, kteří odpracovali více hodin, dostávat proporcionálně větší podíl ze celkové částky spropitného",
      ],
      ["Hodí se to i pro malý podnik s pár zaměstnanci?", "Ano, Crewlly se hodí pro podnik jakékoli velikosti"],
      ["Co se stane po zkušební době?", "Pokud budete chtít pokračovat, domluvíme cenu. Pokud ne, nic neplatíte"],
      [
        "Kde jsou uložená data a jak je to s GDPR?",
        "Aplikační server je umístěn u oficiálního poskytovatele cloudových služeb v EU, takže ochrana osobních údajů a nařízení GDPR se na něj plně vztahují",
      ],
    ] as [string, string][],
  },

  cta: {
    title: "Vyzkoušejte Crewlly ve svém podniku",
    lead: "Nechte nám kontakt. Ozveme se do 24 hodin v pracovní dny a domluvíme ukázku nebo nám napište na Telegram",
    telegramLabel: "Napište nám na Telegram",
  },

  form: {
    errors: {
      name: "Vyplňte prosím jméno",
      venue: "Vyplňte prosím název podniku",
      phone: "Zadejte prosím platné telefonní číslo",
      email: "Zadejte prosím platný e-mail",
    },
    success: "Díky! Ozveme se do 24 hodin v pracovní dny",
    failed: "Poptávku se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám napište na",
    name: "Jméno *",
    venue: "Název podniku *",
    phone: "Telefon",
    email: "E-mail *",
    role: "Vaše role",
    /** value: what the lead endpoint receives (kept the same in every language); label: what the visitor sees. */
    roles: [
      { value: "Majitel", label: "Majitel" },
      { value: "Manažer", label: "Manažer" },
      { value: "Jiné", label: "Jiné" },
    ],
    teamSize: "Počet zaměstnanců",
    teamSizes: [
      { value: "do 10", label: "do 10" },
      { value: "10–25", label: "10–25" },
      { value: "25–50", label: "25–50" },
      { value: "50+", label: "50+" },
    ],
    marketingOptIn: "Souhlasím se zasíláním obchodních sdělení e-mailem. Svůj souhlas mohu kdykoli odvolat.",
    submitting: "Odesílám…",
    submit: "Chci vyzkoušet zdarma",
    legalStart:
      "Vaše osobní údaje zpracováváme za účelem vyřízení vaší poptávky a související komunikace. Více informací naleznete v",
    legalLink: "Zásadách ochrany osobních údajů",
    legalEnd: ".",
  },

  footer: {
    ico: "IČO",
    address: "Sídlo",
    email: "E-mail",
    legalNav: "Právní informace",
    privacy: "Zásady ochrany osobních údajů",
    cookies: "Zásady používání cookies",
    cookieSettings: "Nastavení cookies",
  },

  mobileCta: "Vyzkoušet zdarma",
};

export type Dict = typeof cs;
