import type { Automation } from "@/types/automation";

const now = new Date().toISOString();

export const seedAutomations: Automation[] = [
  {
    id: "auto-leads-marketing",
    name: "Triagem de Leads do Site",
    area: "marketing",
    tool: "webhook",
    status: "ativa",
    objective: "Organizar novos leads recebidos pelo formulário do site",
    trigger: "Novo formulário enviado",
    mainAction: "Classificar lead e enviar alerta para vendas",
    frequency: "Em tempo real",
    owner: "Victor Giovani",
    simulatedWebhook: "https://webhook.site/lead-triagem-demo",
    technicalNotes: "Payload esperado: nome, e-mail, interesse e origem da campanha.",
    checklist: {
      triggerTested: true,
      inputChecked: true,
      actionValidated: true,
      errorHandled: true,
      documentationReviewed: true
    },
    lastExecutionAt: now,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "auto-cobranca-financeiro",
    name: "Aviso de Cobrança Preventiva",
    area: "financeiro",
    tool: "n8n",
    status: "em teste",
    objective: "Enviar lembretes antes do vencimento de faturas",
    trigger: "Fatura a vencer em três dias",
    mainAction: "Enviar mensagem personalizada para o cliente",
    frequency: "Diária",
    owner: "Financeiro",
    simulatedWebhook: "https://webhook.site/cobranca-demo",
    technicalNotes: "Fluxo preparado para futura leitura de uma API financeira.",
    checklist: {
      triggerTested: true,
      inputChecked: true,
      actionValidated: false,
      errorHandled: false,
      documentationReviewed: true
    },
    lastExecutionAt: now,
    createdAt: now,
    updatedAt: now
  },
  {
    id: "auto-suporte-erros",
    name: "Resumo de Falhas de Suporte",
    area: "suporte",
    tool: "API",
    status: "erro",
    objective: "Agrupar tickets com falhas recorrentes para análise operacional",
    trigger: "Ticket marcado como incidente",
    mainAction: "Gerar resumo técnico e abrir tarefa de revisão",
    frequency: "A cada hora",
    owner: "Suporte",
    simulatedWebhook: "https://webhook.site/suporte-falhas-demo",
    technicalNotes: "Simula uma futura integração com help desk e IA real.",
    checklist: {
      triggerTested: true,
      inputChecked: false,
      actionValidated: false,
      errorHandled: false,
      documentationReviewed: true
    },
    lastExecutionAt: now,
    createdAt: now,
    updatedAt: now
  }
];
