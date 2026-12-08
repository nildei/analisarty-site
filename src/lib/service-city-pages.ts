import type { ServiceId } from "@/lib/site-config";

export interface ServiceCityPage {
  slug: string;
  serviceId: ServiceId;
  citySlug: string;
  /** Bespoke sentence tying this specific service to this specific city's real character (never generic). */
  connector: string;
}

export const serviceCityPages: ServiceCityPage[] = [
  {
    slug: "google-meu-negocio-em-contagem",
    serviceId: "google-perfil",
    citySlug: "contagem",
    connector:
      "Em Contagem, o maior polo industrial de Minas Gerais, o comércio e os serviços que atendem fornecedores e trabalhadores das fábricas competem por clientes que já pesquisam no Google antes de fechar negócio, e é o Perfil da Empresa bem estruturado que decide quem aparece primeiro.",
  },
  {
    slug: "seo-local-em-contagem",
    serviceId: "seo-local",
    citySlug: "contagem",
    connector:
      "Com dezenas de empresas disputando as mesmas buscas regionais ao redor dos distritos industriais de Contagem, SEO Local é o que garante que sua empresa apareça para quem pesquisa por um serviço perto do trabalho ou de casa, sem depender só de anúncios.",
  },
  {
    slug: "trafego-pago-em-contagem",
    serviceId: "trafego-pago",
    citySlug: "contagem",
    connector:
      "Para o comércio e os prestadores de serviço que atendem o maior polo industrial de Minas Gerais, uma campanha bem segmentada em Contagem coloca sua empresa na frente de quem já está pronto para comprar, no momento certo.",
  },
  {
    slug: "criacao-de-sites-em-contagem",
    serviceId: "sites",
    citySlug: "contagem",
    connector:
      "Empresas de Contagem que vendem para o público industrial e para o comércio local precisam de um site que transmita confiança rápido: profissional, rápido de carregar e preparado para aparecer nas buscas da região.",
  },
  {
    slug: "landing-page-em-contagem",
    serviceId: "landing-pages",
    citySlug: "contagem",
    connector:
      "Para campanhas voltadas ao público de Contagem, seja o comércio industrial ou o consumidor final, uma landing page focada em conversão aproveita melhor cada clique pago.",
  },
  {
    slug: "automacao-whatsapp-em-contagem",
    serviceId: "automacao",
    citySlug: "contagem",
    connector:
      "Com o volume de contatos que o comércio de Contagem recebe pelo WhatsApp ao redor dos distritos industriais, a automação organiza e qualifica cada conversa antes que a oportunidade se perca.",
  },
  {
    slug: "google-meu-negocio-em-belo-horizonte",
    serviceId: "google-perfil",
    citySlug: "belo-horizonte",
    connector:
      "Na capital, onde a concorrência pelas buscas é a maior da região metropolitana, um Perfil da Empresa no Google com categoria certa, descrição clara e avaliações respondidas é o que separa quem aparece nas primeiras posições de quem fica invisível.",
  },
  {
    slug: "seo-local-em-belo-horizonte",
    serviceId: "seo-local",
    citySlug: "belo-horizonte",
    connector:
      "Em Belo Horizonte, a cidade com a maior economia do estado, SEO Local é o que ajuda uma empresa a se diferenciar em meio à concorrência da capital, em vez de competir apenas por quem paga mais em anúncios.",
  },
  {
    slug: "automacao-whatsapp-em-belo-horizonte",
    serviceId: "automacao",
    citySlug: "belo-horizonte",
    connector:
      "No maior mercado da região metropolitana, empresas de Belo Horizonte recebem um volume alto de contatos pelo WhatsApp todos os dias, e a automação organiza esse fluxo sem perder o toque humano na negociação.",
  },
  {
    slug: "google-meu-negocio-em-betim",
    serviceId: "google-perfil",
    citySlug: "betim",
    connector:
      "Betim foi reconhecida no Prêmio Sebrae Prefeitura Empreendedora como um dos três municípios de Minas Gerais que mais simplificam o ambiente de negócios, o que também significa mais concorrência entre pequenas empresas por visibilidade no Google, tornando o Perfil da Empresa bem estruturado ainda mais decisivo.",
  },
];
