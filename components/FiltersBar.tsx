import {
  automationAreas,
  automationStatuses,
  automationTools,
  type AutomationFilters
} from "@/types/automation";

type Props = {
  filters: AutomationFilters;
  onChange: (filters: AutomationFilters) => void;
};

export function FiltersBar({ filters, onChange }: Props) {
  return (
    <section className="grid gap-3 rounded-lg border border-line bg-panel/80 p-4 md:grid-cols-4">
      <input
        className="rounded-md border border-line bg-white/[0.05] px-3 py-2 text-sm text-white outline-none transition focus:border-teal-300/70"
        placeholder="Buscar por nome, objetivo ou gatilho"
        value={filters.search}
        onChange={(event) => onChange({ ...filters, search: event.target.value })}
      />
      <select
        className="rounded-md border border-line bg-[#0b1020] px-3 py-2 text-sm text-white outline-none transition focus:border-teal-300/70"
        value={filters.status}
        onChange={(event) =>
          onChange({ ...filters, status: event.target.value as AutomationFilters["status"] })
        }
      >
        <option value="todos">Todos os status</option>
        {automationStatuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>
      <select
        className="rounded-md border border-line bg-[#0b1020] px-3 py-2 text-sm text-white outline-none transition focus:border-teal-300/70"
        value={filters.area}
        onChange={(event) =>
          onChange({ ...filters, area: event.target.value as AutomationFilters["area"] })
        }
      >
        <option value="todas">Todas as áreas</option>
        {automationAreas.map((area) => (
          <option key={area} value={area}>
            {area}
          </option>
        ))}
      </select>
      <select
        className="rounded-md border border-line bg-[#0b1020] px-3 py-2 text-sm text-white outline-none transition focus:border-teal-300/70"
        value={filters.tool}
        onChange={(event) =>
          onChange({ ...filters, tool: event.target.value as AutomationFilters["tool"] })
        }
      >
        <option value="todas">Todas as ferramentas</option>
        {automationTools.map((tool) => (
          <option key={tool} value={tool}>
            {tool}
          </option>
        ))}
      </select>
    </section>
  );
}
