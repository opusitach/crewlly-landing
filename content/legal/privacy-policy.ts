// Zásady ochrany osobních údajů – text stránky /privacy-policy.
// Upravujte texty přímo zde. Údaje o společnosti se berou z lib/site.ts,
// přepínače (souhlas, cookies) z lib/legal/config.ts.

import { site } from "@/lib/site";
import { PRIVACY_POLICY_UPDATED, optionalCategories, usesConsent } from "@/lib/legal/config";
import type { LegalDocument } from "./types";

const only = <T,>(cond: boolean, ...items: T[]): T[] => (cond ? items : []);

export const privacyPolicy: LegalDocument = {
  title: "Zásady ochrany osobních údajů",
  updated: PRIVACY_POLICY_UPDATED,
  sections: [
    {
      title: "1. Správce osobních údajů",
      blocks: [
        `Správcem osobních údajů je ${site.company}, IČO: ${site.ico}, se sídlem ${site.address}.`,
        "Kontaktní údaje správce:",
        { list: [`E-mail: [${site.email}](mailto:${site.email})`, `Telefon: ${site.phone}`] },
      ],
    },
    {
      title: "2. Rozsah zpracovávaných osobních údajů",
      blocks: [
        // Odpovídá polím formuláře v components/LeadForm.tsx – při změně formuláře upravte i tento seznam.
        "Zpracováváme osobní údaje, které nám poskytnete prostřednictvím kontaktního formuláře na našich webových stránkách, a to:",
        {
          list: [
            "Jméno (případně i příjmení, pokud je uvedete)",
            "E-mailovou adresu",
            "Telefonní číslo (nepovinné)",
            "Název podniku",
            "Vaši roli v podniku (majitel, manažer, jiné)",
            "Počet zaměstnanců podniku",
          ],
        },
        "V souvislosti s návštěvou webových stránek můžeme dále zpracovávat [SKUTEČNĚ ZPRACOVÁVANÉ TECHNICKÉ ÚDAJE].",
      ],
    },
    {
      title: "3. Účel zpracování osobních údajů",
      blocks: [
        "Vaše osobní údaje zpracováváme za účelem:",
        {
          list: [
            "Vyřízení vaší poptávky.",
            "Komunikace týkající se našeho produktu.",
            "Poskytnutí požadovaných informací.",
            "Přípravy případné nabídky.",
            "Zajištění bezpečnosti a řádného fungování webových stránek.",
            ...only(optionalCategories.length > 0, "Používání nepovinných souborů cookie, pokud jste k tomu udělili souhlas."),
          ],
        },
      ],
    },
    {
      title: "4. Právní základ zpracování",
      blocks: [
        "Právním základem zpracování osobních údajů je podle konkrétního účelu:",
        {
          list: [
            "Vyřízení vaší poptávky, komunikace týkající se našeho produktu, poskytnutí požadovaných informací a příprava případné nabídky: provedení opatření před uzavřením smlouvy na vaši žádost podle čl. 6 odst. 1 písm. b) GDPR.",
            "Zajištění bezpečnosti a řádného fungování webových stránek: oprávněný zájem správce podle čl. 6 odst. 1 písm. f) GDPR, spočívající v [SPECIFIKACE OPRÁVNĚNÉHO ZÁJMU].",
            ...only(
              usesConsent,
              "Používání nepovinných souborů cookie a zasílání obchodních sdělení: váš souhlas podle čl. 6 odst. 1 písm. a) GDPR."
            ),
          ],
        },
      ],
    },
    {
      title: "5. Doba uchovávání osobních údajů",
      blocks: [
        "Osobní údaje uchováváme pouze po dobu nezbytnou k naplnění účelu jejich zpracování.",
        "Údaje získané prostřednictvím kontaktního formuláře uchováváme po dobu [DOBA UCHOVÁVÁNÍ NEBO KRITÉRIA PRO JEJÍ URČENÍ].",
      ],
    },
    {
      title: "6. Příjemci osobních údajů",
      blocks: [
        "Osobní údaje mohou být v nezbytném rozsahu zpřístupněny následujícím příjemcům:",
        {
          list: [
            "Poskytovatelům webhostingu.",
            "Poskytovatelům e-mailových služeb.",
            "Poskytovatelům CRM systémů.",
            "Poskytovatelům technické správy webových stránek.",
          ],
        },
        "Konkrétní příjemci nebo jejich kategorie: [SEZNAM SKUTEČNÝCH PŘÍJEMCŮ].",
      ],
    },
    {
      title: "7. Předávání osobních údajů do třetích zemí",
      blocks: [
        "[INFORMACE O TOM, ZDA JSOU OSOBNÍ ÚDAJE PŘEDÁVÁNY MIMO EHP, A PŘÍPADNÝCH PRÁVNÍCH ZÁRUKÁCH PRO TAKOVÉ PŘEDÁVÁNÍ.]",
      ],
    },
    {
      title: "8. Práva subjektů údajů",
      blocks: [
        "V souladu s GDPR máte za stanovených podmínek právo:",
        {
          list: [
            "Na přístup ke svým osobním údajům.",
            "Na opravu nepřesných údajů.",
            "Na výmaz osobních údajů.",
            "Na omezení zpracování.",
            "Na přenositelnost údajů.",
            "Vznést námitku proti zpracování.",
            ...only(
              usesConsent,
              "Kdykoli odvolat udělený souhlas, aniž by tím byla dotčena zákonnost zpracování před jeho odvoláním."
            ),
            "Podat stížnost u příslušného dozorového úřadu.",
          ],
        },
        `Svá práva můžete uplatnit prostřednictvím e-mailu [${site.email}](mailto:${site.email}).`,
        "Dozorovým úřadem v České republice je Úřad pro ochranu osobních údajů, [www.uoou.gov.cz](https://www.uoou.gov.cz).",
      ],
    },
    {
      title: "9. Poskytnutí osobních údajů",
      blocks: [
        "Poskytnutí osobních údajů prostřednictvím kontaktního formuláře je dobrovolné. Bez poskytnutí údajů nezbytných k vyřízení poptávky nemusíme být schopni na vaši poptávku reagovat.",
        "Pro vyřízení poptávky jsou nezbytné údaje označené ve formuláři hvězdičkou (*): jméno, název podniku a e-mailová adresa. Telefonní číslo, údaje o vaší roli v podniku a počtu zaměstnanců jsou nepovinné a slouží k lepší přípravě odpovědi nebo nabídky.",
      ],
    },
    {
      title: "10. Automatizované rozhodování a profilování",
      blocks: ["[DOPLŇ SKUTEČNÉ INFORMACE O AUTOMATIZOVANÉM ROZHODOVÁNÍ A PROFILOVÁNÍ, POKUD K NIM DOCHÁZÍ.]"],
    },
    {
      title: "11. Kontaktní údaje pověřence",
      blocks: ["[DOPLŇ KONTAKTNÍ ÚDAJE POVĚŘENCE PRO OCHRANU OSOBNÍCH ÚDAJŮ, POKUD BYL JMENOVÁN.]"],
    },
  ],
};
