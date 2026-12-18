# Meu Imóvel Regular — Migração do portal institucional

**Categoria:** Projeto profissional · Migração de conteúdo · Desenvolvimento full stack  
**Contexto:** Secretaria Municipal de Urbanismo e Licenciamento de São Paulo (SMUL/PMSP)  
**Minha atuação:** Migração de conteúdo e desenvolvimento full stack  
**Vídeo:**

## Descrição curta

Migração do acervo do portal Meu Imóvel Regular, originalmente em WordPress e Live Composer, para a plataforma institucional em Next.js e Payload CMS, com conversão de páginas, mídias, documentos e referências.

## Problema e solução

Com o portal anterior indisponível, a migração parte do código, do dump e dos uploads preservados. O trabalho mapeia o conteúdo legado, adapta as páginas ao catálogo de blocos do CMS e prepara uma importação que possa ser simulada, repetida e retomada sem sobrescrever edições feitas no destino.

## Principais funcionalidades

- Levantamento de dez páginas, incluindo Home, Entenda a Lei, Benefícios, Situação do Imóvel, FAQ, Cartilha e modalidades de regularização, além de cabeçalho e rodapé.
- Conversão de textos, imagens, documentos e links para conteúdo estruturado no Payload CMS.
- Simulação sem gravações, validação das fontes e relatórios por página para orientar a revisão.
- Importação em duas passadas: mídias e páginas em rascunho, depois referências entre páginas e configurações globais.
- Manifesto e checkpoints para relacionar origem e destino, permitir retomada e evitar duplicações em reexecuções.
- Detecção de conflitos quando uma página foi editada ou publicada manualmente no destino.

## Stack tecnológica

- **Aplicação e CMS:** TypeScript, Next.js e Payload CMS.
- **Persistência de validação:** PostgreSQL temporário.
- **Origem:** WordPress, Live Composer, dump e arquivos de upload preservados.

## Arquitetura e diferenciais técnicos

- O mapeamento preserva a ordem de leitura e adapta a apresentação aos blocos da nova plataforma.
- Links do domínio anterior são convertidos para destinos locais; PDFs e manuais são vinculados à biblioteca de mídia.
- Referências sem correspondência ficam explícitas no relatório, em vez de receber destinos presumidos.
- A reexecução intacta preserva contagens e revisões; conflitos interrompem a operação para proteger alterações editoriais.

## Resultado

O relatório de integração em PostgreSQL temporário registra dez páginas importadas como rascunho e 57 mídias associadas no lote completo com cabeçalho e rodapé. A segunda execução preservou revisões e contagens. Também foram validados conflitos e a conversão de links do domínio antigo. Esses números descrevem um cenário de teste, não uma publicação em produção; revisão visual e institucional, conferência de serviços externos e liberação do conteúdo ainda são etapas posteriores.

## Minha participação

Atuei na migração de conteúdo e no desenvolvimento full stack. Este projeto documenta o diagnóstico do legado, a conversão e a operação de importação; a arquitetura editorial da plataforma reutilizada está no projeto do CMS institucional.

## Links

- [Case do Meu Imóvel Regular no portfólio](/pt/work/meu-imovel-regular)
- [Projeto do CMS institucional](../smul-cms/smul-cms-portfolio.md)

<!-- Nota editorial: os números de páginas e mídias são do lote de teste documentado em src/content/projects/README.md. Não apresentá-los como métricas de produção ou como prova de publicação. -->
