import type { Automation, AutomationLog } from "@/types/automation";
import { MetricCard } from "./MetricCard";

type Props = {
  automations: Automation[];
  logs: AutomationLog[];
};

export function AutomationDashboard({ automations, logs }: Props) {
  const total = automations.length;
  const active = automations.filter((item) => item.status === "ativa").length;
  const paused = automations.filter((item) => item.status === "pausada").length;
  const errors = automations.filter((item) => item.status === "erro").length;
  const testing = automations.filter((item) => item.status === "em teste").length;
  const lastLog = [...logs].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )[0];

  return (
    <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-7">
      <MetricCard label="Total de automações" value={total} helper="Documentadas" />
      <MetricCard label="Ativas" value={active} />
      <MetricCard label="Pausadas" value={paused} />
      <MetricCard label="Com erro" value={errors} />
      <MetricCard label="Em teste" value={testing} />
      <MetricCard label="Execuções simuladas" value={logs.length} helper="Logs gerados" />
      <MetricCard
        label="Última execução registrada"
        value={lastLog ? formatDate(lastLog.createdAt) : "Nenhuma"}
      />
    </section>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}
