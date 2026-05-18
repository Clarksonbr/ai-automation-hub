# AI Workflow

Este documento descreve como a IA foi usada no planejamento, desenvolvimento e validação do AI Automation Hub.

## Uso da IA no planejamento

A IA foi usada para estruturar o escopo do MVP, organizar as funcionalidades em fases pequenas e definir uma arquitetura simples para um produto publicável. A decisão principal foi manter o projeto como frontend-only na primeira versão, evitando complexidade desnecessária.

## Uso da IA no desenvolvimento

A IA apoiou a criação da estrutura Next.js, tipos TypeScript, componentes de interface, funções de persistência, geração de logs simulados e análise mock. O código foi organizado para ser legível em entrevista e fácil de evoluir.

## Como a IA mock funciona

A função de IA mock está isolada em `lib/mock-ai.ts`. Ela recebe uma automação e seus logs, calcula um nível de risco simples e retorna:

- resumo da automação;
- análise de risco;
- sugestão de melhoria;
- possível causa de erro;
- próxima ação recomendada.

Essa lógica não usa API externa. Ela simula o formato de uma futura resposta de IA real.

## Validação manual

Os principais fluxos previstos para validação manual são:

- cadastro de automação;
- edição de automação;
- exclusão de automação;
- filtros;
- alteração rápida de status;
- geração de logs simulados;
- atualização do checklist;
- persistência após recarregar a página;
- visualização em mobile.

Além da validação com IA, a decisão final sobre escopo, linguagem da interface, simulações e prontidão para publicação permanece humana.

## Decisões humanas

As decisões humanas do MVP foram:

- manter escopo pequeno e publicável;
- não usar banco de dados na primeira versão;
- não usar OpenAI API real;
- não integrar n8n real neste momento;
- usar simulações claras e bem documentadas;
- priorizar uma interface profissional de micro SaaS operacional.

## Motivo de usar localStorage no MVP

O `localStorage` permite entregar uma primeira versão funcional sem backend, autenticação ou banco de dados. Para um projeto de portfólio, isso demonstra domínio de estado, persistência no navegador, restauração após recarregar a página e cuidado com SSR, mantendo o tempo de entrega baixo.

## Motivo de simular webhooks e logs

Webhooks e logs foram simulados para demonstrar o fluxo operacional sem depender de serviços externos. Essa abordagem permite apresentar a lógica do produto, documentar hipóteses técnicas e preparar a arquitetura para integrações reais futuras.

## Próximos passos técnicos

- Conectar automações reais via n8n ou Make.
- Criar endpoints com Next.js Route Handlers.
- Salvar dados em Supabase.
- Substituir IA mock por OpenAI API.
- Criar autenticação e permissões por usuário.
- Implementar logs reais com payload, status code e tempo de resposta.
