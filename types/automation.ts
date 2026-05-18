export type AutomationStatus = "ativa" | "pausada" | "erro" | "em teste";

export type AutomationArea =
  | "marketing"
  | "vendas"
  | "suporte"
  | "financeiro"
  | "operação"
  | "outro";

export type AutomationTool =
  | "n8n"
  | "Make"
  | "Zapier"
  | "API"
  | "script"
  | "webhook"
  | "outro";

export type LogType =
  | "execução bem-sucedida"
  | "falha de webhook"
  | "timeout"
  | "dado inválido"
  | "execução em teste";

export type RiskLevel = "baixo" | "médio" | "alto";

export type AutomationChecklist = {
  triggerTested: boolean;
  inputChecked: boolean;
  actionValidated: boolean;
  errorHandled: boolean;
  documentationReviewed: boolean;
};

export type Automation = {
  id: string;
  name: string;
  area: AutomationArea;
  tool: AutomationTool;
  status: AutomationStatus;
  objective: string;
  trigger: string;
  mainAction: string;
  frequency: string;
  owner: string;
  simulatedWebhook: string;
  technicalNotes: string;
  checklist: AutomationChecklist;
  lastExecutionAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AutomationLog = {
  id: string;
  automationId: string;
  type: LogType;
  message: string;
  detail: string;
  createdAt: string;
};

export type AutomationInsight = {
  summary: string;
  riskLevel: RiskLevel;
  riskAnalysis: string;
  improvementSuggestion: string;
  possibleErrorCause: string;
  recommendedNextAction: string;
};

export type AutomationFilters = {
  search: string;
  status: "todos" | AutomationStatus;
  area: "todas" | AutomationArea;
  tool: "todas" | AutomationTool;
};

export const automationStatuses: AutomationStatus[] = [
  "ativa",
  "pausada",
  "erro",
  "em teste"
];

export const automationAreas: AutomationArea[] = [
  "marketing",
  "vendas",
  "suporte",
  "financeiro",
  "operação",
  "outro"
];

export const automationTools: AutomationTool[] = [
  "n8n",
  "Make",
  "Zapier",
  "API",
  "script",
  "webhook",
  "outro"
];

export const logTypes: LogType[] = [
  "execução bem-sucedida",
  "falha de webhook",
  "timeout",
  "dado inválido",
  "execução em teste"
];

export const checklistLabels: Record<keyof AutomationChecklist, string> = {
  triggerTested: "Gatilho testado",
  inputChecked: "Dados de entrada conferidos",
  actionValidated: "Ação principal validada",
  errorHandled: "Erro tratado",
  documentationReviewed: "Documentação revisada"
};
