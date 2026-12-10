import type { Metadata } from "next";
import { ServiceCityPage } from "@/components/ServiceCityPage";
import { serviceCityPages } from "@/lib/service-city-pages";
import { services, siteConfig } from "@/lib/site-config";
import { cities } from "@/lib/cities";

const entry = serviceCityPages.find((item) => item.slug === "google-meu-negocio-em-belo-horizonte")!;
const service = services.find((item) => item.id === entry.serviceId)!;
const city = cities.find((item) => item.slug === entry.citySlug)!;

export const metadata: Metadata = {
  title: `${service.title} em ${city.name}`,
  description: `${service.metaDescription} Atendimento remoto para empresas de ${city.name}.`,
  alternates: { canonical: `/${entry.slug}` },
  openGraph: {
    title: `${service.title} em ${city.name}`,
    description: service.metaDescription,
    url: `${siteConfig.url}/${entry.slug}`,
  },
};

export default function Page() {
  return <ServiceCityPage entry={entry} service={service} city={city} />;
}
