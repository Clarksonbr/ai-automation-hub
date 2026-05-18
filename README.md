# AI Automation Hub

Central de automações para pequenas empresas documentarem, acompanharem e testarem fluxos internos com apoio de IA simulada.

## Descrição

O AI Automation Hub é um MVP de portfólio criado para demonstrar organização de processos, automações, documentação técnica, webhooks simulados, logs operacionais e análise estruturada por IA mock.

O projeto foi construído para ser simples, funcional e publicável, mantendo uma arquitetura preparada para futuras integrações com n8n, APIs reais, banco de dados e provedores de IA.

## Problema que resolve

Pequenas empresas frequentemente criam automações internas sem uma central clara para registrar objetivo, responsável, status, gatilho, ação principal, logs e validações. Este MVP organiza essas informações em uma interface operacional, facilitando acompanhamento, testes e documentação.

## Funcionalidades

- Landing/Hero explicando o contexto do MVP.
- Dashboard com métricas operacionais.
- Cadastro, edição e exclusão de automações.
- Alteração rápida de status.
- Filtros por status, área, ferramenta e busca textual.
- Lista responsiva de automações.
- Logs simulados por automação.
- Checklist de testes por automação.
- IA mock para resumo, risco, melhoria, causa provável de erro e próxima ação.
- Persistência com `localStorage`.
- Tratamento seguro para SSR e dados inválidos.

## Stack

- Next.js
- TypeScript
- Tailwind CSS
- localStorage
- Vercel

## Como rodar localmente

```bash
npm install
npm run dev
```

Depois acesse:

```text
http://localhost:3000
```

## Scripts

```bash
npm run lint
npm run build
npm run start
```

## Status do projeto

MVP funcional revisado, pronto para publicação no GitHub e deploy na Vercel.

## IA mock, webhooks simulados e logs simulados

A IA desta versão é uma simulação estruturada localizada em `lib/mock-ai.ts`. Ela analisa os dados da automação, checklist e logs para gerar resumo, risco, sugestão de melhoria, possível causa de erro e próxima ação recomendada.

Os webhooks são campos documentais usados para simular endpoints futuros. Nenhuma chamada externa real é realizada nesta versão.

Os logs são gerados por `lib/mock-logs.ts` e salvos no `localStorage`, simulando execuções bem-sucedidas, falhas de webhook, timeout, dados inválidos e testes operacionais. A persistência possui validação básica para evitar quebra caso existam dados inválidos no navegador.

## Próximos passos

- Integrar com n8n ou Make para execuções reais.
- Substituir IA mock por OpenAI API.
- Persistir dados com Supabase ou outro banco.
- Adicionar autenticação.
- Criar histórico avançado por automação.
- Adicionar exportação de documentação técnica.

## Portfólio principal

[Portfólio Victor Giovani](https://victor-giovani-portfolio.vercel.app/)

## Deploy

Link do deploy:

```text
A preencher após publicação na Vercel.
```

## GitHub

Repositório público:

```text
A preencher após criação do repositório.
```
