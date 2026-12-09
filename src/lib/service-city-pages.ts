import type { ServiceId } from "@/lib/site-config";

export interface ServiceCityPage {
  slug: string;
  serviceId: ServiceId;
  citySlug: string;
  /** Bespoke sentence tying this specific service to this specific city's real character (never generic). */
  connector: string;
  /** Extra Q&A pairs specific to this page, merged after the shared service/city FAQ. */
  extraFaq?: { question: string; answer: string }[];
}

export const serviceCityPages: ServiceCityPage[] = [
  {
    slug: "google-meu-negocio-em-contagem",
    serviceId: "google-perfil",
    citySlug: "contagem",
    connector:
      "Em Contagem, o maior polo industrial de Minas Gerais, o comércio e os serviços que atendem fornecedores e trabalhadores das fábricas competem por clientes que já pesquisam no Google antes de fechar negócio, e é o Perfil da Empresa bem estruturado que decide quem aparece primeiro.",
    extraFaq: [
      {
        question: "Como fazer minha empresa aparecer no mapa do Google em Contagem?",
        answer:
          "É o Perfil da Empresa no Google (antigo Google Meu Negócio) que faz sua empresa aparecer no mapa e nos resultados locais quando alguém pesquisa um serviço em Contagem. Isso depende de categoria certa, endereço e horário preenchidos corretamente, fotos reais do local e avaliações respondidas, não de pagar por anúncio.",
      },
      {
        question: "Minha empresa em Contagem não aparece nas buscas do Google, o que pode ter acontecido?",
        answer:
          "Os motivos mais comuns são categoria errada no perfil, informações incompletas, falta de atividade recente (fotos, posts, respostas a avaliações) ou suspensão por violação das diretrizes do Google. Fazemos um diagnóstico gratuito para identificar exatamente qual é o caso da sua empresa.",
      },
      {
        question: "A Analisarty recupera perfil suspenso no Google para empresas de Contagem?",
        answer:
          "Sim. Ajudamos a reunir a documentação exigida pelo Google e a preencher o formulário de recurso para reativar o perfil. Veja o passo a passo completo na página sobre recuperação de perfil suspenso.",
      },
    ],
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
    extraFaq: [
      {
        question: "Quanto tempo leva para ficar pronto um site para empresa em Contagem?",
        answer:
          "O prazo varia conforme a complexidade do site e a quantidade de conteúdo (textos, fotos, informações da empresa) que já está pronta antes de começar o projeto. Definimos um prazo específico já no diagnóstico gratuito, antes de fechar o serviço.",
      },
      {
        question: "Já tenho Perfil da Empresa no Google e Instagram, ainda preciso de um site?",
        answer:
          "O Perfil da Empresa no Google e as redes sociais ajudam a aparecer em buscas locais e manter contato com clientes, mas não substituem um site: é nele que a empresa controla todo o conteúdo, detalha serviços, mostra portfólio e capta contato sem depender do algoritmo de terceiros.",
      },
      {
        question: "O site aparece nas buscas do Google para quem pesquisa em Contagem?",
        answer:
          "Todo site que desenvolvemos já sai com estrutura técnica de SEO, como título, meta descrição, URLs limpas e carregamento rápido, que é a base para aparecer bem nas buscas. O posicionamento ao longo do tempo também depende de SEO Local contínuo, que é um serviço complementar.",
      },
    ],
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
