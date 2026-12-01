import type { ProjectCaseTranslations } from "./types";

export const cases = {
  "leafon": {
    "sections": [
      {
        "id": "section-1",
        "title": "Contexto e problema",
        "paragraphs": [
          "Acompanhar as condições de cultivo e dosar a irrigação manualmente pode comprometer hortas urbanas e cultivos domésticos. O Leaf.ON integra sensores, uma API REST e aplicações Web, Android e Desktop. Projeto de 2026 desenvolvido em dupla na Fatec Zona Leste."
        ]
      },
      {
        "id": "section-2",
        "title": "Arquitetura e escopo",
        "items": [
          "Backend em Kotlin e Spring Boot, organizado em Controller, Service e Repository.",
          "Telemetria e comandos de irrigação com comunicação assíncrona via MQTT.",
          "Histórico de leituras, autenticação JWT e irrigação manual e automática.",
          "Kotlin Multiplatform para integração das aplicações."
        ]
      },
      {
        "id": "section-3",
        "title": "Participação e resultado",
        "paragraphs": [
          "Integrei a equipe de dois estudantes. A documentação registra a entrega do sistema integrado em ambiente controlado, com dispositivo IoT funcional e irrigação manual e automática. Não individualiza a autoria das implementações nem apresenta resultados quantitativos."
        ]
      }
    ]
  },
  "smul-cms": {
    "sections": [
      {
        "id": "context",
        "title": "Autonomia editorial com consistência",
        "paragraphs": [
          "O desafio é permitir que equipes da Secretaria Municipal de Urbanismo e Licenciamento atualizem páginas e conteúdos institucionais com autonomia, preservando a identidade visual e as regras de acesso.",
          "A solução organiza a edição em blocos e configurações controladas: quem publica pode compor páginas, escolher mídias e ajustar a apresentação dentro dos limites do design system."
        ]
      },
      {
        "id": "architecture",
        "title": "Uma base reutilizável, com responsabilidades claras",
        "paragraphs": [
          "Next.js e Payload CMS convivem na mesma aplicação. Schemas definem o conteúdo administrável; componentes React apresentam esses dados; regras de domínio e integrações ficam em camadas separadas.",
          "Páginas, mídias, usuários e temas possuem modelos próprios. Cabeçalho, rodapé e configurações institucionais são globais, evitando repetir informações em cada página.",
          "Um catálogo tipado conecta os blocos disponíveis, seus schemas e renderizadores. Links internos usam relacionamentos com páginas, para que mudanças de slug não invalidem a referência armazenada."
        ]
      },
      {
        "id": "editing",
        "title": "Da composição à publicação",
        "items": [
          "Catálogo de 14 blocos editoriais, incluindo abertura, texto rico com Lexical, cards, FAQ, imagens, galeria com lightbox, carrossel e vídeo incorporado.",
          "Rascunhos, preview tradicional e Live Preview autenticado para revisar a composição antes de publicar, em diferentes larguras de tela.",
          "Biblioteca de mídia com texto alternativo obrigatório, legendas opcionais e controles de apresentação de imagens.",
          "Navegação e busca configuráveis, SEO por página e sitemap alimentado pelo conteúdo público."
        ]
      },
      {
        "id": "governance",
        "title": "Permissões, ciclo de vida e rastreabilidade",
        "items": [
          "Papéis fixos de administrador e editor, com políticas de acesso compartilhadas pelas APIs do CMS; esconder controles no painel não substitui autorização.",
          "Conteúdo público restrito a páginas ativas e publicadas. Desativação e reativação são independentes do estado de rascunho ou publicação.",
          "Logs de auditoria para criação, alteração, publicação, despublicação, desativação e reativação de páginas.",
          "Histórico de versões preservado pelo Payload e evolução de schema com atenção à compatibilidade de conteúdo já salvo."
        ]
      },
      {
        "id": "design",
        "title": "Liberdade visual com limites de manutenção",
        "paragraphs": [
          "A apresentação usa tokens semânticos de cor, componentes reutilizáveis e variantes controladas. O editor ajusta a aparência sem inserir CSS arbitrário.",
          "Temas globais e escolhas locais de cor compartilham regras de contraste e fallback. Galerias, carrosséis e navegação documentam tratamento de foco, teclado e preferência por movimento reduzido."
        ]
      },
      {
        "id": "contribution",
        "title": "Minha participação e evolução",
        "paragraphs": [
          "Atuei como principal desenvolvedor da base reutilizável durante o estágio na SMUL, conectando a arquitetura do CMS à experiência de edição e à apresentação das páginas.",
          "A documentação registra validações de composição de páginas, preview, permissões, navegação, mídia e compatibilidade de schemas. O foco deste projeto é a plataforma editorial; sua aplicação ao Meu Imóvel Regular é apresentada em um case separado."
        ]
      }
    ],
    "links": [
      {
        "label": "Aplicação da plataforma: Meu Imóvel Regular",
        "href": "/pt/work/meu-imovel-regular"
      }
    ]
  },
  "cozinha-ai": {
    "sections": [
      {
        "id": "section-1",
        "title": "Contexto e problema",
        "paragraphs": [
          "A dificuldade de aproveitar os ingredientes disponíveis motivou um aplicativo mobile de receitas personalizadas, com preferências e objetivos alimentares. Projeto de 2025 na Fatec Zona Leste."
        ]
      },
      {
        "id": "section-2",
        "title": "Engenharia e backend",
        "items": [
          "Atuação em engenharia de software e desenvolvimento backend em equipe de quatro integrantes.",
          "API REST com Node.js e Express, separando controllers, services e acesso a dados.",
          "Integração com Gemini API em serviço dedicado, com controle de quotas e proteção de credenciais.",
          "Firestore para usuários, histórico e favoritos; Firebase Authentication e validação de tokens nas rotas."
        ]
      },
      {
        "id": "section-3",
        "title": "Escopo e evolução",
        "paragraphs": [
          "O projeto documenta geração de receitas, favoritos, histórico e gerenciamento de contas. CI/CD completo, testes automatizados, Secret Manager e MFA aparecem como melhorias futuras. As contribuições foram realizadas em equipe."
        ]
      }
    ],
    "links": [
      {
        "label": "Backend · GitHub",
        "href": "https://github.com/RafaSantos19/Cozinha.AI-API"
      },
      {
        "label": "Frontend · GitHub",
        "href": "https://github.com/yNakidori/cozinha.IA"
      }
    ]
  },
  "roll-and-play": {
    "sections": [
      {
        "id": "section-1",
        "title": "Contexto e problema",
        "paragraphs": [
          "Ferramentas fragmentadas tornam mais difícil organizar campanhas de RPG, principalmente para iniciantes. A proposta reúne os recursos essenciais para mestres e jogadores. Projeto acadêmico de 2025 em equipe de quatro estudantes."
        ]
      },
      {
        "id": "section-2",
        "title": "Escopo planejado",
        "items": [
          "Salas de RPG com convites e gerenciamento de participantes.",
          "Fichas de personagens, chat e registro de eventos da sessão.",
          "Rolagem de dados virtuais e recursos específicos para o mestre.",
          "React, Node.js, Cloud Firestore e Docker na arquitetura especificada."
        ]
      },
      {
        "id": "section-3",
        "title": "Pesquisa e participação",
        "paragraphs": [
          "Participei da equipe acadêmica responsável pelo projeto. Os documentos registram requisitos, pesquisa de UX, personas e wireframes. Não confirmam a implementação final de todas as funcionalidades nem resultados dos testes de usabilidade."
        ]
      }
    ]
  },
  "miautec": {
    "sections": [
      {
        "id": "section-1",
        "title": "Contexto e problema",
        "paragraphs": [
          "Gatos acolhidos pela comunidade da Fatec Zona Leste precisavam de mais visibilidade e apoio. O projeto acadêmico de 2023 propõe centralizar informações sobre adoção responsável, cuidados e doações."
        ]
      },
      {
        "id": "section-2",
        "title": "Escopo planejado",
        "items": [
          "Perfis de animais com fotos, descrições e contato dos cuidadores.",
          "Conteúdo educativo e orientação para adoção responsável.",
          "Divulgação de centros de adoção, doações por QR Code e newsletter.",
          "Interface responsiva com HTML, CSS e JavaScript."
        ]
      },
      {
        "id": "section-3",
        "title": "Minha participação",
        "paragraphs": [
          "Integrei a equipe de planejamento e documentação: visão do produto, requisitos funcionais e não funcionais e especificação de sete casos de uso. As funcionalidades são apresentadas como escopo planejado."
        ]
      }
    ]
  },
  "estudio-sobrancelhas": {
    "sections": [
      {
        "id": "section-1",
        "title": "Contexto e problema",
        "paragraphs": [
          "Digitalizar o agendamento de serviços estéticos para facilitar a comunicação entre clientes e a profissional. Projeto interdisciplinar de 2023 com cinco desenvolvedores na Fatec Zona Leste."
        ]
      },
      {
        "id": "section-2",
        "title": "Escopo planejado",
        "items": [
          "Perfis de cliente e administrador, catálogo de serviços e consulta de horários.",
          "Reserva, cancelamento e reagendamento conforme regras de negócio.",
          "Pagamento de sinal e confirmação por e-mail previstos no fluxo.",
          "Arquitetura MVC com Node.js e MySQL, e frontend em HTML, CSS e JavaScript."
        ]
      },
      {
        "id": "section-3",
        "title": "Minha participação",
        "paragraphs": [
          "Participei da elaboração em equipe de requisitos, regras de negócio, casos de uso e diagramas de atividades. A documentação não comprova a implementação final nem confirma qual provedor de pagamentos foi utilizado."
        ]
      }
    ]
  },
  "meu-imovel-regular": {
    "sections": [
      {
        "id": "context",
        "title": "Preservar o conteúdo e preparar a continuidade",
        "paragraphs": [
          "Com o portal anterior indisponível, a migração parte do acervo preservado do WordPress: código, dump e uploads. O objetivo é transportar conteúdo e referências para a nova plataforma, mantendo o material editável pela equipe institucional.",
          "Este projeto utiliza a base de CMS que desenvolvi na SMUL. Aqui, o foco é o diagnóstico do legado, a conversão dos dados, a integridade das referências e a operação de importação. A arquitetura editorial da plataforma é detalhada no case do CMS."
        ]
      },
      {
        "id": "migration-mapping",
        "title": "Do legado para conteúdo estruturado",
        "paragraphs": [
          "O levantamento parte da cópia disponível do código, do dump e dos uploads do WordPress. Cada página é mapeada em seções, textos, imagens, documentos e links antes da conversão para os blocos do Payload.",
          "O recorte editorial abrange dez páginas, incluindo Home, Entenda a Lei, Benefícios, Situação do Imóvel, FAQ, Cartilha e modalidades de regularização, além do cabeçalho e do rodapé.",
          "A estratégia preserva conteúdo e ordem de leitura, adaptando a apresentação ao novo catálogo de componentes. Importar orientações e documentos não significa implementar as regras de negócio dos serviços mencionados."
        ]
      },
      {
        "id": "migration-engineering",
        "title": "Importação preparada para repetir e retomar",
        "items": [
          "Simulação sem gravações, validação prévia das fontes e relatórios por página para identificar pendências antes de aplicar a carga.",
          "Importação em duas passadas: primeiro mídias e páginas em rascunho; depois referências entre páginas e configurações do cabeçalho e rodapé.",
          "Manifesto e checkpoints relacionam origem e destino, permitem retomada e evitam duplicar mídias ou criar revisões desnecessárias em uma reexecução intacta.",
          "Conflitos após edição manual ou publicação interrompem a operação para não sobrescrever conteúdo.",
          "Links de páginas do domínio antigo são convertidos para destinos locais; PDFs e manuais são associados à biblioteca de mídia, e referências sem correspondência aparecem no relatório."
        ]
      },
      {
        "id": "migration-validation",
        "title": "O que foi validado e o que vem depois",
        "paragraphs": [
          "O relatório de integração em PostgreSQL temporário registra dez páginas importadas como rascunho. No lote completo, com cabeçalho e rodapé, foram associadas 57 mídias; a segunda execução preservou revisões e contagens. A validação também cobriu conflitos e conversão de links do domínio legado.",
          "Esses números descrevem o cenário de teste, não uma publicação em produção. A revisão visual e institucional, a conferência dos serviços externos e a liberação do conteúdo continuam como etapas posteriores."
        ]
      }
    ],
    "links": [
      {
        "label": "Conheça a plataforma CMS institucional",
        "href": "/pt/work/smul-cms"
      }
    ]
  }
} satisfies ProjectCaseTranslations;
