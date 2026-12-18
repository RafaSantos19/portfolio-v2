# Cozinha.AI — Receitas personalizadas com inteligência artificial

**Categoria:** Aplicativo mobile · Inteligência artificial · Back-end  
**Ano:** 2025  
**Contexto:** Projeto interdisciplinar do 5º semestre — Fatec Zona Leste  
**Minha atuação:** Engenharia de Software e Desenvolvimento Back-end  
**Vídeo:**

## Descrição curta

Aplicativo mobile que utiliza inteligência artificial para gerar receitas personalizadas com base nos ingredientes disponíveis, preferências e objetivos alimentares do usuário, incentivando o consumo consciente e a redução do desperdício de alimentos.

## Problema e solução

A falta de ideias para aproveitar ingredientes disponíveis em casa dificulta o planejamento alimentar e contribui para o desperdício. O Cozinha.AI propõe centralizar recomendações personalizadas em uma experiência mobile, utilizando a API do Google Gemini para gerar sugestões de receitas.

## Principais funcionalidades

- Geração de receitas com IA a partir de ingredientes, preferências e objetivos alimentares.
- Histórico de sugestões e gerenciamento de receitas favoritas.
- Cadastro, login, verificação de e-mail e recuperação de senha.
- Gerenciamento de perfil e preferências pessoais.

## Minha atuação e destaques técnicos

Atuação como engenheiro de software e desenvolvedor back-end em uma equipe de quatro integrantes. O back-end documentado apresenta:

- API REST em Node.js e Express, com separação entre controllers, services e camada de dados.
- Integração com Gemini API por meio de um serviço dedicado, com controle de quotas e proteção da chave de acesso.
- Modelagem NoSQL no Firestore, com dados de usuários, histórico e favoritos organizados por UID.
- Autenticação via Firebase Authentication, validação de tokens JWT e middleware de proteção de rotas.
- Gerenciamento de credenciais por variáveis de ambiente e registro de requisições HTTP com Morgan.
- Análise estática de código com SonarQube Cloud.

## Stack tecnológica

- **Mobile:** React Native
- **Back-end:** JavaScript, Node.js, Express
- **Banco de dados:** Cloud Firestore (NoSQL)
- **Autenticação:** Firebase Authentication, JWT
- **Inteligência artificial:** Google Gemini API
- **Infraestrutura:** Google Cloud Platform
- **Qualidade e ferramentas:** SonarQube Cloud, Morgan, Git, GitHub, Figma, Draw.io

## Indicadores técnicos

Segundo o relatório de segurança do projeto, a análise do SonarQube Cloud registrou 0% de duplicação de código, nota A em manutenibilidade, nenhum problema crítico de segurança identificado e um security hotspot pendente de revisão manual. Não há percentual de cobertura de testes informado.

## Links

- [Repositório back-end](https://github.com/RafaSantos19/Cozinha.AI-API)
- [Repositório front-end](https://github.com/yNakidori/cozinha.IA)

<!-- Nota editorial: as entregas técnicas são atribuídas ao projeto, pois os documentos confirmam a função individual de engenharia de software e back-end, mas não discriminam a autoria de cada implementação. Indicadores são históricos e não foram auditados independentemente. CI/CD completo, testes automatizados, Secret Manager e MFA constam como melhorias futuras, não como entregas concluídas. -->
