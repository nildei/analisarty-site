import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { services, faqItems, siteConfig, buildWhatsAppLink, type ServiceDefinition } from "@/lib/site-config";
import { type CityDefinition } from "@/lib/cities";
import { type ServiceCityPage as ServiceCityPageEntry, serviceCityPages } from "@/lib/service-city-pages";

export function ServiceCityPage({
  entry,
  service,
  city,
}: {
  entry: ServiceCityPageEntry;
  service: ServiceDefinition;
  city: CityDefinition;
}) {
  const pageUrl = `${siteConfig.url}/${entry.slug}`;
  const h1 = `${service.title} em ${city.name}`;

  const localFaq = [
    ...service.faqIndices.slice(0, 2).map((index) => faqItems[index]),
    ...(entry.extraFaq ?? []),
    {
      question: `A Analisarty tem escritório em ${city.name}?`,
      answer: `Não. Atendemos empresas em ${city.name} de forma 100% remota, assim como em toda a região metropolitana de Belo Horizonte. Diagnóstico, reuniões e suporte acontecem por WhatsApp e videochamada, sem custo de deslocamento repassado para o cliente.`,
    },
  ];

  const siblingPages = serviceCityPages.filter(
    (item) => item.citySlug === city.slug && item.slug !== entry.slug,
  );

  const cityFacts = city.facts.slice(0, 2);

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Serviços", item: `${siteConfig.url}/servicos` },
      { "@type": "ListItem", position: 3, name: h1, item: pageUrl },
    ],
  };

  const serviceData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: h1,
    description: service.description,
    url: pageUrl,
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: { "@type": "State", name: "Minas Gerais" },
    },
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.fullName,
      url: siteConfig.url,
    },
  };

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: localFaq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }} />

      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-24">
        <div className="grid-overlay absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute left-1/2 top-0 -z-10 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-blue-600/25 blur-[140px]" />

        <Container className="relative max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/40">
            <Link href="/" className="hover:text-white/70">
              Início
            </Link>
            <span>/</span>
            <Link href="/servicos" className="hover:text-white/70">
              Serviços
            </Link>
            <span>/</span>
            <span className="text-white/60">{h1}</span>
          </nav>

          <Reveal>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
              <span className="size-1.5 rounded-full bg-blue-400" />
              {city.name}, Minas Gerais
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              {h1}
            </h1>
          </Reveal>

          {service.id === "google-perfil" && (
            <Reveal delay={0.12}>
              <p className="mt-4 text-sm font-medium text-blue-300">{siteConfig.differentiator}</p>
            </Reveal>
          )}

          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-white/65">
              {service.description} {entry.connector}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button
                href={buildWhatsAppLink(
                  `Olá! Vim pelo site da Analisarty e quero entender como funciona o serviço de ${service.title} para minha empresa em ${city.name}.`,
                )}
                size="lg"
                showArrow
              >
                {service.cta}
              </Button>
              <Button href={`/servicos/${service.id}`} variant="secondary" size="lg">
                Ver visão geral do serviço
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="max-w-3xl">
          <p className="text-base leading-relaxed text-white/65">{service.longDescription}</p>

          <Reveal className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
              O que está incluído
            </h2>
            <ul className="mt-5 space-y-3">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-white/70 sm:text-base">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-400" />
                  {benefit}
                </li>
              ))}
            </ul>
          </Reveal>

          {cityFacts.length > 0 && (
            <Reveal className="mt-10">
              <p className="text-sm font-semibold text-white/50">Sobre {city.name}:</p>
              <ul className="mt-4 space-y-3">
                {cityFacts.map((fact) => (
                  <li key={fact.text} className="text-sm leading-relaxed text-white/65 sm:text-base">
                    {fact.text}{" "}
                    <a
                      href={fact.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-300 underline decoration-blue-300/30 underline-offset-2 hover:text-blue-200"
                    >
                      ({fact.sourceName})
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Dúvidas" title={`Perguntas sobre ${service.title} em ${city.name}`} />
          <Reveal delay={0.1} className="mt-10">
            <Accordion items={localFaq} />
          </Reveal>
        </Container>
      </section>

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow={city.name}
            title={`Outras soluções para empresas em ${city.name}`}
            description={`Conheça o panorama completo de ${city.name} e os demais serviços da Analisarty na região.`}
          />
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={`/agencia-de-marketing-em-${city.slug}`}
              className="hover-glow flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-5 py-2.5 text-sm font-medium text-blue-300 transition-colors hover:text-blue-200"
            >
              Visão geral em {city.name}
              <ArrowRight className="size-3.5" />
            </Link>
            {siblingPages.map((item) => {
              const siblingService = services.find((s) => s.id === item.serviceId);
              if (!siblingService) return null;
              return (
                <Link
                  key={item.slug}
                  href={`/${item.slug}`}
                  className="hover-glow rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm text-white/70 transition-colors hover:border-blue-400/30 hover:text-white"
                >
                  {siblingService.title}
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
