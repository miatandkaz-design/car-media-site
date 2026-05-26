import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { CarModelGrid } from "@/components/CarModelGrid";
import { FeedbackForm } from "@/components/home/FeedbackForm";
import { carModels } from "@/lib/data";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getLocale } from "@/lib/i18n/locale";

export default async function Home() {
  const locale = await getLocale();
  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "CarCustom",
    description: dict.site.description,
    url: "https://carcustom.example.com",
    inLanguage: locale === "en" ? "en" : "ja",
    publisher: {
      "@type": "Organization",
      name: "CarCustom",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main-content">
        <HeroSection dict={dict} />

        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <CarModelGrid carModels={carModels} locale={locale} dict={dict} />
          <div className="mt-20">
            <FeedbackForm dict={dict} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
