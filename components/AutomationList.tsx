"use client";

import {
  automationStatuses,
  type Automation,
  type AutomationStatus
} from "@/types/automation";
import { StatusBadge } from "./StatusBadge";

type Props = {
  automations: Automation[];
  selectedId: string | null;
  onSelect: (automation: Automation) => void;
  onEdit: (automation: Automation) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: AutomationStatus) => void;
  onGenerateLog: (automation: Automation) => void;
};

export function AutomationList({
  automations,
  selectedId,
  onSelect,
  onEdit,
  onDelete,
  onStatusChange,
  onGenerateLog
}: Props) {
  if (automations.length === 0) {
    return (
      <section className="rounded-lg border border-line bg-panel/80 p-8 text-center">
        <h2 className="text-lg font-semibold text-white">Nenhuma automação encontrada</h2>
        <p className="mt-2 text-sm text-slate-400">
          Ajuste os filtros ou cadastre uma nova automação para iniciar o painel.
        </p>
      </section>
    );
  }

  return (
    <section className="grid gap-3 lg:grid-cols-2">
      {automations.map((automation) => (
        <article
          key={automation.id}
          className={`rounded-lg border bg-panel/80 p-4 transition ${
            selectedId === automation.id
              ? "border-teal-300/70 shadow-glow"
              : "border-line hover:border-slate-500/50"
          }`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold text-white">{automation.name}</h3>
                <StatusBadge label={automation.status} />
              </div>
              <p className="mt-2 text-sm text-slate-300">{automation.objective}</p>
            </div>
            <select
              aria-label="Alterar status"
              value={automation.status}
              onChange={(event) =>
                onStatusChange(automation.id, event.target.value as AutomationStatus)
              }
              className="rounded-md border border-line bg-[#0b1020] px-2 py-1.5 text-xs text-white outline-none"
            >
              {automationStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <Info label="Área" value={automation.area} />
            <Info label="Ferramenta" value={automation.tool} />
            <Info label="Gatilho" value={automation.trigger} />
            <Info label="Responsável" value={automation.owner} />
            <Info
              label="Última execução"
              value={automation.lastExecutionAt ? formatDate(automation.lastExecutionAt) : "Sem registro"}
            />
            <Info label="Frequência" value={automation.frequency} />
          </dl>

          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => onSelect(automation)} className={secondaryButton}>
              Ver detalhes
            </button>
            <button onClick={() => onGenerateLog(automation)} className={secondaryButton}>
              Gerar log simulado
            </button>
            <button onClick={() => onEdit(automation)} className={secondaryButton}>
              Editar
            </button>
            <button
              onClick={() => onDelete(automation.id)}
              className="rounded-md border border-rose-400/30 px-3 py-2 text-sm font-medium text-rose-200 transition hover:bg-rose-400/10"
            >
              Excluir
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}

const secondaryButton =
  "rounded-md border border-line px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-teal-300/60 hover:text-white";

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">{label}</dt>
      <dd className="mt-1 text-slate-200">{value}</dd>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}
