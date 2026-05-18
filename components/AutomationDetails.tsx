"use client";

import { generateAutomationInsight } from "@/lib/mock-ai";
import {
  checklistLabels,
  type Automation,
  type AutomationChecklist,
  type AutomationLog,
  type LogType
} from "@/types/automation";
import { StatusBadge } from "./StatusBadge";

type Props = {
  automation: Automation | null;
  logs: AutomationLog[];
  onChecklistChange: (
    id: string,
    key: keyof AutomationChecklist,
    value: boolean
  ) => void;
};

export function AutomationDetails({
  automation,
  logs,
  onChecklistChange
}: Props) {
  if (!automation) {
    return (
      <aside className="rounded-lg border border-line bg-panel/80 p-5">
        <h2 className="text-lg font-semibold text-white">Detalhes operacionais</h2>
        <p className="mt-2 text-sm text-slate-400">
          Selecione uma automação para visualizar logs, checklist de testes e análise por IA mock.
        </p>
      </aside>
    );
  }

  const automationLogs = logs
    .filter((log) => log.automationId === automation.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const insight = generateAutomationInsight(automation, automationLogs);

  return (
    <aside className="space-y-4">
      <section className="rounded-lg border border-line bg-panel/90 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">{automation.name}</h2>
            <p className="mt-1 text-sm text-slate-400">{automation.objective}</p>
          </div>
          <StatusBadge label={automation.status} />
        </div>
        <div className="mt-4 grid gap-3 text-sm">
          <Info label="Webhook simulado" value={automation.simulatedWebhook || "Não informado"} />
          <Info label="Observações técnicas" value={automation.technicalNotes || "Sem observações registradas"} />
        </div>
      </section>

      <section className="rounded-lg border border-line bg-panel/90 p-5">
        <h3 className="text-base font-semibold text-white">IA mock</h3>
        <p className="mt-1 text-xs text-slate-500">
          Simulação estruturada preparada para futura integração com API real.
        </p>
        <div className="mt-4 space-y-3 text-sm text-slate-300">
          <Info label="Resumo" value={insight.summary} />
          <div>
            <span className="mb-2 block text-xs uppercase tracking-[0.14em] text-slate-500">
              Nível de risco
            </span>
            <StatusBadge label={insight.riskLevel} variant="risk" />
          </div>
          <Info label="Análise de risco" value={insight.riskAnalysis} />
          <Info label="Sugestão de melhoria" value={insight.improvementSuggestion} />
          <Info label="Possível causa de erro" value={insight.possibleErrorCause} />
          <Info label="Próxima ação recomendada" value={insight.recommendedNextAction} />
        </div>
      </section>

      <section className="rounded-lg border border-line bg-panel/90 p-5">
        <h3 className="text-base font-semibold text-white">Checklist de testes</h3>
        <div className="mt-4 space-y-3">
          {(Object.keys(checklistLabels) as Array<keyof AutomationChecklist>).map((key) => (
            <label
              key={key}
              className="flex items-center gap-3 rounded-md border border-line bg-white/[0.03] px-3 py-2 text-sm text-slate-200"
            >
              <input
                type="checkbox"
                checked={automation.checklist[key]}
                onChange={(event) =>
                  onChecklistChange(automation.id, key, event.target.checked)
                }
                className="h-4 w-4 accent-teal-300"
              />
              {checklistLabels[key]}
            </label>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-line bg-panel/90 p-5">
        <h3 className="text-base font-semibold text-white">Logs simulados</h3>
        <div className="scrollbar-soft mt-4 max-h-[28rem] space-y-3 overflow-auto pr-1">
          {automationLogs.length === 0 ? (
            <p className="text-sm text-slate-400">Nenhum log registrado para esta automação.</p>
          ) : (
            automationLogs.map((log) => (
              <article key={log.id} className="rounded-md border border-line bg-[#080c16] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-sm text-white">{log.message}</strong>
                  <span className="text-xs text-slate-500">{formatDate(log.createdAt)}</span>
                </div>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-200">
                  {log.type} | Status: {getLogStatus(log.type)}
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{log.detail}</p>
              </article>
            ))
          )}
        </div>
      </section>
    </aside>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="block text-xs uppercase tracking-[0.14em] text-slate-500">
        {label}
      </span>
      <p className="mt-1 leading-6 text-slate-300">{value}</p>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(new Date(value));
}

function getLogStatus(type: LogType) {
  if (type === "execução bem-sucedida") {
    return "sucesso";
  }

  if (type === "execução em teste") {
    return "teste";
  }

  return "atenção";
}
