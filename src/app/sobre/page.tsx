import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Target, Handshake, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a Analisarty e Nildeí Almeida, responsável pela estratégia, marketing e tecnologia por trás do negócio.",
  alternates: { canonical: "/sobre" },
  openGraph: {
    title: `Sobre | ${siteConfig.fullName}`,
    url: `${siteConfig.url}/sobre`,
  },
};

const pillars = [
  {
    icon: Target,
    title: "Visão estratégica",
    description: "Cada ação tem um motivo e um objetivo claro, ligado ao crescimento do seu negócio.",
  },
  {
    icon: Handshake,
    title: "Parceria próxima",
    description: "Você conversa diretamente com quem entende e acompanha o seu projeto.",
  },
  {
    icon: ShieldCheck,
    title: "Transparência",
    description: "Sem promessas impossíveis. Você sabe exatamente o que está sendo feito e por quê.",
  },
];

export default function SobrePage() {
  const pageUrl = `${siteConfig.url}/sobre`;

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Sobre", item: pageUrl },
    ],
  };

  const personData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.founder,
    jobTitle: siteConfig.founderRole,
    url: pageUrl,
    image: `${siteConfig.url}/images/nildei-almeida.jpg`,
    sameAs: [siteConfig.instagram, siteConfig.linkedin],
    worksFor: {
      "@type": "Organization",
      name: siteConfig.fullName,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personData) }} />

      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid-overlay absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute left-1/2 top-0 -z-10 h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-blue-600/25 blur-[140px]" />

        <Container className="relative max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/40">
            <Link href="/" className="hover:text-white/70">
              Início
            </Link>
            <span>/</span>
            <span className="text-white/60">Sobre</span>
          </nav>

          <Reveal>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
              Quem está por trás da Analisarty
            </h1>
          </Reveal>

          <Reveal delay={0.08} className="mt-10 flex flex-col items-start gap-5 sm:flex-row">
            <Image
              src="/images/nildei-almeida.jpg"
              alt={`${siteConfig.founder}, ${siteConfig.founderRole} da Analisarty`}
              width={120}
              height={120}
              className="size-28 shrink-0 rounded-2xl object-cover"
            />
            <div>
              <p className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                {siteConfig.founder}
              </p>
              <p className="text-sm text-blue-300">{siteConfig.founderRole}</p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 text-base leading-relaxed text-white/65 sm:text-lg">
              À frente da Analisarty, {siteConfig.founder} trabalha com soluções digitais voltadas
              ao desenvolvimento de micro e pequenas empresas. A proposta é unir estratégia,
              marketing e tecnologia para ajudar empreendedores a fortalecer sua presença no
              mercado, conquistar oportunidades e melhorar a organização de seus negócios.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <blockquote className="mt-7 border-l-2 border-blue-400 pl-5 text-base italic text-white/75">
              &ldquo;Antes de propor qualquer solução, eu quero entender o seu negócio. É assim
              que a presença digital deixa de ser vitrine e vira oportunidade.&rdquo;
            </blockquote>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {pillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={0.1 * index + 0.3}>
                <div>
                  <pillar.icon className="size-5 text-blue-400" />
                  <p className="mt-3 font-[family-name:var(--font-display)] text-sm font-bold text-white">
                    {pillar.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/50">{pillar.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4} className="mt-12 rounded-3xl border border-white/10 bg-white/[0.02] p-7">
            <p className="text-sm font-semibold text-white/50">Onde encontrar {siteConfig.founder}:</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm text-white/70 transition-colors hover:border-blue-400/30 hover:text-white"
              >
                Instagram
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm text-white/70 transition-colors hover:border-blue-400/30 hover:text-white"
              >
                LinkedIn
              </a>
              <Link
                href="/blog"
                className="rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm text-white/70 transition-colors hover:border-blue-400/30 hover:text-white"
              >
                Artigos no blog
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
