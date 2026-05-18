import type { AutomationStatus, RiskLevel } from "@/types/automation";

const statusStyles: Record<AutomationStatus, string> = {
  ativa: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  pausada: "border-slate-400/30 bg-slate-400/10 text-slate-200",
  erro: "border-rose-400/30 bg-rose-400/10 text-rose-200",
  "em teste": "border-amber-400/30 bg-amber-400/10 text-amber-200"
};

const riskStyles: Record<RiskLevel, string> = {
  baixo: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  médio: "border-amber-400/30 bg-amber-400/10 text-amber-200",
  alto: "border-rose-400/30 bg-rose-400/10 text-rose-200"
};

type Props = {
  label: AutomationStatus | RiskLevel;
  variant?: "status" | "risk";
};

export function StatusBadge({ label, variant = "status" }: Props) {
  const styles =
    variant === "risk"
      ? riskStyles[label as RiskLevel]
      : statusStyles[label as AutomationStatus];

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${styles}`}
    >
      {label}
    </span>
  );
}
