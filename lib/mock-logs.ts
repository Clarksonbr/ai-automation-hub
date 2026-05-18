import type { Automation, AutomationLog, LogType } from "@/types/automation";

const messagesByType: Record<LogType, string> = {
  "execução bem-sucedida": "Execução finalizada com sucesso",
  "falha de webhook": "Webhook simulado retornou falha",
  timeout: "Tempo limite atingido durante a execução",
  "dado inválido": "Entrada recebida fora do padrão esperado",
  "execução em teste": "Execução de validação registrada"
};

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function generateSimulatedLog(automation: Automation): AutomationLog {
  const type = pickLogType(automation.status);

  return {
    id: createId("log"),
    automationId: automation.id,
    type,
    message: messagesByType[type],
    detail: buildDetail(type, automation),
    createdAt: new Date().toISOString()
  };
}

export function generateInitialLogs(automations: Automation[]): AutomationLog[] {
  return automations.flatMap((automation) => {
    const firstLog = generateSimulatedLog(automation);
    const secondLog = {
      ...generateSimulatedLog(automation),
      id: createId("log"),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString()
    };

    return [firstLog, secondLog];
  });
}

function pickLogType(status: Automation["status"]): LogType {
  if (status === "erro") {
    return ["falha de webhook", "timeout", "dado inválido"][
      Math.floor(Math.random() * 3)
    ] as LogType;
  }

  if (status === "em teste") {
    return "execução em teste";
  }

  if (status === "pausada") {
    return Math.random() > 0.5 ? "execução em teste" : "execução bem-sucedida";
  }

  return Math.random() > 0.18 ? "execução bem-sucedida" : "timeout";
}

function buildDetail(type: LogType, automation: Automation) {
  const base = `${automation.name} | Gatilho: ${automation.trigger} | Ação: ${automation.mainAction}`;

  const details: Record<LogType, string> = {
    "execução bem-sucedida": `${base}. Dados processados dentro do fluxo esperado.`,
    "falha de webhook": `${base}. O endpoint ${automation.simulatedWebhook || "simulado"} não confirmou o recebimento.`,
    timeout: `${base}. A etapa principal demorou mais que o limite definido para o teste.`,
    "dado inválido": `${base}. O payload continha campos obrigatórios ausentes ou em formato incorreto.`,
    "execução em teste": `${base}. Execução usada para validar comportamento antes de ativar o fluxo.`
  };

  return details[type];
}
