import type { ServiceId } from "@/lib/site-config";

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogSource {
  name: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  publishedAt: string;
  /** Set only when the post is actually revised after publishing; otherwise it equals publishedAt. */
  updatedAt?: string;
  keywords: string[];
  relatedServiceIds: ServiceId[];
  sections: BlogSection[];
  sources?: BlogSource[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "core-update-janeiro-2027-pre-anunciado-frescor-conteudo",
    title: "Google pré-anuncia core update de janeiro de 2027, com foco em atualização de conteúdo: o que revisar no seu site",
    metaDescription:
      "O Google pré-anunciou um core update para janeiro de 2027, sem data de início. Veja o que foi noticiado e como manter o conteúdo do site atualizado sem pressa.",
    excerpt:
      "Segundo a imprensa especializada, o Google avisou em 16 de dezembro que um novo core update virá em janeiro de 2027, com foco em frescor para buscas longas e complexas. Veja o que revisar.",
    publishedAt: "2026-12-25",
    keywords: ["core update janeiro 2027", "atualização do google", "conteúdo atualizado", "seo para pequenas empresas", "search console"],
    relatedServiceIds: ["seo-local", "sites"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com o Search Engine Roundtable e o PPC Land, o Google pré-anunciou em 16 de dezembro de 2026, na Search Status Dashboard, um core update para janeiro de 2027. O título da reportagem do Search Engine Roundtable resume o foco: frescor e consultas mais longas e complexas.",
          "Segundo os resumos que consultamos, a atualização vale para todos os locais e idiomas em que a busca do Google está disponível, e o Google não informou data de início nem duração. O PPC Land a descreve como o terceiro core update em três meses. Não conseguimos abrir as páginas originais a partir do nosso ambiente, então este texto se baseia nesses resumos. Confira os detalhes nas fontes ao final.",
        ],
      },
      {
        heading: "O que isso significa e o que não significa",
        paragraphs: [
          "Um pré-anúncio não é o início do lançamento. Até a data em que escrevemos, não há confirmação de que a atualização começou, e o Google costuma comunicar o início no dia em que ele acontece.",
          "Também não há, até onde conseguimos verificar, uma lista do que será considerado desatualizado ou quais sites serão afetados. Por isso, evite interpretar o foco em frescor como uma regra para trocar datas ou reescrever páginas sem necessidade.",
        ],
      },
      {
        heading: "Frescor não é o mesmo que mudar a data da página",
        paragraphs: [
          "Para um negócio local, conteúdo atualizado significa que as informações refletem a realidade de hoje: serviços oferecidos, preços ou faixas de preço, horários, endereço, telefone e formas de contato. Uma página com informação antiga pode orientar mal o cliente, independentemente de qualquer atualização do Google.",
          "Alterar a data de publicação sem mudar o conteúdo não melhora a página para quem lê, e não temos indicação de que ajude na busca.",
        ],
      },
      {
        heading: "Um roteiro simples para revisar o site",
        paragraphs: [
          "Liste as páginas principais, como página inicial, serviços e contato, e confira se cada informação está correta. Remova ou corrija promoções vencidas, serviços que a empresa não oferece mais e links quebrados.",
          "Se algum tema que os clientes perguntam com frequência não está respondido no site, considere acrescentar uma explicação clara, escrita em linguagem simples. Consultas mais longas costumam ser perguntas completas, e páginas que respondem de forma direta tendem a ser mais úteis a quem pesquisa.",
        ],
      },
      {
        heading: "Como se organizar antes do lançamento",
        paragraphs: [
          "Registre no Search Console as principais métricas atuais, como cliques, impressões e páginas mais acessadas, para ter uma base de comparação. Com o recesso de fim de ano e a sazonalidade de janeiro, compare também com o mesmo período do ano anterior.",
          "Quando o rollout começar, evite mudanças drásticas durante o lançamento. A orientação do Google para core updates anteriores é esperar o fim e pelo menos uma semana depois antes de comparar o desempenho, e não há prazo garantido para recuperação em caso de queda. Se quiser apoio para revisar o site e a presença local, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google January 2027 Core Update Preannounced - Freshness, Longer Complex Queries",
        url: "https://www.seroundtable.com/google-preannounces-january-2027-core-update-42786.html",
      },
      {
        name: "PPC Land: Google schedules a third core update in three months, this time on freshness",
        url: "https://ppc.land/google-schedules-a-third-core-update-in-three-months-this-time-on-freshness/",
      },
    ],
  },
  {
    slug: "perfil-empresa-novo-google-ate-30-dias-aparecer-busca",
    title: "Perfil da Empresa novo no Google pode levar até 30 dias para aparecer de forma consistente",
    metaDescription:
      "Segundo o Search Engine Roundtable, o Google informa que perfis novos ou recém-verificados podem levar até 30 dias para aparecer de forma consistente. Veja o que fazer.",
    excerpt:
      "A documentação do Perfil da Empresa foi atualizada com um prazo de até 30 dias para perfis novos aparecerem de forma consistente na busca. Veja o que foi noticiado e como esperar com método.",
    publishedAt: "2026-12-22",
    keywords: ["perfil da empresa novo", "perfil verificado não aparece no google", "google business profile", "seo local", "busca local"],
    relatedServiceIds: ["google-perfil", "seo-local"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com o Search Engine Roundtable, o Google atualizou a documentação do Perfil da Empresa para informar que um perfil novo, ou recém-verificado, pode levar até 30 dias para aparecer de forma consistente nos resultados de busca do Google. A reportagem foi publicada em dezembro de 2026.",
          "Segundo os resumos que consultamos, a mesma atualização lembra que as equipes de suporte do Google não conseguem alterar manualmente a posição de um perfil. Não conseguimos abrir a página original a partir do nosso ambiente, então este texto se baseia nesses resumos. Confira o texto completo na fonte ao final.",
        ],
      },
      {
        heading: "O que esse prazo significa",
        paragraphs: [
          "O prazo é uma referência de até 30 dias, não uma garantia de que o perfil vai aparecer em uma data certa nem em determinada posição. Verificar o perfil também não garante, por si só, que a empresa apareça em todas as buscas.",
          "Na prática, isso ajuda a evitar uma reação comum: achar que algo deu errado poucos dias depois de verificar o perfil e começar a mudar nome, categoria ou endereço em busca de uma solução.",
        ],
      },
      {
        heading: "Como o Google decide a posição",
        paragraphs: [
          "A página de ajuda do Google sobre como melhorar o posicionamento local explica que a ordem dos resultados depende principalmente de relevância, distância e destaque. Não existe forma de pagar ao Google para melhorar a posição na busca local orgânica.",
          "Por isso, enquanto o prazo corre, o que está ao alcance da empresa é manter as informações completas e corretas: categoria principal, descrição dos serviços, horário, telefone, endereço, fotos reais e site.",
        ],
      },
      {
        heading: "O que fazer durante esse período",
        paragraphs: [
          "Anote a data de verificação e teste a busca de tempos em tempos, de preferência no celular e com o nome da empresa, e depois com uma busca por serviço e bairro. Registre o que aparece em cada teste, já que a exibição pode variar.",
          "Evite mudanças frequentes e sem necessidade em nome, categoria e endereço, e não use informações que não correspondam à realidade da empresa. Mantenha o mesmo nome, endereço e telefone no site e nas redes sociais.",
        ],
      },
      {
        heading: "E se passar de 30 dias",
        paragraphs: [
          "Se o perfil continuar sem aparecer de forma consistente depois do prazo, revise se há avisos no gerenciador, se a verificação foi concluída e se as informações cumprem as diretrizes do Google. Se necessário, use os canais oficiais de suporte do Perfil da Empresa.",
          "Se quiser apoio para configurar ou revisar o perfil da sua empresa, a Analisarty pode ajudar, sem promessa de posição nem de prazo.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: New Verified Listings May Take 30 Days To Show Consistently In Google Search",
        url: "https://www.seroundtable.com/google-maps-listings-30-days-42780.html",
      },
      {
        name: "Ajuda do Perfil da Empresa no Google: como melhorar seu posicionamento local",
        url: "https://support.google.com/business/answer/7091",
      },
    ],
  },
  {
    slug: "google-anuncios-ai-overviews-modo-ia-brasil",
    title: "Anúncios nas respostas de IA do Google chegam ao Brasil: o que revisar nas suas campanhas",
    metaDescription:
      "O Google passou a exibir anúncios em AI Overviews e no Modo IA no Brasil em 16 de dezembro de 2026. Veja o que foi noticiado e o que revisar nas campanhas.",
    excerpt:
      "Segundo a imprensa especializada, o Google começou a exibir anúncios nas respostas de IA da busca no Brasil. Veja o que foi noticiado e como revisar suas campanhas com calma.",
    publishedAt: "2026-12-21",
    keywords: ["anúncios modo ia google", "ai overviews anúncios brasil", "google ads", "tráfego pago", "anúncios pequenas empresas"],
    relatedServiceIds: ["trafego-pago", "landing-pages"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com o Search Engine Roundtable e o PPC Land, o Google começou a exibir anúncios dentro dos AI Overviews e do Modo IA para usuários do Brasil e do México em 16 de dezembro de 2026. Segundo as reportagens, o anúncio foi feito por Dan Taylor, vice-presidente de anúncios globais do Google, em uma publicação na rede X.",
          "As reportagens lembram que, em outubro, o Google havia dito que ampliaria o formato para novos mercados no quarto trimestre de 2026, entre eles Brasil, México e Reino Unido. O Olhar Digital também noticiou a chegada do formato ao Brasil. Não conseguimos abrir as páginas originais a partir do nosso ambiente, então este texto se baseia nos resumos disponíveis. Confira os detalhes nas fontes ao final.",
        ],
      },
      {
        heading: "O que muda para quem já anuncia",
        paragraphs: [
          "Segundo a página de ajuda do Google sobre anúncios em experiências com IA na busca, campanhas de Pesquisa, Shopping e Performance Max já existentes podem ser elegíveis a aparecer nesses espaços automaticamente, sem uma configuração nova. A mesma página indica que recursos de segmentação com IA, como o AI Max para campanhas de Pesquisa e a correspondência ampla, também entram nessa elegibilidade.",
          "O PPC Land relata ainda que não é possível direcionar anúncios exclusivamente para os AI Overviews ou o Modo IA, nem desativar esse espaço separadamente da Pesquisa. Controles que já existem, como palavras-chave negativas e exclusões de marca, continuam valendo, segundo a reportagem.",
        ],
      },
      {
        heading: "O que ainda não está claro",
        paragraphs: [
          "O PPC Land observa que a documentação do Google não trazia regras específicas para Brasil e México e que não está claro se as mesmas exclusões de categorias sensíveis se aplicam aos dois países. Também há diferenças entre as reportagens sobre formatos e idiomas.",
          "Como a maior parte dos detalhes vem de veículos que repercutem a publicação de Taylor, e não de uma página oficial do Google específica para este lançamento, trate os detalhes como informação a confirmar na sua própria conta do Google Ads.",
        ],
      },
      {
        heading: "O que revisar nas suas campanhas",
        paragraphs: [
          "Veja nos relatórios se há mudança em impressões, cliques e custo por contato nas próximas semanas, comparando períodos equivalentes e levando em conta que dezembro costuma ter sazonalidade própria. Anote a data de 16 de dezembro para ter uma referência.",
          "Revise a lista de palavras-chave negativas, os textos dos anúncios e as exclusões de marca. Se usa correspondência ampla ou AI Max, confira os termos de pesquisa que estão gerando cliques e se eles têm relação real com o que a empresa oferece.",
        ],
      },
      {
        heading: "A página de destino continua sendo o ponto central",
        paragraphs: [
          "Independentemente de onde o anúncio apareça, quem clica precisa encontrar uma página clara, com a oferta descrita no anúncio e um canal de contato que funcione. Confirme preços, prazos e informações de contato e teste o fluxo no celular.",
          "Se quiser apoio para revisar campanhas e páginas de destino, a Analisarty pode ajudar a organizar o tráfego pago e as landing pages sem promessas de resultado.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google Brings Ads To AI Mode & AI Overviews In Brazil & Mexico",
        url: "https://seroundtable.com/google-ads-ai-mode-overviews-brazil-mexico-42781.html",
      },
      {
        name: "PPC Land: Google puts ads inside its AI search answers in Brazil and Mexico",
        url: "https://ppc.land/google-puts-ads-inside-its-ai-search-answers-in-brazil-and-mexico/",
      },
      {
        name: "Olhar Digital: Google levará anúncios para respostas de IA na Busca do Brasil",
        url: "https://olhardigital.com.br/2026/12/17/pro/google-levara-anuncios-para-respostas-de-ia-na-busca-do-brasil/",
      },
      {
        name: "Ajuda do Google Ads: sobre anúncios em experiências com IA na Pesquisa Google",
        url: "https://support.google.com/google-ads/answer/16297775",
      },
    ],
  },
  {
    slug: "core-update-dezembro-2026-concluido-quando-avaliar",
    title: "Core update de dezembro de 2026 foi concluído: quando e como avaliar o impacto no seu site",
    metaDescription:
      "Segundo a Search Status Dashboard, o core update de dezembro de 2026 terminou em 18 de dezembro. Veja quando comparar os dados e como evitar conclusões precipitadas.",
    excerpt:
      "O Google marcou o core update de dezembro de 2026 como concluído em 18 de dezembro. Veja o que foi noticiado e como avaliar o desempenho do site com calma.",
    publishedAt: "2026-12-20",
    keywords: ["core update dezembro 2026 concluído", "atualização do google", "search console", "queda de tráfego", "seo para pequenas empresas"],
    relatedServiceIds: ["seo-local", "sites"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com os resultados que consultamos, o Google atualizou o registro da Search Status Dashboard para informar que o core update de dezembro de 2026 foi concluído em 18 de dezembro, às 5h09 no horário da costa leste dos Estados Unidos. O Search Engine Roundtable e o Search Engine Journal publicaram reportagens sobre a conclusão.",
          "A cobertura indica que o lançamento durou cerca de 16 dias, contados a partir de 2 de dezembro, data que consta na dashboard, embora o Google só tenha registrado o início em 16 de dezembro. Não conseguimos abrir as páginas originais a partir do nosso ambiente, então este texto se baseia nos resumos disponíveis. Confira os detalhes nas fontes ao final.",
        ],
      },
      {
        heading: "O que isso muda em relação às estimativas anteriores",
        paragraphs: [
          "Quando a atualização foi anunciada, as estimativas de término divergiam: uma apontava até 23 de dezembro e outra permitia chegar a 30 de dezembro. Com a conclusão registrada em 18 de dezembro, essas previsões ficam superadas.",
          "Já tratamos aqui do início do rollout. Agora a dúvida deixa de ser quando termina e passa a ser quando faz sentido olhar os números.",
        ],
      },
      {
        heading: "Quando comparar o desempenho",
        paragraphs: [
          "A orientação do Google para core updates anteriores é esperar pelo menos uma semana após o fim do lançamento antes de comparar o desempenho. Seguindo essa lógica, uma análise mais segura seria feita depois de 25 de dezembro.",
          "Há ainda um cuidado: o spam update de 8 e 9 de dezembro e o próprio período de festas, que costuma alterar a demanda em muitos setores, também influenciam as curvas. Por isso, evite atribuir qualquer variação a uma única causa.",
        ],
      },
      {
        heading: "Como fazer a comparação no Search Console",
        paragraphs: [
          "Compare cliques e impressões de um período posterior ao fim do rollout com um período anterior de mesma duração e, se possível, também com o mesmo período do ano passado, para considerar a sazonalidade. Olhe as páginas e as buscas individualmente, e não só o total do site.",
          "Anote o que encontrar, com datas. Se a variação for pequena, é comum que não exija nenhuma ação.",
        ],
      },
      {
        heading: "Se houve queda relevante",
        paragraphs: [
          "Se, depois do período recomendado, houver queda relevante, compare as páginas afetadas com o que aparece nos primeiros resultados e melhore o conteúdo onde ele for menos claro, completo ou atualizado. Evite mudanças drásticas ou o uso de táticas de atalho. Não há prazo garantido para recuperação.",
          "Para negócios locais, confira também se o Perfil da Empresa no Google está atualizado e coerente com o site. Se quiser apoio para revisar o site e a presença local, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google December 2026 Core Update Done",
        url: "https://www.seroundtable.com/google-december-2026-core-update-done-42784.html",
      },
      {
        name: "Search Engine Journal: Google December 2026 Core Update Complete",
        url: "https://searchenginejournal.com/google-december-2026-core-update-complete/602140",
      },
      {
        name: "Google Search Status Dashboard: December 2026 core update",
        url: "https://status.search.google.com/incidents/DsirqJ1gpPRgVQeccPRv?app=wp",
      },
    ],
  },
  {
    slug: "core-update-dezembro-2026-em-andamento-o-que-acompanhar",
    title: "Core update de dezembro de 2026 está em andamento: o que acompanhar no seu site",
    metaDescription:
      "O Google confirmou em 16 de dezembro o core update de dezembro de 2026, que consta como iniciado em 2 de dezembro. Veja o que foi noticiado e como acompanhar.",
    excerpt:
      "Segundo a imprensa especializada, o core update de dezembro de 2026 começou em 2 de dezembro e só foi anunciado em 16 de dezembro. Veja como acompanhar sem decisões precipitadas.",
    publishedAt: "2026-12-18",
    keywords: ["core update dezembro 2026", "atualização do google", "seo para pequenas empresas", "search console", "queda de tráfego"],
    relatedServiceIds: ["seo-local", "sites"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com os resultados que consultamos, a Search Status Dashboard do Google lista o core update de dezembro de 2026 com início em 2 de dezembro, e o Google comunicou o lançamento oficialmente apenas em 16 de dezembro. O PPC Land destacou essa diferença no título de uma reportagem, ao dizer que o Google começou a atualização 14 dias antes de avisar.",
          "Os mesmos resumos indicam que a atualização vale para todos os locais e idiomas em que a busca do Google está disponível. Não conseguimos abrir as páginas originais a partir do nosso ambiente, então este texto se baseia nos resumos disponíveis. Confira os detalhes nas fontes ao final.",
        ],
      },
      {
        heading: "Quanto tempo deve durar",
        paragraphs: [
          "Segundo os resumos, o Google estimou que o lançamento pode levar até três semanas. Há leituras diferentes sobre o fim: a dashboard sugere conclusão por volta de 23 de dezembro, enquanto o PPC Land observa que a redação do aviso permitiria um prazo maior, até o fim do mês.",
          "Como as estimativas divergem, a data de conclusão só estará clara quando o Google marcar o rollout como encerrado na dashboard.",
        ],
      },
      {
        heading: "Esta atualização se soma a outras mudanças recentes",
        paragraphs: [
          "Já tratamos aqui do pré-anúncio feito em 24 de novembro e do spam update de 8 e 9 de dezembro. Ou seja, o período tem mais de uma mudança acontecendo ao mesmo tempo, o que torna difícil atribuir uma oscilação de tráfego a uma causa única.",
          "A imprensa especializada também relata conversa e volatilidade nas ferramentas de monitoramento após 11 de dezembro. Variações em ferramentas de terceiros não indicam, por si só, o que aconteceu com o seu site.",
        ],
      },
      {
        heading: "O que fazer enquanto o rollout acontece",
        paragraphs: [
          "Evite reformular o site ou trocar a estratégia agora. Os números ainda estão em movimento, e qualquer conclusão tirada nesta fase pode estar errada.",
          "Anote no Search Console, com data, as principais métricas: cliques, impressões e páginas mais acessadas. Registre também quando o Google marcou o fim do lançamento, para comparar períodos equivalentes depois.",
        ],
      },
      {
        heading: "Depois do fim do lançamento",
        paragraphs: [
          "A orientação do Google para core updates anteriores é esperar pelo menos uma semana após a conclusão antes de comparar o desempenho. Se houver queda relevante, compare as páginas afetadas com o que aparece nos primeiros resultados e melhore o conteúdo onde ele for menos claro ou completo. Não há prazo garantido para recuperação.",
          "Para negócios locais, confira também se o Perfil da Empresa no Google está atualizado e coerente com o site. Se quiser apoio para revisar o site e a presença local, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google December 2026 Core Update",
        url: "https://www.seroundtable.com/google-december-2026-core-update-42666.html",
      },
      {
        name: "Search Engine Journal: Google December 2026 Core Update Rollout",
        url: "https://www.searchenginejournal.com/google-december-2026-core-update-rollout/601825/",
      },
      {
        name: "PPC Land: Google started its December core update 14 days before saying so",
        url: "https://ppc.land/google-started-its-december-core-update-14-days-before-saying-so/",
      },
    ],
  },
  {
    slug: "facebook-messenger-opcao-chat-perfil-empresa-google",
    title: "Facebook Messenger como opção de chat no Perfil da Empresa: o que conferir antes de ativar",
    metaDescription:
      "Segundo a imprensa especializada, o Perfil da Empresa no Google passou a aceitar o Messenger como canal de chat. Veja o que foi noticiado e o que revisar.",
    excerpt:
      "O Search Engine Roundtable noticiou que o Perfil da Empresa agora aceita o Facebook Messenger como opção de chat. Veja o que foi relatado e como decidir quais canais manter.",
    publishedAt: "2026-12-17",
    keywords: ["messenger perfil da empresa", "chat google business profile", "perfil da empresa no google", "atendimento por mensagem", "seo local"],
    relatedServiceIds: ["google-perfil", "automacao"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com o Search Engine Roundtable, o Perfil da Empresa no Google passou a permitir que a empresa adicione o Facebook Messenger à ficha, junto das opções de chat que já existiam, como WhatsApp e mensagem de texto. A matéria foi publicada em meados de novembro de 2026.",
          "Segundo resumos da edição de dezembro do Small Business Bulletin, boletim do próprio Google, a configuração é feita na aba de contato do perfil. Os mesmos resumos indicam que as opções de chat estão sendo liberadas em algumas regiões e podem variar de perfil para perfil.",
          "Não conseguimos abrir as páginas originais a partir do nosso ambiente, então este texto se baseia nos resumos disponíveis. Não confirmamos se a opção já aparece para empresas no Brasil. Confira no seu próprio painel.",
        ],
      },
      {
        heading: "O que isso muda na prática",
        paragraphs: [
          "Para o cliente, o botão de mensagem na ficha passa a poder levar a mais de um aplicativo. Para a empresa, isso significa mais um canal de entrada de conversas, que precisa de alguém acompanhando.",
          "Já tratamos aqui do botão de mensagem no Google Maps. O ponto em comum é o mesmo: abrir um canal só faz sentido se houver resposta dentro de um prazo razoável.",
        ],
      },
      {
        heading: "Um detalhe apontado na cobertura",
        paragraphs: [
          "Uma análise citada nos resultados que consultamos afirma que, se a empresa cadastrar WhatsApp e mensagem de texto ao mesmo tempo, o cliente veria apenas a opção de texto. Não conseguimos verificar isso na página de ajuda do Google, então trate como informação a confirmar.",
          "Por isso, depois de cadastrar um canal, teste a ficha no celular como se fosse um cliente e veja qual botão realmente aparece e para onde ele leva.",
        ],
      },
      {
        heading: "Como decidir quais canais manter",
        paragraphs: [
          "Pense em onde a sua equipe já responde hoje. Se o atendimento acontece principalmente no WhatsApp, talvez não valha a pena abrir o Messenger apenas porque a opção existe. Se a página da empresa no Facebook já recebe muitas mensagens, incluir o canal pode fazer sentido.",
          "Evite manter canais que ninguém monitora. Um contato sem resposta passa uma impressão pior do que a ausência do canal.",
        ],
      },
      {
        heading: "Checklist antes de ativar",
        paragraphs: [
          "Defina quem responde e em quais horários, e informe esse horário também na mensagem de saudação ou de ausência do aplicativo escolhido. Confira se telefone, horário de funcionamento e endereço do perfil estão corretos e iguais aos do site.",
          "Teste o fluxo completo uma vez e repita depois de alguns dias, já que a disponibilidade pode mudar. Se quiser apoio para organizar o Perfil da Empresa e o atendimento por mensagem, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google Business Profiles Now Lets You Add Facebook Messenger Number",
        url: "https://seroundtable.com/google-business-profiles-facebook-messenger-42549.html",
      },
      {
        name: "Search Engine Roundtable: Google Expands Business Messaging To Google Maps On iOS & Android",
        url: "https://seroundtable.com/google-maps-messaging-android-ios-42472.html",
      },
    ],
  },
  {
    slug: "horarios-especiais-perfil-empresa-google-fim-de-ano",
    title: "Horários especiais no Perfil da Empresa: como evitar horário errado no fim de ano",
    metaDescription:
      "O Google estaria permitindo descrever horários em texto no Perfil da Empresa. Veja o que foi noticiado e como revisar horários especiais antes dos feriados.",
    excerpt:
      "Segundo a cobertura da imprensa, o Perfil da Empresa pode gerar horários a partir de uma descrição em texto. Veja o que foi noticiado e o que conferir antes dos feriados.",
    publishedAt: "2026-12-14",
    keywords: ["horário especial google", "perfil da empresa no google", "horário de feriado", "google business profile", "seo local"],
    relatedServiceIds: ["google-perfil", "seo-local"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com resumos publicados na imprensa especializada sobre o boletim de fim de ano do Google para pequenos negócios, ao atualizar os horários especiais (ou cadastrar o horário de funcionamento pela primeira vez), o Perfil da Empresa permite descrever os horários em texto e gerar a grade automaticamente.",
          "O Search Engine Roundtable já havia relatado um teste parecido, com a mensagem \"Set your hours automatically\", que pedia para descrever o horário de funcionamento e dizia que o Google extrairia os dados. Não conseguimos abrir as páginas originais a partir do nosso ambiente, e não encontramos documentação oficial do Google descrevendo esse recurso, então a disponibilidade no Brasil não está confirmada. Confira no seu próprio painel.",
        ],
      },
      {
        heading: "O que a documentação do Google já diz sobre horários especiais",
        paragraphs: [
          "Segundo os resultados de busca para a página de ajuda do Google sobre horários especiais, cada conjunto de horário especial não pode passar de 24 horas, e, para que ele apareça no perfil, o horário normal precisa estar configurado como \"aberto com horário principal\".",
          "A mesma ajuda cobre o cadastro manual e outros métodos, como planilha e cópia entre unidades. Já a página de ajuda sobre o Gemini informa que ele pode alterar a grade semanal ou definir horários especiais para feriados e eventos.",
        ],
      },
      {
        heading: "Por que isso importa agora",
        paragraphs: [
          "Natal, Ano-Novo e as semanas ao redor costumam mudar o funcionamento de muitos negócios: fechamento antecipado, plantão, recesso ou dias sem atendimento. Quem pesquisa a empresa no Google e no Maps tende a confiar no horário exibido na ficha.",
          "Se o horário estiver errado, o cliente pode ir até um local fechado ou deixar de procurar a empresa por achar que ela não atende. Para negócios locais, isso é um problema simples de evitar.",
        ],
      },
      {
        heading: "Como revisar seus horários",
        paragraphs: [
          "Liste os dias de dezembro e do início de janeiro em que o funcionamento será diferente e cadastre cada um como horário especial, incluindo os dias fechados. Se usar a descrição em texto, escreva datas e horários de forma direta e confira a grade gerada antes de salvar, já que uma leitura automática pode errar.",
          "Depois, pesquise o nome da empresa no celular e confira se o aviso de horário diferente aparece nas datas certas. Mantenha também o site, o WhatsApp e as redes sociais com o mesmo horário.",
        ],
      },
      {
        heading: "Próximo passo",
        paragraphs: [
          "Faça a revisão uma vez agora e outra após os feriados, voltando ao horário normal quando o período acabar. Se quiser apoio para organizar o Perfil da Empresa e manter as informações consistentes nos canais de atendimento, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google Business Profiles Tests Set Your Hours Automatically",
        url: "https://www.seroundtable.com/google-business-profiles-set-your-hours-automatically-42151.html",
      },
      {
        name: "Ajuda do Perfil da Empresa no Google: como definir horários especiais",
        url: "https://support.google.com/business/answer/6303076",
      },
      {
        name: "Ajuda do Perfil da Empresa no Google: gerenciar o perfil com o app da Web do Gemini",
        url: "https://support.google.com/business/answer/17142585",
      },
    ],
  },
  {
    slug: "google-spam-update-dezembro-2026-pequenas-empresas",
    title: "Spam update do Google de dezembro de 2026 terminou em um dia: o que a sua empresa deve conferir",
    metaDescription:
      "O Google concluiu o spam update de dezembro de 2026 em cerca de 28 horas. Veja o que foi noticiado e como avaliar o seu site sem decisões precipitadas.",
    excerpt:
      "Segundo a imprensa especializada, o spam update de dezembro de 2026 foi liberado em 8 de dezembro e concluído em 9 de dezembro. Entenda o que isso significa para o seu site.",
    publishedAt: "2026-12-11",
    keywords: ["spam update google", "atualização do google dezembro 2026", "seo para pequenas empresas", "search console", "queda de tráfego"],
    relatedServiceIds: ["seo-local", "sites"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com o Search Engine Roundtable e o PPC Land, o Google iniciou o spam update de dezembro de 2026 em 8 de dezembro e o marcou como concluído em 9 de dezembro. Segundo o PPC Land, o registro na Search Status Dashboard indica cerca de 28 horas de duração.",
          "As reportagens também relatam que a atualização é global e vale para todos os idiomas, e que este seria o quinto spam update anunciado pelo Google em 2026. Não conseguimos abrir as páginas das reportagens a partir do nosso ambiente, então este texto se baseia nos resumos disponíveis. Confira os detalhes nas fontes ao final.",
        ],
      },
      {
        heading: "O que é um spam update",
        paragraphs: [
          "Spam updates são ajustes nos sistemas do Google que identificam práticas contrárias às políticas de spam do buscador. Diferem dos core updates, que são mudanças amplas na forma como o Google avalia a relevância das páginas.",
          "Até onde conseguimos verificar, o Google não detalhou quais táticas esta edição visava. Por isso, evite tirar conclusões sobre o que teria sido alvo da atualização.",
        ],
      },
      {
        heading: "Quando avaliar o desempenho do site",
        paragraphs: [
          "As reportagens mencionam que o Google orienta aguardar o fim do rollout e pelo menos uma semana depois antes de analisar os dados, o que levaria a avaliação para depois de 16 de dezembro.",
          "Há um detalhe a considerar: como o Google pré-anunciou um core update para dezembro, sem data definida, uma eventual oscilação nas próximas semanas pode ter mais de uma causa. Por isso, registre as datas de cada mudança antes de interpretar os números.",
        ],
      },
      {
        heading: "O que conferir no seu site",
        paragraphs: [
          "No Search Console, compare cliques e impressões das principais páginas com o período anterior, usando intervalos equivalentes. Veja também se há avisos de ações manuais ou problemas de segurança.",
          "Revise o site com um olhar simples: páginas escritas para pessoas, informações reais sobre a empresa, sem texto repetido só para ocupar espaço e sem links comprados ou trocados em excesso. A documentação do Google sobre políticas de spam é a referência para esse tipo de conferência.",
        ],
      },
      {
        heading: "Se houver queda",
        paragraphs: [
          "Se, passado o período recomendado, houver queda relevante, compare as páginas afetadas com o que aparece nos primeiros resultados e corrija pontos que realmente violem as políticas. Não há prazo garantido para recuperação.",
          "Se quiser apoio para revisar o site e a presença local, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google December 2026 Spam Update Done",
        url: "https://www.seroundtable.com/google-december-2026-spam-update-done-42721.html",
      },
      {
        name: "Search Engine Roundtable: Google December 2026 Spam Update",
        url: "https://seroundtable.com/google-december-2026-spam-update-42709.html",
      },
      {
        name: "PPC Land: Up to a week, up to two: Google's December spam update took 28 hours",
        url: "https://ppc.land/up-to-a-week-up-to-two-googles-december-spam-update-took-28-hours/",
      },
    ],
  },
  {
    slug: "google-desligar-parceiros-de-reserva-perfil-empresa",
    title: "Google permite desligar parceiros de reserva no Perfil da Empresa: o que conferir no seu negócio",
    metaDescription:
      "O Google passou a permitir que empresas desliguem provedores de reserva no Perfil da Empresa. Veja o que foi noticiado e como revisar quem aparece no seu perfil.",
    excerpt:
      "Segundo a imprensa especializada, o boletim de dezembro do Google para pequenos negócios trouxe um controle sobre provedores de reserva. Entenda o que foi noticiado e o que revisar.",
    publishedAt: "2026-12-09",
    keywords: ["perfil da empresa google", "provedor de reserva google", "agendamento google maps", "google business profile", "reservas online"],
    relatedServiceIds: ["google-perfil", "seo-local"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com o PPC Land, o boletim de dezembro de 2026 do Google para pequenos negócios informa que empresas que aceitam reservas ou agendamentos já podem desligar, por conta própria, provedores de reserva individuais no Perfil da Empresa. Antes, segundo a reportagem, era preciso pedir a cada plataforma que interrompesse o envio dos dados.",
          "Não conseguimos abrir o boletim original do Google a partir do nosso ambiente. Por isso, os detalhes abaixo dependem da cobertura da imprensa e podem mudar. Confirme sempre no seu próprio painel e na página de ajuda do Google.",
        ],
      },
      {
        heading: "Como o controle funciona, segundo a reportagem",
        paragraphs: [
          "O PPC Land descreve um caminho simples: abrir o Perfil da Empresa, entrar na seção de reservas, desligar a chave do provedor de terceiros e confirmar. A reportagem também menciona que restaurantes podem desativar separadamente a exibição de retirada ou entrega.",
          "Como a disponibilidade pode variar por país e por tipo de negócio, é possível que essa opção ainda não apareça para todos no Brasil. Não encontramos confirmação oficial sobre a data de chegada ao país.",
        ],
      },
      {
        heading: "Um cuidado apontado na cobertura",
        paragraphs: [
          "A reportagem relata que donos de negócio que desativaram a função de chamadas nas configurações do perfil não recuperaram o link de reserva. Em vez dele, apareceu um aviso de que o negócio não aceita reservas pelo Google.",
          "Ou seja, desligar um provedor pode tirar o botão de reserva do perfil. Antes de mexer, vale ter claro por qual canal o cliente vai agendar depois.",
        ],
      },
      {
        heading: "Por que isso importa para pequenas empresas",
        paragraphs: [
          "Botões de reserva e agendamento aparecem para quem pesquisa a empresa no Google e no Maps. Se um provedor antigo, que você já não usa, continua ligado, o cliente pode cair em uma agenda que ninguém acompanha ou em condições desatualizadas.",
          "Esse tema se soma a outros que já tratamos aqui, como o link de agendamento no Perfil da Empresa e o botão de mensagem no Google Maps. Em todos eles, a regra é a mesma: o que aparece no perfil precisa refletir como o atendimento realmente funciona hoje.",
        ],
      },
      {
        heading: "Checklist para revisar o seu perfil",
        paragraphs: [
          "Abra o seu Perfil da Empresa e veja quais botões de reserva, agendamento ou pedido aparecem. Confirme se cada plataforma listada ainda é usada, se a agenda está atualizada e se o contato de atendimento (telefone ou WhatsApp) está correto.",
          "Se algum provedor não faz mais sentido, avalie desligá-lo conforme as instruções do Google, mantendo antes um canal alternativo de agendamento. Se quiser apoio para organizar o perfil e os canais de atendimento, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "PPC Land: Google hands local businesses the off switch for their booking partners",
        url: "https://ppc.land/google-hands-local-businesses-the-off-switch-for-their-booking-partners/",
      },
      {
        name: "Search Engine Journal: Google restaurants opt out of ordering providers",
        url: "https://www.searchenginejournal.com/google-restaurants-opt-out-ordering-providers/594794/",
      },
      {
        name: "Ajuda do Google: Set up bookings through a provider",
        url: "https://support.google.com/business/answer/7475773",
      },
    ],
  },
  {
    slug: "guia-perfil-empresa-google",
    title: "Perfil da Empresa no Google: guia completo para aparecer nas buscas locais",
    metaDescription:
      "Entenda o que é o Perfil da Empresa no Google, por que ele importa e quais elementos mais influenciam sua visibilidade nas buscas locais.",
    excerpt:
      "O que é o Perfil da Empresa no Google, por que ele importa e quais elementos mais influenciam a visibilidade da sua empresa nas buscas locais.",
    publishedAt: "2026-11-14",
    keywords: ["perfil da empresa no google", "google meu negócio", "seo local"],
    relatedServiceIds: ["google-perfil"],
    sections: [
      {
        heading: "O que é o Perfil da Empresa no Google",
        paragraphs: [
          "O Perfil da Empresa no Google (antigo Google Meu Negócio) é a ficha gratuita que aparece quando alguém pesquisa o nome da sua empresa ou um serviço que você oferece. Ele mostra informações como endereço, horário de funcionamento, telefone, fotos e avaliações diretamente nos resultados de busca e no Google Maps.",
          "Para quem atende clientes locais, esse perfil costuma ser o primeiro contato entre a empresa e quem está pesquisando, muitas vezes antes mesmo de a pessoa visitar um site.",
        ],
      },
      {
        heading: "Por que o perfil importa para pequenas empresas",
        paragraphs: [
          "O Google avalia três fatores principais para decidir quais empresas mostrar em uma busca local: relevância (o quanto o perfil corresponde ao que a pessoa procura), distância (a proximidade entre quem pesquisa e a empresa) e reputação (avaliações e informações consistentes).",
          "Um perfil incompleto ou desatualizado perde relevância mesmo que a empresa seja exatamente o que o cliente procura, porque o Google não tem informação suficiente para confirmar isso.",
        ],
      },
      {
        heading: "Elementos que mais influenciam a visibilidade do perfil",
        paragraphs: [
          "Categoria principal correta: escolher a categoria mais específica possível, em vez de uma genérica.",
          "Descrição clara dos serviços oferecidos, sem tentar forçar palavras-chave de forma artificial.",
          "Fotos reais e atualizadas do espaço, produtos ou equipe.",
          "Horário de funcionamento sempre correto, incluindo feriados e horários especiais.",
          "Avaliações respondidas, tanto as positivas quanto as negativas.",
        ],
      },
      {
        heading: "Erros comuns que prejudicam o perfil",
        paragraphs: [
          "Categoria genérica demais, que não representa o que a empresa realmente faz.",
          "Informações desatualizadas, como endereço ou telefone antigos.",
          "Ausência de fotos ou fotos de baixa qualidade.",
          "Avaliações negativas sem nenhuma resposta da empresa.",
        ],
      },
      {
        heading: "Como começar a otimizar o seu",
        paragraphs: [
          "O primeiro passo é revisar cada campo do perfil com atenção: categoria, descrição, fotos e horários. Se a sua empresa ainda não aparece bem nas buscas locais ou você não tem tempo para cuidar disso, a Analisarty cuida dessa reestruturação de ponta a ponta.",
        ],
      },
    ],
    sources: [
      {
        name: "Google Business Profile Help: como melhorar seu posicionamento local",
        url: "https://support.google.com/business/answer/7091",
      },
    ],
  },
  {
    slug: "trafego-pago-pequenas-empresas",
    title: "Tráfego pago para pequenas empresas: por onde começar",
    metaDescription:
      "Entenda o que é tráfego pago, quando vale a pena investir em anúncios e os erros mais comuns que fazem o orçamento ser desperdiçado.",
    excerpt:
      "O que é tráfego pago, quando vale a pena investir em anúncios e os erros mais comuns que fazem o orçamento ser desperdiçado.",
    publishedAt: "2026-11-14",
    keywords: ["tráfego pago", "google ads para pequenas empresas", "campanhas de anúncios"],
    relatedServiceIds: ["trafego-pago"],
    sections: [
      {
        heading: "O que é tráfego pago e como funciona",
        paragraphs: [
          "Tráfego pago é o conjunto de estratégias para colocar anúncios em plataformas como Google e redes sociais, pagando para que sua empresa apareça para pessoas com características e interesses específicos.",
          "Diferente do alcance orgânico, o resultado aparece de forma mais rápida, mas depende de planejamento e acompanhamento constante para não desperdiçar orçamento.",
        ],
      },
      {
        heading: "Quando vale a pena investir em anúncios",
        paragraphs: [
          "Faz sentido investir em tráfego pago quando a empresa já tem uma oferta clara, um canal de atendimento definido (WhatsApp, site ou loja) e capacidade de responder às pessoas que chegarem através do anúncio.",
          "Investir em anúncios sem esses pontos resolvidos tende a gerar contatos que não avançam, porque o problema não está na campanha, e sim no que vem depois do clique.",
        ],
      },
      {
        heading: "Erros comuns que fazem o orçamento ser desperdiçado",
        paragraphs: [
          "Segmentação ampla demais, atingindo pessoas sem relação real com o produto ou serviço.",
          "Página de destino confusa ou sem uma chamada para ação clara.",
          "Campanhas criadas uma única vez e nunca mais revisadas.",
          "Ausência de acompanhamento de métricas básicas, como custo por contato gerado.",
        ],
      },
      {
        heading: "Como acompanhar se a campanha está funcionando",
        paragraphs: [
          "Antes de olhar para números avançados, vale acompanhar o básico: quantas pessoas clicaram, quantas entraram em contato e qual o custo médio para gerar cada contato. Esses números, comparados mês a mês, já mostram se a campanha está indo na direção certa.",
        ],
      },
      {
        heading: "Próximo passo",
        paragraphs: [
          "Se você já tem uma oferta definida e quer começar a atrair clientes qualificados com tráfego pago, a Analisarty planeja e acompanha a campanha de ponta a ponta.",
        ],
      },
    ],
  },
  {
    slug: "site-institucional-ou-landing-page",
    title: "Site institucional ou landing page: qual a diferença e quando usar cada um",
    metaDescription:
      "Entenda a diferença entre site institucional e landing page, e descubra qual das duas opções faz mais sentido para o momento da sua empresa.",
    excerpt:
      "A diferença entre site institucional e landing page, e qual das duas opções faz mais sentido para o momento da sua empresa.",
    publishedAt: "2026-11-14",
    keywords: ["site institucional", "landing page", "criação de sites"],
    relatedServiceIds: ["sites", "landing-pages"],
    sections: [
      {
        heading: "O que é um site institucional",
        paragraphs: [
          "O site institucional apresenta a empresa como um todo: quem ela é, o que oferece, onde atua e como entrar em contato. É a referência principal da sua presença digital: o lugar para onde qualquer outro canal (redes sociais, Google, anúncios) pode direcionar quem quer conhecer melhor o negócio.",
        ],
      },
      {
        heading: "O que é uma landing page",
        paragraphs: [
          "A landing page é uma página com um único objetivo: converter o visitante em contato. Ela é construída para apoiar uma campanha específica ou uma oferta pontual, sem os múltiplos caminhos de navegação de um site institucional.",
        ],
      },
      {
        heading: "Principais diferenças entre os dois",
        paragraphs: [
          "Objetivo: o site apresenta a empresa; a landing page converte para uma oferta específica.",
          "Navegação: o site tem menu e várias seções; a landing page é linear, sem distrações.",
          "Uso típico: o site funciona o tempo todo; a landing page costuma estar ligada a uma campanha de tráfego pago ou a um lançamento.",
        ],
      },
      {
        heading: "Como saber qual você precisa agora",
        paragraphs: [
          "Se sua empresa ainda não tem uma presença digital de referência, o site institucional costuma ser o ponto de partida. Se você já tem uma oferta específica para divulgar, como um serviço, uma promoção ou um lançamento, a landing page tende a converter melhor para esse objetivo pontual.",
          "Não é incomum usar as duas ao mesmo tempo: o site como base e landing pages específicas para cada campanha.",
        ],
      },
    ],
  },
  {
    slug: "o-que-e-seo-local",
    title: "SEO local: o que é e por que ele importa para o seu negócio",
    metaDescription:
      "Entenda o conceito de SEO local, como o Google decide quais empresas mostrar nas buscas e quais ações realmente ajudam a melhorar sua visibilidade.",
    excerpt:
      "O conceito de SEO local, como o Google decide quais empresas mostrar nas buscas e quais ações realmente ajudam a melhorar a visibilidade.",
    publishedAt: "2026-11-14",
    keywords: ["seo local", "seo para pequenas empresas"],
    relatedServiceIds: ["seo-local", "google-perfil"],
    sections: [
      {
        heading: "O que é SEO local",
        paragraphs: [
          "SEO local é o conjunto de práticas para melhorar a visibilidade de uma empresa em buscas feitas por pessoas de uma determinada região, por exemplo buscas como 'perto de mim' ou pesquisas que já incluem um bairro ou cidade.",
        ],
      },
      {
        heading: "Como o Google decide quais empresas mostrar",
        paragraphs: [
          "O próprio Google explica que a ordem dos resultados locais considera relevância, distância e reputação. Relevância é o quanto o perfil e o site da empresa correspondem ao que foi pesquisado. Distância é a proximidade entre quem pesquisa e o endereço da empresa. Reputação envolve avaliações e a quantidade de informações confiáveis disponíveis sobre o negócio.",
          "Nenhum desses fatores garante uma posição fixa, e por isso é importante não confiar em promessas de 'primeiro lugar garantido', que não refletem como a busca realmente funciona.",
        ],
      },
      {
        heading: "Ações que ajudam no SEO local",
        paragraphs: [
          "Manter o Perfil da Empresa no Google completo e atualizado.",
          "Garantir que nome, endereço e telefone estejam iguais em todos os lugares onde a empresa aparece.",
          "Ter um site com informações claras sobre os serviços e a localização.",
          "Responder avaliações de clientes, boas ou ruins.",
        ],
      },
      {
        heading: "SEO local não é a mesma coisa que anúncios pagos",
        paragraphs: [
          "SEO local é um trabalho orgânico e contínuo: não existe pagamento direto ao Google para aparecer melhor nessas buscas. Isso é diferente do tráfego pago, onde a empresa paga para aparecer em destaque. As duas estratégias podem (e costumam) trabalhar juntas, mas resolvem problemas diferentes.",
        ],
      },
    ],
    sources: [
      {
        name: "Google Business Profile Help: como melhorar seu posicionamento local",
        url: "https://support.google.com/business/answer/7091",
      },
    ],
  },
  {
    slug: "sistema-de-gestao-pequena-empresa",
    title: "Como um sistema de gestão pode organizar a rotina da sua empresa",
    metaDescription:
      "Veja os sinais de que sua empresa precisa de um sistema de gestão e a diferença entre um sistema genérico e um sistema sob medida.",
    excerpt:
      "Os sinais de que sua empresa precisa de um sistema de gestão e a diferença entre um sistema genérico e um sistema sob medida.",
    publishedAt: "2026-11-14",
    keywords: ["sistema de gestão", "gestão para pequenas empresas", "automação de processos"],
    relatedServiceIds: ["sistemas"],
    sections: [
      {
        heading: "Os sinais de que sua empresa precisa de um sistema",
        paragraphs: [
          "Controle de estoque, clientes ou financeiro feito em planilhas separadas, sem conexão entre elas.",
          "Informações importantes espalhadas entre papel, WhatsApp e memória de quem trabalha no dia a dia.",
          "Dificuldade para saber, de forma rápida, o que está acontecendo no negócio naquele momento.",
        ],
      },
      {
        heading: "O que um sistema de gestão sob medida pode resolver",
        paragraphs: [
          "Um sistema desenvolvido para os processos reais da empresa centraliza as informações em um único lugar, reduz retrabalho e dá mais visibilidade sobre estoque, clientes e financeiro, sem depender de múltiplas planilhas desconectadas.",
        ],
      },
      {
        heading: "Sistema pronto (genérico) x sistema sob medida",
        paragraphs: [
          "Um sistema pronto resolve parte dos problemas rapidamente, mas costuma trazer funções que a empresa nunca vai usar e faltar funções específicas que ela realmente precisa.",
          "Um sistema sob medida é desenvolvido a partir dos processos reais do negócio, por isso tende a se encaixar melhor na rotina de quem vai usá-lo todos os dias.",
        ],
      },
      {
        heading: "Por onde começar",
        paragraphs: [
          "O primeiro passo é mapear os processos que mais geram retrabalho hoje. A partir disso, é possível definir se vale a pena um sistema completo ou começar por uma parte específica, como controle de estoque ou de clientes.",
        ],
      },
    ],
  },
  {
    slug: "erros-comuns-presenca-digital-pequenas-empresas",
    title: "5 erros comuns na presença digital de pequenas empresas",
    metaDescription:
      "Conheça 5 erros frequentes que afastam clientes da presença digital de pequenas empresas e como evitá-los.",
    excerpt:
      "Conheça os erros mais frequentes que afastam clientes da presença digital de pequenas empresas e como evitá-los.",
    publishedAt: "2026-11-14",
    keywords: ["presença digital", "marketing digital para pequenas empresas"],
    relatedServiceIds: [],
    sections: [
      {
        heading: "1. Perfil da Empresa no Google desatualizado",
        paragraphs: [
          "Endereço errado, horário incorreto ou categoria genérica fazem a empresa perder relevância nas buscas locais, mesmo quando oferece exatamente o que o cliente procura.",
        ],
      },
      {
        heading: "2. Site que não funciona bem no celular",
        paragraphs: [
          "A maior parte das buscas acontece no celular. Um site que não se adapta bem a telas pequenas afasta o visitante antes mesmo de ele conhecer a empresa.",
        ],
      },
      {
        heading: "3. Falta de uma chamada para ação clara",
        paragraphs: [
          "Se o visitante chega ao site ou ao perfil e não sabe exatamente o que fazer a seguir (ligar, mandar mensagem, visitar a loja), a chance de ele simplesmente sair é alta.",
        ],
      },
      {
        heading: "4. Divulgar sem acompanhar os resultados",
        paragraphs: [
          "Publicar conteúdo ou rodar anúncios sem olhar o que está funcionando (e o que não está) significa repetir os mesmos erros mês após mês.",
        ],
      },
      {
        heading: "5. Tentar fazer tudo de uma vez",
        paragraphs: [
          "Perfil no Google, site, anúncios e sistema de gestão resolvem problemas diferentes. Tentar implementar tudo ao mesmo tempo, sem prioridade, costuma gerar mais confusão do que resultado.",
          "O caminho mais eficiente costuma ser entender qual desses pontos está pesando mais agora e começar por ali.",
        ],
      },
    ],
  },
  {
    slug: "core-update-google-novembro-2026-o-que-fazer",
    title: "Core update do Google de novembro de 2026: o que a sua empresa deve (e não deve) fazer",
    metaDescription:
      "O Google iniciou o core update de novembro de 2026. Veja o que é, por que esperar o fim do rollout para avaliar e o que revisar no seu site.",
    excerpt:
      "O Google começou a liberar um novo core update em 10 de novembro de 2026. Entenda o que isso significa e como acompanhar sem tomar decisões precipitadas.",
    publishedAt: "2026-11-18",
    keywords: ["core update google", "atualização do google novembro 2026", "seo para pequenas empresas", "queda de tráfego"],
    relatedServiceIds: ["seo-local", "sites"],
    sections: [
      {
        heading: "O que o Google anunciou",
        paragraphs: [
          "Segundo a Search Status Dashboard do Google, o core update de novembro de 2026 começou a ser liberado em 10 de novembro, de forma global e para todos os idiomas. A previsão informada é de que o processo leve até cerca de duas semanas para ser concluído.",
          "Na comunicação do time Search Central, o Google descreveu a atualização como uma mudança regular, pensada para destacar melhor conteúdos relevantes e satisfatórios para quem pesquisa, em sites de todos os tipos. A mesma descrição foi usada nos core updates anteriores deste ano. Até onde conseguimos verificar, o Google não detalhou objetivos específicos para esta edição.",
        ],
      },
      {
        heading: "O que é um core update",
        paragraphs: [
          "Core updates são ajustes amplos nos sistemas de classificação do Google. Eles não miram um site, um setor ou uma prática específica: mudam a forma como o buscador avalia o conjunto de páginas disponíveis, e por isso posições podem subir ou cair mesmo sem que o seu site tenha mudado.",
          "Também por isso, uma oscilação durante o rollout não significa necessariamente que algo está errado com o seu site.",
        ],
      },
      {
        heading: "Por que esperar antes de avaliar",
        paragraphs: [
          "A orientação do Google é aguardar o fim do rollout antes de analisar os dados no Search Console. A documentação do Google também sugere esperar pelo menos uma semana após a conclusão para comparar o desempenho com o período anterior.",
          "Na prática, isso significa evitar reformular o site inteiro ou trocar de estratégia no meio da atualização, já que os números ainda estão em movimento e qualquer conclusão pode ser precipitada.",
        ],
      },
      {
        heading: "O que vale a pena fazer enquanto isso",
        paragraphs: [
          "Dá para se preparar sem mexer em nada drástico. Registre hoje as principais métricas do Search Console (cliques, impressões e páginas mais acessadas) para ter uma base de comparação quando a atualização terminar.",
          "Aproveite também para revisar o básico: se as páginas respondem de fato ao que o cliente procura, se as informações de contato e serviços estão corretas e atualizadas, e se o site carrega e funciona bem no celular.",
        ],
      },
      {
        heading: "E se houver queda depois do fim do rollout",
        paragraphs: [
          "Se, passado o período recomendado, houver queda relevante, o caminho é comparar as páginas afetadas com o que aparece nos primeiros resultados e identificar onde o seu conteúdo é menos útil, claro ou completo. Melhorias de conteúdo costumam ser mais produtivas do que ajustes técnicos isolados.",
          "Para negócios locais, vale lembrar que o Perfil da Empresa no Google e as avaliações também influenciam a visibilidade, e que a recuperação, quando acontece, não tem prazo garantido.",
        ],
      },
    ],
  },
  {
    slug: "botao-mensagem-google-maps-whatsapp-perfil-empresa",
    title: "Botão de mensagem no Google Maps: como preparar o Perfil da Empresa para receber conversas",
    metaDescription:
      "O Google ampliou o envio de mensagens para empresas no Maps. Veja o que mudou e o que revisar no Perfil da Empresa e no atendimento por WhatsApp.",
    excerpt:
      "Segundo a imprensa especializada, o Google ampliou o acesso às mensagens para empresas no Google Maps. Veja o que revisar para estar pronto para responder.",
    publishedAt: "2026-11-20",
    keywords: ["mensagens google maps", "perfil da empresa no google", "whatsapp business", "atendimento ao cliente"],
    relatedServiceIds: ["google-perfil", "automacao"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "O Search Engine Roundtable noticiou em 6 de novembro de 2026 que o Google ampliou o envio de mensagens para empresas no Google Maps, nos aplicativos para iOS e Android. De acordo com a reportagem, a informação veio do boletim mensal para pequenas empresas do Google, comentado por Lisa Landsman nos Fóruns de Ajuda do Google Business.",
          "Ainda segundo a reportagem, o cliente passa a ver um botão de mensagem ao lado do botão de ligar na ficha da empresa no Maps. Antes, esse recurso ficava mais escondido dentro do perfil. A fonte é um veículo de notícias, e não uma página oficial do Google, então vale conferir a disponibilidade no seu próprio perfil.",
        ],
      },
      {
        heading: "Por que isso importa para quem atende clientes locais",
        paragraphs: [
          "Quem pesquisa uma empresa no Maps normalmente quer resolver algo rápido: tirar uma dúvida, confirmar um horário ou pedir um orçamento. Um botão de mensagem visível dá a essas pessoas mais um caminho de contato além da ligação.",
          "Isso também significa que a empresa precisa estar pronta para responder. Um canal de contato aberto e sem resposta pode ser pior do que não ter o canal.",
        ],
      },
      {
        heading: "O que revisar no Perfil da Empresa",
        paragraphs: [
          "Segundo a reportagem, as mensagens podem ser encaminhadas para canais como WhatsApp e SMS. Por isso, vale entrar no seu Perfil da Empresa e conferir se o canal de mensagens que você realmente usa está configurado e funcionando.",
          "Aproveite para revisar telefone, horário de funcionamento (inclusive feriados) e a descrição dos serviços, para que a resposta automática ou manual seja coerente com o que está no perfil.",
        ],
      },
      {
        heading: "Como organizar o atendimento por mensagem",
        paragraphs: [
          "Defina quem responde, em quais horários e em quanto tempo. Para empresas pequenas, uma regra simples já ajuda: responder dentro do horário comercial e avisar claramente quando a equipe está fora.",
          "O WhatsApp Business oferece recursos como mensagem de ausência, mensagem de saudação e respostas rápidas, que ajudam a manter um padrão sem depender de digitar tudo manualmente. Se o volume de conversas crescer, também é possível avaliar fluxos de automação, sempre com a opção de falar com uma pessoa.",
        ],
      },
      {
        heading: "Próximo passo",
        paragraphs: [
          "Comece pelo básico: confira o perfil, teste o canal de mensagens como se fosse um cliente e veja quanto tempo a sua equipe leva para responder. Se quiser apoio para revisar o Perfil da Empresa e organizar o atendimento por WhatsApp, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google Expands Business Messaging To Google Maps On iOS & Android",
        url: "https://seroundtable.com/google-maps-messaging-android-ios-42472.html",
      },
    ],
  },
  {
    slug: "google-testa-local-pack-ai-overview-sem-botoes",
    title: "Google testa versão do local pack em AI Overviews sem botões de ação: o que isso muda para o seu negócio",
    metaDescription:
      "O Google estaria testando o local pack dos AI Overviews sem botões, fotos e avaliações. Veja o que foi noticiado e como manter seu negócio encontrável.",
    excerpt:
      "Segundo o Search Engine Roundtable, o Google testa uma versão do local pack dentro dos AI Overviews sem botões de ação. Entenda o que é, o que ainda não se sabe e o que revisar.",
    publishedAt: "2026-11-21",
    keywords: ["local pack", "ai overviews", "seo local", "perfil da empresa no google", "busca local"],
    relatedServiceIds: ["seo-local", "google-perfil"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "Em 10 de novembro de 2026, o Search Engine Roundtable noticiou que o Google está testando a retirada dos botões de ação, das avaliações e das fotos da versão do local pack exibida dentro dos AI Overviews, os resumos gerados por IA nos resultados de busca.",
          "Segundo a reportagem, isso torna mais difícil para quem pesquisa visitar o site, ligar para a empresa ou pedir rota diretamente a partir da busca. A matéria cita Joy Hawkins, especialista em busca local, que observou que, no celular, o local pack tradicional deixa de aparecer quando essa versão é exibida.",
        ],
      },
      {
        heading: "O que é o local pack e por que ele importa",
        paragraphs: [
          "O local pack é o bloco com mapa e três empresas que costuma aparecer quando alguém busca algo como \"dentista perto de mim\". Normalmente ele traz botões para ligar, ver o site e traçar a rota, além de nota e fotos.",
          "Para negócios locais, esse bloco é uma das principais portas de entrada para novos contatos. Qualquer mudança em como ele é exibido pode alterar o caminho que o cliente faz até a empresa.",
        ],
      },
      {
        heading: "O que ainda não se sabe",
        paragraphs: [
          "Trata-se de um teste noticiado por um veículo especializado, e não de um anúncio oficial do Google. Até onde conseguimos verificar, não há data de lançamento, alcance ou confirmação de que a mudança será mantida.",
          "Por isso, não faz sentido reformular a estratégia por causa dessa notícia. O mais útil é acompanhar e medir o que acontece nos seus próprios números.",
        ],
      },
      {
        heading: "O que vale revisar agora",
        paragraphs: [
          "Confira se o Perfil da Empresa está completo e atualizado: nome, categoria, telefone, horário, endereço e descrição dos serviços. Se o cliente chegar à ficha por outro caminho, essas informações precisam estar corretas.",
          "Mantenha as avaliações respondidas e as fotos em dia. Mesmo que algumas telas deixem de exibir esses elementos, eles continuam aparecendo na ficha completa e no Google Maps.",
          "Verifique também se o site carrega bem no celular e se as páginas de serviço deixam claro o que a empresa faz e em quais regiões atende.",
        ],
      },
      {
        heading: "Como acompanhar o efeito no seu negócio",
        paragraphs: [
          "No Perfil da Empresa, observe as métricas de ligações, pedidos de rota e cliques no site ao longo das próximas semanas. No Search Console, acompanhe cliques e impressões das páginas principais.",
          "Se notar queda, compare com o período anterior antes de concluir qualquer coisa, já que variações têm várias causas possíveis, como sazonalidade e outras atualizações do Google. Se quiser apoio para revisar o Perfil da Empresa e a presença local, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google AI Overview Local Pack Dropping Action Buttons, Photos & Reviews",
        url: "https://www.seroundtable.com/google-ai-overview-local-pack-action-buttons-42483.html",
      },
    ],
  },
  {
    slug: "google-link-de-agendamento-perfil-empresa-botao-reservar",
    title: "Link de agendamento no Perfil da Empresa: Google estaria exibindo botões de reserva automaticamente",
    metaDescription:
      "Segundo o Search Engine Roundtable, o Google pode estar adicionando botões de agendamento a perfis de empresas. Veja o que foi noticiado e o que conferir no seu perfil.",
    excerpt:
      "Um relato de novembro de 2026 aponta que o Google pode estar exibindo botões de reserva em perfis sem configuração prévia. Veja o que revisar no campo de link de agendamento.",
    publishedAt: "2026-11-26",
    keywords: ["link de agendamento", "perfil da empresa no google", "botão reservar google", "seo local", "busca local"],
    relatedServiceIds: ["google-perfil", "seo-local"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "Em 9 de novembro de 2026, o Search Engine Roundtable publicou um relato com o título \"Google Adding Booking Links To Business Profiles Automatically?\", com ponto de interrogação. Segundo a reportagem, o Google pode estar adicionando automaticamente links de agendamento a alguns perfis de empresas locais.",
          "O relato descreve que, em alguns casos, esses links de reserva apresentam erro e levam a uma página de erro do próprio Google. Também menciona que apenas informar a página de contato do site no campo de link de agendamento já estaria fazendo aparecer o botão \"Book Online\", algo que antes parecia exigir configuração por meio de parceiros de reserva do Google.",
        ],
      },
      {
        heading: "O que ainda não está confirmado",
        paragraphs: [
          "A matéria se baseia em observações do autor em perfis de clientes e em uma publicação de fórum. Até onde conseguimos verificar, não há comunicado oficial do Google confirmando essa mudança, e não sabemos o alcance nem se o comportamento será mantido.",
          "Por isso, trate a notícia como um sinal para conferir o seu perfil, e não como uma regra nova definitiva.",
        ],
      },
      {
        heading: "Onde fica o link de agendamento",
        paragraphs: [
          "De acordo com a página de ajuda do Google, é possível adicionar links de agendamento na aba Informações do gerenciador do Perfil da Empresa, e também remover links de reserva de terceiros que apareçam no perfil.",
          "Se a sua empresa trabalha com horário marcado, como clínicas, estúdios, oficinas ou consultorias, esse campo costuma ser a ligação direta entre quem encontra o perfil e a sua agenda.",
        ],
      },
      {
        heading: "O que conferir no seu perfil",
        paragraphs: [
          "Pesquise o nome da sua empresa no Google, no celular e no computador, e veja se aparece algum botão de reserva ou agendamento que você não configurou. Clique nele como se fosse um cliente e confirme se a página abre e leva ao lugar certo.",
          "Se o link estiver quebrado ou apontar para um destino que não representa o seu atendimento, revise o campo na aba Informações. Se o botão não fizer sentido para o seu negócio, verifique as opções de edição ou remoção disponíveis no perfil.",
          "Se você usa uma ferramenta própria de agenda, informe nela o endereço direto da página de marcação, em vez de uma página genérica, e teste de vez em quando.",
        ],
      },
      {
        heading: "Mantendo o caminho do cliente simples",
        paragraphs: [
          "Independentemente dessa mudança, vale garantir que quem chega pelo Google consiga entrar em contato por pelo menos um canal que funcione: telefone, WhatsApp ou agendamento. Informações de horário, endereço e serviços também precisam estar coerentes com o que o site diz.",
          "Se quiser apoio para revisar o Perfil da Empresa e organizar os canais de contato e agendamento, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google Adding Booking Links To Business Profiles Automatically?",
        url: "https://seroundtable.com/google-business-profiles-adding-booking-links-42477.html",
      },
      {
        name: "Ajuda do Perfil da Empresa no Google: links de agendamento",
        url: "https://support.google.com/business/answer/6218037",
      },
    ],
  },
  {
    slug: "perfil-empresa-google-suspenso-formulario-recurso",
    title: "Perfil da Empresa suspenso no Google: o que fazer e como preparar o recurso",
    metaDescription:
      "O Search Engine Roundtable noticiou um formulário de recurso mais simples no Perfil da Empresa. Veja como se preparar caso o seu perfil seja suspenso.",
    excerpt:
      "Segundo o Search Engine Roundtable, o formulário de recursos do Perfil da Empresa no Google foi simplificado. Veja o que o Google orienta fazer se o perfil for suspenso.",
    publishedAt: "2026-11-27",
    keywords: ["perfil da empresa suspenso", "recurso google business profile", "reativar perfil google", "seo local", "busca local"],
    relatedServiceIds: ["google-perfil", "seo-local"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "O Search Engine Roundtable publicou, nesta semana, uma matéria com o título \"Google Business Profiles Appeals Form Simplified\", indicando que o formulário usado para recorrer de problemas no Perfil da Empresa foi simplificado.",
          "Não conseguimos acessar o texto completo da matéria para detalhar o que mudou, e até onde verificamos não há um comunicado oficial do Google sobre isso. Por isso, este artigo não descreve o novo formulário: ele usa as orientações que o próprio Google mantém em suas páginas de ajuda sobre suspensão e recursos.",
        ],
      },
      {
        heading: "Por que uma suspensão afeta o negócio",
        paragraphs: [
          "Quando um perfil é suspenso ou desativado, a empresa pode deixar de aparecer normalmente no Google Maps e na busca local. Para quem depende de ligações, pedidos de rota e mensagens vindos do Google, isso interrompe um canal importante de contato.",
          "Daí a importância de saber, antes de precisar, como funciona o processo de recurso.",
        ],
      },
      {
        heading: "O que o Google orienta fazer",
        paragraphs: [
          "Segundo a página de ajuda do Google sobre recursos, um perfil suspenso ou desativado precisa ser reativado antes que decisões sobre conteúdo possam ser contestadas. A mesma página orienta a não criar um novo perfil para a mesma empresa enquanto o problema não é resolvido.",
          "A página de ajuda sobre perfis suspensos informa que o Google pode pedir evidências de que o negócio é real, e cita como exemplos documentos como registro da empresa, alvará e certificados fiscais. Ela também indica que a maioria das solicitações é analisada em alguns dias, sem prazo garantido.",
        ],
      },
      {
        heading: "Como se preparar antes de precisar",
        paragraphs: [
          "Mantenha à mão os documentos do negócio, como CNPJ, alvará e comprovante de endereço, e confirme que o nome, o endereço e a categoria do perfil correspondem ao que existe na prática e no seu site.",
          "Evite alterações bruscas de nome, categoria ou endereço sem necessidade, e use apenas informações reais. Registre quem tem acesso de proprietário ou gerente ao perfil, para que o recurso possa ser aberto sem demora.",
        ],
      },
      {
        heading: "Se o perfil for suspenso",
        paragraphs: [
          "Abra o recurso pelo canal oficial indicado nas páginas de ajuda do Google, leia o motivo informado e envie as evidências solicitadas com atenção às instruções, já que o Google informa que alguns formulários de evidência têm tempo limite para envio.",
          "Se quiser apoio para revisar o Perfil da Empresa e se organizar para esse tipo de situação, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google Business Profiles Appeals Form Simplified",
        url: "https://seroundtable.com/google-business-profiles-appeals-form-simplified-42593.html",
      },
      {
        name: "Ajuda do Perfil da Empresa no Google: recursos de conteúdo e restrições do perfil",
        url: "https://support.google.com/business/answer/13597551",
      },
      {
        name: "Ajuda do Perfil da Empresa no Google: corrigir perfis suspensos ou desativados",
        url: "https://support.google.com/business/answer/4569145",
      },
    ],
  },
  {
    slug: "local-pack-google-sem-avaliacoes-bug-perfil-empresa",
    title: "Local pack do Google mostrando \"sem avaliações\": o que checar no seu Perfil da Empresa",
    metaDescription:
      "O Search Engine Roundtable noticiou um bug que exibe \"sem avaliações\" no local pack. Veja o que foi relatado e como conferir as avaliações do seu perfil.",
    excerpt:
      "Segundo o Search Engine Roundtable, o Google às vezes mostra \"sem avaliações\" no local pack para empresas que têm avaliações. Veja como verificar o seu caso sem tomar decisões precipitadas.",
    publishedAt: "2026-11-28",
    keywords: ["local pack", "avaliações google", "perfil da empresa no google", "seo local", "busca local"],
    relatedServiceIds: ["google-perfil", "seo-local"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "O Search Engine Roundtable publicou, em novembro de 2026, uma matéria intitulada \"Google Local Pack Showing No Reviews When There Are Reviews\". De acordo com o relato, o Google está exibindo \"sem avaliações\" no local pack para algumas empresas que, na prática, têm avaliações.",
          "Ainda segundo a matéria, ao abrir a ficha da empresa a contagem correta aparece, e o problema não é consistente: uma mesma empresa pode mostrar as avaliações em alguns momentos e em outros não.",
        ],
      },
      {
        heading: "O que ainda não sabemos",
        paragraphs: [
          "Não conseguimos acessar o texto completo da matéria, então este artigo se limita ao que o resumo da reportagem informa. Até onde verificamos, não há comunicado oficial do Google explicando a causa nem prevendo quando o comportamento será corrigido.",
          "Por isso, trate o caso como uma falha de exibição noticiada, e não como uma mudança definitiva nas regras do Google.",
        ],
      },
      {
        heading: "Por que isso preocupa quem depende da busca local",
        paragraphs: [
          "O local pack é o bloco com mapa e empresas que aparece em buscas como \"mecânico perto de mim\". A nota e a quantidade de avaliações ajudam quem pesquisa a comparar opções rapidamente, e a ausência dessa informação pode deixar a ficha menos convincente.",
          "Se o seu perfil apareceu assim, isso não significa necessariamente que as avaliações foram removidas.",
        ],
      },
      {
        heading: "Como conferir o seu perfil",
        paragraphs: [
          "Pesquise o nome da empresa e uma busca de serviço com a sua região, no celular e no computador, e abra a ficha completa para ver se a nota e a quantidade de avaliações aparecem. Anote o dia e o horário de cada teste.",
          "Compare com o que o gerenciador do Perfil da Empresa mostra. Se a ficha completa e o gerenciador estão corretos e só o local pack falha, o relato da imprensa sugere um problema de exibição. Se as avaliações realmente sumiram da ficha completa, vale investigar com mais cuidado, por exemplo se algo mudou no perfil recentemente.",
        ],
      },
      {
        heading: "O que fazer enquanto isso",
        paragraphs: [
          "Evite medidas drásticas, como alterar nome, categoria ou endereço do perfil, ou pedir avaliações em massa. Continue respondendo às avaliações existentes e mantendo as informações do perfil corretas.",
          "Se a falha persistir por vários dias, registre capturas de tela e use os canais oficiais de suporte do Perfil da Empresa. Se quiser apoio para revisar o perfil e acompanhar a presença local, a Analisarty pode ajudar.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google Local Pack Showing No Reviews When There Are Reviews",
        url: "https://www.seroundtable.com/google-local-pack-no-reviews-bug-42624.html",
      },
    ],
  },
  {
    slug: "google-ads-ia-figuras-publicas-anuncios-pequenas-empresas",
    title: "Google Ads deixa claro: anúncio com IA imitando figura pública é proibido, mesmo com aviso",
    metaDescription:
      "O Google esclareceu em novembro de 2026 que anúncios com IA imitando figuras públicas são proibidos. Veja o que isso significa para pequenas empresas.",
    excerpt:
      "Em novembro de 2026, o Google Ads esclareceu uma regra sobre IA e figuras públicas. Veja o que foi noticiado e como revisar os seus anúncios com segurança.",
    publishedAt: "2026-12-01",
    keywords: ["google ads", "política de anúncios", "inteligência artificial em anúncios", "tráfego pago", "anúncios pequenas empresas"],
    relatedServiceIds: ["trafego-pago"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com o Search Engine Roundtable e o PPC Land, o Google publicou em 11 de novembro de 2026 um esclarecimento na política de Práticas Comerciais Inaceitáveis do Google Ads. Segundo essas reportagens, anúncios que usam inteligência artificial para imitar figuras públicas não são permitidos, mesmo que o anúncio informe que o conteúdo foi criado com IA.",
          "As reportagens também dizem que o Google descreve a mudança como um esclarecimento, que não altera a aplicação da política, e não encontramos data de início de vigência.",
        ],
      },
      {
        heading: "O que ainda não sabemos",
        paragraphs: [
          "Não conseguimos abrir a página oficial do Google com o texto do aviso, então este artigo se baseia no que as reportagens relatam. Antes de tomar qualquer decisão, vale conferir o texto original na Central de Ajuda de Políticas de Publicidade do Google.",
          "Também não vamos detalhar casos específicos de enforcement, porque não há informações verificadas sobre isso.",
        ],
      },
      {
        heading: "Por que isso interessa a uma pequena empresa",
        paragraphs: [
          "Ferramentas de IA tornaram simples criar imagens, vídeos e vozes. Isso pode levar uma empresa a usar, por exemplo, o rosto ou a voz de um famoso para dar credibilidade a uma oferta, sem autorização.",
          "Segundo as reportagens, a política de Práticas Comerciais Inaceitáveis é tratada pelo Google como infração grave, que pode levar à suspensão da conta sem aviso prévio. Uma conta suspensa interrompe toda a veiculação, o que pesa para quem depende de anúncios para receber contatos.",
        ],
      },
      {
        heading: "Como revisar os seus anúncios",
        paragraphs: [
          "Confira se alguma imagem, vídeo ou áudio dos seus anúncios imita uma pessoa real conhecida, seja com IA ou com edição. Se houver, a orientação mais segura é substituir o material por conteúdo próprio: fotos da sua equipe, do seu espaço e dos seus produtos ou serviços.",
          "Se você usa agências ou freelancers para criar peças, peça que informem a origem de cada imagem e voz. Guarde essas informações para o caso de precisar explicar o anúncio ao Google.",
        ],
      },
      {
        heading: "Boas práticas para anunciar com tranquilidade",
        paragraphs: [
          "Leia as políticas de publicidade do Google antes de lançar uma campanha e acompanhe as atualizações publicadas na Central de Ajuda. Anúncios simples, com oferta clara e informações verdadeiras, costumam ser o caminho mais seguro.",
          "Se quiser apoio para revisar campanhas e criativos, a Analisarty pode ajudar a organizar o tráfego pago de forma responsável.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Roundtable: Google Ads Disallows Impersonate Public Figures With AI Even If Disclosed",
        url: "https://www.seroundtable.com/google-ads-disallows-impersonate-public-figures-ai-42512.html",
      },
      {
        name: "PPC Land: AI labels won't save public figure impersonators from Google Ads suspension",
        url: "https://ppc.land/ai-labels-wont-save-public-figure-impersonators-from-google-ads-suspension/",
      },
    ],
  },
  {
    slug: "google-pre-anuncia-core-update-dezembro-2026",
    title: "Google pré-anuncia o core update de dezembro de 2026: como a sua empresa pode se preparar",
    metaDescription:
      "O Google avisou com antecedência o core update de dezembro de 2026, sem data definida. Veja o que foi informado e como se preparar sem decisões precipitadas.",
    excerpt:
      "Em 24 de novembro de 2026, o Google pré-anunciou um novo core update para dezembro. Entenda o que foi divulgado e o que vale organizar antes de ele começar.",
    publishedAt: "2026-12-02",
    keywords: ["core update dezembro 2026", "atualização do google", "seo para pequenas empresas", "search console", "ranking do google"],
    relatedServiceIds: ["seo-local", "sites"],
    sections: [
      {
        heading: "O que o Google divulgou",
        paragraphs: [
          "Segundo o Search Engine Land e o Search Engine Journal, o Google registrou em 24 de novembro de 2026, na Search Status Dashboard, que um core update será liberado em dezembro. De acordo com essas reportagens, é a primeira vez que o Google anuncia um core update com antecedência.",
          "Ainda segundo as reportagens, não há data de início definida. Um porta-voz do Google disse que o início não é iminente e que o lançamento será comunicado no dia em que começar, como de costume.",
        ],
      },
      {
        heading: "O que a atualização deve priorizar",
        paragraphs: [
          "De acordo com as reportagens, o Google descreveu o foco como a forma de entender e classificar conteúdos relevantes, principalmente para perguntas mais longas e complexas e para resultados personalizados de quem usa a busca com a personalização ativada. A atualização vale para todos os países e idiomas.",
          "O Google não detalhou, até onde conseguimos verificar, quais tipos de site podem ser mais afetados.",
        ],
      },
      {
        heading: "Um novo espaço de transparência na Search Central",
        paragraphs: [
          "As mesmas reportagens relatam que o Google publicou uma central sobre ranking na Search Central, reunindo informações sobre os sistemas de classificação, prazos de aviso e a Search Status Dashboard. Há também uma área para enviar feedback sobre problemas observados em uma atualização específica.",
          "O Search Engine Journal e o PPC Land ligam o aviso antecipado a regras de concorrência no Reino Unido, com prazo de conformidade em 17 de dezembro. Para quem atende clientes no Brasil, a consequência prática é só uma: o Google passou a informar mais cedo.",
        ],
      },
      {
        heading: "Como se preparar sem mexer em tudo",
        paragraphs: [
          "Como não há data, o melhor momento para se organizar é agora. Anote as métricas atuais do Search Console, como cliques, impressões e as páginas mais acessadas, para ter uma base de comparação quando o rollout terminar.",
          "Revise o básico do site: se cada página responde ao que o cliente procura, se serviços, endereço e telefone estão corretos e se o site funciona bem no celular. Para negócios locais, confira também se o Perfil da Empresa no Google está atualizado.",
        ],
      },
      {
        heading: "O que evitar durante o rollout",
        paragraphs: [
          "A orientação do Google para core updates anteriores é esperar o fim do lançamento e pelo menos uma semana depois antes de analisar os dados. Evite reformular o site ou trocar de estratégia no meio da atualização, porque os números ainda estão oscilando.",
          "Se houver queda após esse período, compare as páginas afetadas com as que aparecem nos primeiros resultados e melhore o conteúdo onde ele for menos claro ou completo. Não há prazo garantido para recuperação.",
        ],
      },
    ],
    sources: [
      {
        name: "Search Engine Land: Google preannounces December 2026 core update",
        url: "https://searchengineland.com/google-preannounced-the-december-2026-core-update-but-it-is-not-live-or-active-yet-502947",
      },
      {
        name: "Search Engine Journal: Google Announces December 2026 Core Update Ahead Of Rollout",
        url: "https://www.searchenginejournal.com/google-december-2026-core-update/598760/",
      },
      {
        name: "PPC Land: Google preannounces a December core update as AI Overview links slide down",
        url: "https://ppc.land/google-preannounces-a-december-core-update-as-ai-overview-links-slide-down/",
      },
    ],
  },
  {
    slug: "senacon-google-transparencia-anuncios-pequenas-empresas",
    title: "Senacon manda o Google ampliar a transparência dos anúncios: o que isso significa para quem anuncia",
    metaDescription:
      "A Senacon determinou que o Google amplie dados de anúncios no Brasil. Veja o que foi noticiado e como pequenas empresas podem deixar suas campanhas em ordem.",
    excerpt:
      "No fim de novembro de 2026, a Senacon deu dez dias ao Google para detalhar alcance e período dos anúncios. Entenda o que foi noticiado e o que revisar nas suas campanhas.",
    publishedAt: "2026-12-03",
    keywords: ["google ads brasil", "transparência de anúncios", "senacon google", "tráfego pago", "anúncios pequenas empresas"],
    relatedServiceIds: ["trafego-pago", "landing-pages"],
    sections: [
      {
        heading: "O que foi noticiado",
        paragraphs: [
          "De acordo com a Agência Gov e outros veículos, a Secretaria Nacional do Consumidor (Senacon), do Ministério da Justiça, determinou no fim de novembro de 2026 que o Google amplie as informações exibidas sobre anúncios pagos no Brasil. Segundo as reportagens, a medida é cautelar e faz parte de um processo administrativo.",
          "As reportagens indicam que o Google tem dez dias, contados a partir da notificação, para fazer os ajustes, sob multa diária de R$ 200 mil em caso de descumprimento. Não encontramos, até agora, a resposta do Google.",
        ],
      },
      {
        heading: "Quais dados a Senacon pediu",
        paragraphs: [
          "Segundo as reportagens, a decisão pede que a plataforma mostre o alcance estimado de cada anúncio, o período em que ele foi veiculado e os endereços para os quais ele direciona o consumidor. A medida também alcançaria anúncios exibidos no YouTube.",
          "O PPC Land e outros veículos relatam que um dos objetivos é facilitar a identificação de anúncios de sites de apostas sem autorização. Ou seja, a motivação noticiada não é fiscalizar pequenas empresas, e sim ampliar a transparência da publicidade online.",
        ],
      },
      {
        heading: "O que ainda não está claro",
        paragraphs: [
          "Não conseguimos abrir a página oficial da Agência Gov a partir do nosso ambiente, então este texto se baseia no que o resumo das reportagens traz. As fontes divergem em detalhes, como a data exata em que a medida foi publicada.",
          "Também não está claro como e quando o Google vai mudar a ferramenta, nem se o Google vai contestar a decisão. Quem anuncia deve acompanhar as comunicações do Google e do órgão antes de tomar qualquer decisão com base nesta notícia.",
        ],
      },
      {
        heading: "Por que vale olhar para as suas campanhas",
        paragraphs: [
          "Se mais dados de anúncios ficarem públicos, informações como o período de veiculação e a página de destino podem ficar mais fáceis de consultar por qualquer pessoa. Isso é uma consequência possível, não algo confirmado, mas é um bom motivo para manter as campanhas em ordem.",
          "Na prática, vale conferir se a página de destino de cada anúncio está funcionando, se a oferta descrita no anúncio é a mesma que aparece nela e se preços, prazos e condições estão corretos e atualizados.",
        ],
      },
      {
        heading: "Checklist simples para anunciantes",
        paragraphs: [
          "Reveja os anúncios ativos e pause os que apontam para páginas antigas ou fora do ar. Confirme que o nome da empresa, o contato e as condições da oferta estão claros e verdadeiros, sem promessas que você não possa cumprir.",
          "Se quiser apoio para revisar campanhas e páginas de destino, a Analisarty pode ajudar a organizar o tráfego pago e as landing pages com informações claras e consistentes.",
        ],
      },
    ],
    sources: [
      {
        name: "Agência Gov: Senacon determina que Google amplie informações sobre anúncios pagos",
        url: "https://agenciagov.ebc.com.br/noticias/202611/senacon-determina-que-google-amplie-informacoes-sobre-anuncios-pagos",
      },
      {
        name: "Focus.gn: Senacon dá 10 dias ao Google para ampliar dados de anúncios",
        url: "https://focusgn.com/brasil/google-anuncios-transparencia-senacon",
      },
      {
        name: "PPC Land: Google faces R$200,000 a day unless it shows Brazil how far its ads reach",
        url: "https://ppc.land/google-faces-r-200-000-a-day-unless-it-shows-brazil-how-far-its-ads-reach/",
      },
    ],
  },
];
