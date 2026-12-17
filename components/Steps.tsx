import HowItWorks09 from "@/components/ui/how-it-works-09";
import { site } from "@/lib/site";
import { fill, getDict, type Locale } from "@/lib/i18n";

export function Steps({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const s = t.steps;
  return (
    <HowItWorks09
      id="jak-to-funguje"
      eyebrow={s.eyebrow}
      title={s.title}
      steps={s.items.map((step) => ({ title: step.title, body: fill(step.body, t.values) }))}
      cta={{ label: s.cta, href: site.leadHref }}
    />
  );
}
