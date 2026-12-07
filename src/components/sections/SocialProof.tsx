import Image from "next/image";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PhotoMotion } from "@/components/graphics/PhotoMotion";

const beforeAfterCases = [
  {
    name: "Vidraçaria Vidro Show Vidros",
    segment: "Perfil da Empresa no Google",
    before: {
      image: "/images/case-vidracaria-antes.png",
      rating: "2,3",
      reviews: "6 avaliações",
    },
    after: {
      image: "/images/case-vidracaria-depois.png",
      rating: "4,3",
      reviews: "22 avaliações",
    },
    description:
      "Reestruturação do Perfil da Empresa no Google: nome e categoria corrigidos, novas fotos e gestão ativa de avaliações. Capturas reais do próprio Perfil da Empresa, antes e depois do trabalho.",
  },
];

const cases = [
  {
    name: "Basic Fit Academia",
    segment: "Academia e saúde",
    image: "/images/case-basicfit.jpg",
    imageAspect: "aspect-video",
    badge: "Site no ar",
    description:
      "Site institucional responsivo para apresentar modalidades, planos e estrutura da academia, com navegação rápida e integração direta com WhatsApp.",
  },
  {
    name: "CM Multimarcas",
    segment: "Revenda de veículos",
    image: "/images/case-cmmultimarcas.jpg",
    imageAspect: "aspect-video",
    badge: "Site no ar",
    description:
      "Site para revenda de veículos com estoque em destaque, simulação de financiamento e avaliação de usados, pensado para gerar contato qualificado.",
  },
  {
    name: "Evolux",
    segment: "Produtividade e metas",
    image: "/images/case-evolux.png",
    imageAspect: "aspect-square",
    badge: "App no ar",
    description:
      "Aplicativo desenvolvido para a Evolux acompanhar tarefas e metas diretamente pelo celular, com login próprio e identidade visual exclusiva da marca.",
  },
];

export function SocialProof() {
  return (
    <section id="resultados" className="relative py-24 lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="Resultados"
          align="center"
          title="Projetos que já colocamos no ar."
          description="Alguns sites desenvolvidos pela Analisarty para clientes reais. À medida que novos projetos e depoimentos forem autorizados, esta seção continua crescendo."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.1}>
              <article className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-3">
                <div className="relative">
                  <PhotoMotion
                    src={item.image}
                    alt={`${item.badge === "App no ar" ? "Aplicativo" : "Site"} desenvolvido pela Analisarty para ${item.name}`}
                    className={`${item.imageAspect} border-0`}
                  />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-300 backdrop-blur-sm">
                    {item.badge}
                  </span>
                </div>
                <div className="px-3 pb-3 pt-5">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-blue-300/80">
                    {item.segment}
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-bold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/55">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {beforeAfterCases.length > 0 && (
          <div className="mt-10">
            {beforeAfterCases.map((item) => (
              <Reveal key={item.name}>
                <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-blue-300/80">
                    {item.segment}
                  </span>
                  <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/55">{item.description}</p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white/60">
                        Antes
                      </span>
                      <div className="overflow-hidden rounded-2xl border border-white/10">
                        <Image
                          src={item.before.image}
                          alt={`Perfil da Empresa no Google de ${item.name} antes da otimização: nota ${item.before.rating}, ${item.before.reviews}`}
                          width={700}
                          height={774}
                          className="w-full"
                        />
                      </div>
                      <p className="mt-2 text-sm text-white/50">
                        {item.before.rating} ★ · {item.before.reviews}
                      </p>
                    </div>
                    <div>
                      <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-300">
                        Depois
                      </span>
                      <div className="overflow-hidden rounded-2xl border border-white/10">
                        <Image
                          src={item.after.image}
                          alt={`Perfil da Empresa no Google de ${item.name} depois da otimização: nota ${item.after.rating}, ${item.after.reviews}`}
                          width={954}
                          height={872}
                          className="w-full"
                        />
                      </div>
                      <p className="mt-2 text-sm text-emerald-300/80">
                        {item.after.rating} ★ · {item.after.reviews}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={0.25}>
          <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-8 py-8 text-center">
            <Quote className="size-6 text-blue-400" />
            <p className="max-w-xl text-sm text-white/50">
              Mais projetos e depoimentos reais de clientes serão publicados aqui conforme
              documentados e autorizados, sem textos fictícios ou números inventados.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
