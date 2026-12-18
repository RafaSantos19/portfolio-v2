# Leaf.ON — Monitoramento ambiental e irrigação inteligente

**Categoria:** IoT · Desenvolvimento multiplataforma · Back-end  
**Ano:** 2026  
**Contexto:** Projeto interdisciplinar — 6º semestre de Desenvolvimento de Software Multiplataforma, Fatec Zona Leste.  
**Equipe:** Rafael Ferreira dos Santos e Miguel Gomes de Lima Coyado Vieira.  
**Vídeo:**

## Descrição curta

Sistema integrado de monitoramento ambiental e irrigação inteligente para hortas urbanas e cultivo doméstico, conectando sensores IoT a aplicações Web, Mobile e Desktop por meio de uma API REST e comunicação MQTT.

## Problema e solução

A dificuldade de acompanhar continuamente as condições de cultivo e a imprecisão da irrigação manual podem comprometer a saúde das plantas. O Leaf.ON centraliza a coleta de dados ambientais, o acompanhamento de medições e o acionamento da irrigação em uma solução acessível de hardware e software.

## Principais funcionalidades

- Monitoramento ambiental com telemetria de sensores via MQTT e visualização em tempo real.
- Consulta ao histórico de leituras ambientais.
- Irrigação manual e automática baseada em limites de umidade.
- Autenticação de usuários com JWT.
- Aplicações Web, Android e Desktop integradas ao backend.

O escopo também prevê configuração do SmartPot, rotinas programadas de irrigação, histórico de eventos, alertas de umidade e monitoramento da conectividade do dispositivo.

## Stack tecnológica

- **Back-end:** Kotlin, Spring Boot, API REST e JWT.
- **Front-end:** Kotlin Multiplatform; Jetpack Compose, Ktor Client, Coroutines e Flow previstos na especificação.
- **IoT:** Arduino/ESP32, C++ (previsto), sensores ambientais, atuadores e protocolo MQTT.
- **Banco de dados:** persistência estruturada; PostgreSQL e MongoDB aparecem como alternativas na documentação.
- **Ferramentas:** Git, GitHub, Figma e Draw.io, conforme especificação do projeto.

## Arquitetura e diferenciais técnicos

- Arquitetura em camadas (Controller, Service e Repository), com separação das responsabilidades.
- Comunicação assíncrona via broker MQTT para recebimento de telemetria e envio de comandos de irrigação.
- Integração bidirecional entre software e hardware: sensores enviam dados ao backend e o backend aciona o dispositivo.
- Compartilhamento de lógica entre plataformas como objetivo da adoção de Kotlin Multiplatform.
- Requisitos de segurança e confiabilidade incluem isolamento de dados por usuário, hash de senhas, reconexão MQTT, validação de payloads e paginação de históricos.

## Resultado

Segundo a conclusão da documentação, a equipe entregou um sistema funcional integrado em ambiente controlado, com backend operacional, aplicações executáveis, dispositivo IoT funcional, histórico de leituras e irrigação manual e automática. O documento relata testes funcionais e de integração, sem apresentar resultados quantitativos.

## Minha participação

Integrante da equipe de desenvolvimento do projeto, composta por dois estudantes.

## Links

<!-- Adicione aqui links de documentação, repositórios, demonstrações e outras referências. -->

<!-- Revisão antes de publicar: a documentação não individualiza as responsabilidades de Rafael, não confirma qual banco foi adotado nem fornece links de repositórios específicos. A regressão linear aparece como objetivo, mas sua implementação não é confirmada na conclusão. A seção de evidências de testes não está preenchida. Não apresentar esses itens como entregas comprovadas sem validação adicional. -->
