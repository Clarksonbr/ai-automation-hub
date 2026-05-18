import type {
  Automation,
  AutomationInsight,
  AutomationLog,
  RiskLevel
} from "@/types/automation";

export function generateAutomationInsight(
  automation: Automation,
  logs: AutomationLog[]
): AutomationInsight {
  const recentError = logs.find((log) =>
    ["falha de webhook", "timeout", "dado inválido"].includes(log.type)
  );
  const completedChecklistItems = Object.values(automation.checklist).filter(Boolean).length;
  const riskLevel = calculateRiskLevel(automation, recentError, completedChecklistItems);

  return {
    summary: `${automation.name} automatiza ${automation.objective.toLowerCase()} a partir do gatilho "${automation.trigger}", usando ${automation.tool} para executar "${automation.mainAction}".`,
    riskLevel,
    riskAnalysis: buildRiskAnalysis(riskLevel, automation, completedChecklistItems),
    improvementSuggestion: buildImprovementSuggestion(automation, completedChecklistItems),
    possibleErrorCause:
      automation.status === "erro"
        ? recentError?.detail ||
          "A automação está marcada com erro, mas ainda não possui log técnico suficiente para apontar uma causa provável."
        : "Nenhuma causa crítica identificada no estado atual. Continue monitorando os próximos logs simulados.",
    recommendedNextAction: buildRecommendedNextAction(automation, riskLevel)
  };
}

function calculateRiskLevel(
  automation: Automation,
  recentError: AutomationLog | undefined,
  completedChecklistItems: number
): RiskLevel {
  if (automation.status === "erro" || recentError) {
    return "alto";
  }

  if (automation.status === "em teste" || completedChecklistItems < 3) {
    return "médio";
  }

  return "baixo";
}

function buildRiskAnalysis(
  riskLevel: RiskLevel,
  automation: Automation,
  completedChecklistItems: number
) {
  if (riskLevel === "alto") {
    return `Risco alto porque a automação depende de ${automation.tool} e apresenta erro ou log recente de falha. Priorize validação de payload, endpoint e tratamento de exceções.`;
  }

  if (riskLevel === "médio") {
    return `Risco médio porque a automação ainda está em validação ou possui apenas ${completedChecklistItems}/5 itens do checklist concluídos.`;
  }

  return "Risco baixo para o MVP: checklist avançado e sem falhas recentes nos logs simulados.";
}

function buildImprovementSuggestion(
  automation: Automation,
  completedChecklistItems: number
) {
  if (completedChecklistItems < 5) {
    return "Concluir o checklist técnico antes de considerar a automação pronta para operação assistida.";
  }

  if (!automation.technicalNotes.trim()) {
    return "Adicionar observações técnicas com campos esperados, comportamento em erro e critérios de sucesso.";
  }

  return "Criar uma etapa futura de integração com API real, mantendo logs estruturados e monitoramento por status.";
}

function buildRecommendedNextAction(automation: Automation, riskLevel: RiskLevel) {
  if (automation.status === "erro") {
    return "Gerar novo log de teste, revisar o webhook simulado e documentar a hipótese de correção.";
  }

  if (riskLevel === "médio") {
    return "Finalizar checklist, executar teste manual e validar se o status pode mudar para ativa.";
  }

  return "Manter monitoramento, revisar documentação periodicamente e preparar integração real quando houver backend.";
}
