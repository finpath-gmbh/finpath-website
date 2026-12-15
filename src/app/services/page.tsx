import { Pfaedi } from "@/components/pfaedi/Pfaedi";
import { ServiceExplorer } from "@/components/services/ServiceExplorer";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { serviceCategories, services, servicesCta, servicesExplorerTexts, servicesHero, servicesMeta } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(servicesMeta, "/services");

export default function ServicesPage() {
  const cards = services.map(({ slug, title, category, summary, intro, illustration }) => ({
    slug,
    title,
    category,
    summary,
    illustration,
    searchText: `${title} ${summary} ${intro}`.toLowerCase(),
  }));
  return (
    <>
      <PageHero
        {...servicesHero}
        mascot={<Pfaedi pose="point" prop="magnifier" mood="surprised" look="right" className="h-56 w-auto drop-shadow-xl" />}
      />
      <ServiceExplorer services={cards} categories={serviceCategories} texts={servicesExplorerTexts} />
      <CtaBanner {...servicesCta} />
    </>
  );
}
