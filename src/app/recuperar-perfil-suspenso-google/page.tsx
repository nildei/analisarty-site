import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { services, siteConfig, buildWhatsAppLink } from "@/lib/site-config";
import { blogPosts } from "@/lib/blog-posts";

const service = services.find((item) => item.id === "google-perfil")!;
const relatedPost = blogPosts.find((post) => post.slug === "perfil-empresa-google-suspenso-formulario-recurso");
const pageUrl = `${siteConfig.url}/recuperar-perfil-suspenso-google`;

export const metadata: Metadata = {
  title: "Recuperação de Perfil Suspenso no Google",
  description:
    "Seu Perfil da Empresa no Google foi suspenso ou desativado? Entenda as causas mais comuns e como a Analisarty ajuda na reativação.",
  alternates: { canonical: "/recuperar-perfil-suspenso-google" },
  openGraph: {
    title: "Recuperação de Perfil Suspenso no Google",
    description:
      "Entenda as causas mais comuns de suspensão do Perfil da Empresa no Google e como reativar.",
    url: pageUrl,
  },
};

const causes = [
  {
    title: "Informações que não seguem as diretrizes do Google",
    text: "Nome da empresa com palavras-chave extras, categoria genérica ou incorreta, ou endereço que não corresponde a um local elegível para o tipo de negócio.",
  },
  {
    title: "Perfis duplicados",
    text: "Mais de um perfil para o mesmo endereço ou negócio, criado em momentos diferentes ou por pessoas diferentes da equipe.",
  },
  {
    title: "Mudanças recentes que disparam uma nova revisão",
    text: "Trocar nome, categoria principal ou endereço pode levar o Google a reavaliar o perfil do zero, inclusive suspendendo temporariamente até confirmar as novas informações.",
  },
  {
    title: "Denúncias de concorrentes ou da comunidade",
    text: "Qualquer pessoa pode sugerir uma edição ou reportar um perfil; se vários sinais parecidos chegam ao mesmo tempo, o Google pode suspender de forma preventiva até revisar.",
  },
];

const faqItemsLocal = [
  {
    question: "Como sei que meu Perfil da Empresa foi suspenso?",
    answer:
      "O perfil some das buscas e do Google Maps, ou aparece um aviso dentro do próprio painel do Perfil da Empresa informando a suspensão e, em alguns casos, o motivo.",
  },
  {
    question: "Dá para recuperar um perfil suspenso?",
    answer:
      "Na maioria dos casos sim, desde que as informações sejam corrigidas e o pedido de reativação (reinstatement) seja enviado corretamente pelo painel do Google. O prazo de resposta varia e não é garantido pelo Google.",
  },
  {
    question: "Quanto tempo leva para reativar o perfil?",
    answer:
      "Não existe prazo fixo: pode levar de poucos dias a algumas semanas, dependendo do motivo da suspensão e do volume de pedidos que o Google está processando.",
  },
  {
    question: "Preciso criar um perfil novo ou dá para reativar o mesmo?",
    answer:
      "O caminho recomendado é sempre tentar reativar o perfil existente primeiro. Criar um perfil novo para o mesmo endereço pode gerar duplicidade e atrapalhar ainda mais a recuperação.",
  },
  {
    question: "A Analisarty garante a reativação do perfil?",
    answer:
      "Não prometemos reativação garantida, porque a decisão final é sempre do Google. Fazemos o diagnóstico, corrigimos o que está em desacordo com as diretrizes e conduzimos o pedido de reativação da forma mais correta possível.",
  },
];

const breadcrumbData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
    { "@type": "ListItem", position: 2, name: "Serviços", item: `${siteConfig.url}/servicos` },
    { "@type": "ListItem", position: 3, name: "Recuperação de Perfil Suspenso no Google", item: pageUrl },
  ],
};

const serviceData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Recuperação de Perfil Suspenso no Google",
  description:
    "Diagnóstico e correção de perfis suspensos no Perfil da Empresa no Google, com envio do pedido de reativação.",
  url: pageUrl,
  areaServed: { "@type": "Country", name: "BR" },
  provider: {
    "@type": "ProfessionalService",
    name: siteConfig.fullName,
    url: siteConfig.url,
  },
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItemsLocal.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function Page() {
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
            <span className="text-white/60">Perfil suspenso</span>
          </nav>

          <Reveal>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-300">
              <AlertTriangle className="size-3.5" />
              Perfil suspenso ou desativado
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
              Recuperação de Perfil Suspenso no Google
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-4 text-sm font-medium text-blue-300">{siteConfig.differentiator}</p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 text-lg leading-relaxed text-white/65">
              Quando o Perfil da Empresa no Google some do Maps e das buscas, a empresa perde visibilidade
              de um dia para o outro. Entenda por que isso acontece e como conduzimos o pedido de
              reativação.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button
                href={buildWhatsAppLink(
                  "Olá! Meu Perfil da Empresa no Google foi suspenso e preciso de ajuda para recuperar.",
                )}
                size="lg"
                showArrow
              >
                Quero recuperar meu perfil
              </Button>
              <Button href="/servicos/google-perfil" variant="secondary" size="lg">
                Ver serviço completo
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="max-w-3xl">
          <SectionHeading
            eyebrow="Diagnóstico"
            title="Por que um Perfil da Empresa é suspenso"
            description="Os motivos mais comuns, segundo as próprias diretrizes do Google para representação de negócios."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {causes.map((cause, index) => (
              <Reveal key={cause.title} delay={index * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                    {cause.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/60">{cause.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Como ajudamos" title="O processo de recuperação" />
          <Reveal className="mt-10">
            <ul className="space-y-3">
              {[
                "Diagnóstico completo do perfil e comparação com as diretrizes atuais do Google",
                "Correção de nome, categoria, endereço e demais informações em desacordo",
                "Remoção de perfis duplicados, quando for o caso",
                "Envio do pedido de reativação (reinstatement) pelo canal correto do Google",
                "Acompanhamento até a resposta do Google, com ajustes adicionais se solicitado",
              ].map((step) => (
                <li key={step} className="flex items-start gap-3 text-sm text-white/70 sm:text-base">
                  <Check className="mt-0.5 size-5 shrink-0 text-blue-400" />
                  {step}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Dúvidas" title="Perguntas sobre perfis suspensos" />
          <Reveal delay={0.1} className="mt-10">
            <Accordion items={faqItemsLocal} />
          </Reveal>
        </Container>
      </section>

      {relatedPost && (
        <section className="py-16 lg:py-20">
          <Container className="max-w-3xl">
            <SectionHeading eyebrow="Para saber mais" title="Artigo relacionado" />
            <Reveal className="mt-8">
              <Link
                href={`/blog/${relatedPost.slug}`}
                className="hover-glow flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-blue-400/30"
              >
                <span className="text-sm font-medium text-white/80">{relatedPost.title}</span>
              </Link>
            </Reveal>
          </Container>
        </section>
      )}

      <section className="py-16 lg:py-24">
        <Container>
          <SectionHeading eyebrow="Serviço completo" title="Perfil da Empresa no Google" />
          <Reveal className="mt-8">
            <Link
              href="/servicos/google-perfil"
              className="hover-glow flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-blue-400/30"
            >
              <span>
                <span className="block font-[family-name:var(--font-display)] text-base font-bold text-white">
                  {service.title}
                </span>
                <span className="mt-1 block text-sm text-white/60">{service.description}</span>
              </span>
            </Link>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
