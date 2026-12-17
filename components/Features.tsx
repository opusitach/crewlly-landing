import { FeatureShowcase } from "./FeatureShowcase";
import { MiniFeatures } from "./MiniFeatures";
import { getDict, type Locale } from "@/lib/i18n";

export function Features({ locale }: { locale: Locale }) {
  return (
    <section id="funkce" className="section" aria-labelledby="funkce-title">
      <div className="container">
        <h2 id="funkce-title" className="h2 features-title rv">
          {getDict(locale).features.title}
        </h2>

      </div>

      <FeatureShowcase locale={locale} />

      <div className="container">
        <MiniFeatures locale={locale} />
      </div>
    </section>
  );
}
