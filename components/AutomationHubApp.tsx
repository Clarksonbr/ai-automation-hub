"use client";

import { useEffect, useMemo, useState } from "react";
import { AutomationDashboard } from "@/components/AutomationDashboard";
import { AutomationDetails } from "@/components/AutomationDetails";
import { AutomationForm } from "@/components/AutomationForm";
import { AutomationList } from "@/components/AutomationList";
import { FiltersBar } from "@/components/FiltersBar";
import { generateInitialLogs, generateSimulatedLog } from "@/lib/mock-logs";
import { seedAutomations } from "@/lib/seed-data";
import {
  loadAutomations,
  loadLogs,
  saveAutomations,
  saveLogs
} from "@/lib/storage";
import type {
  Automation,
  AutomationChecklist,
  AutomationFilters,
  AutomationLog,
  AutomationStatus
} from "@/types/automation";

const initialFilters: AutomationFilters = {
  search: "",
  status: "todos",
  area: "todas",
  tool: "todas"
};

export function AutomationHubApp() {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [logs, setLogs] = useState<AutomationLog[]>([]);
  const [filters, setFilters] = useState<AutomationFilters>(initialFilters);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingAutomation, setEditingAutomation] = useState<Automation | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const storedAutomations = loadAutomations(seedAutomations);
    const storedLogs = loadLogs(generateInitialLogs(storedAutomations));

    setAutomations(storedAutomations);
    setLogs(storedLogs);
    setSelectedId(storedAutomations[0]?.id ?? null);
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (isReady) {
      saveAutomations(automations);
    }
  }, [automations, isReady]);

  useEffect(() => {
    if (isReady) {
      saveLogs(logs);
    }
  }, [logs, isReady]);

  const filteredAutomations = useMemo(() => {
    return automations.filter((automation) => {
      const search = filters.search.trim().toLowerCase();
      const matchesSearch =
        search.length === 0 ||
        [automation.name, automation.objective, automation.trigger]
          .join(" ")
          .toLowerCase()
          .includes(search);

      const matchesStatus =
        filters.status === "todos" || automation.status === filters.status;
      const matchesArea = filters.area === "todas" || automation.area === filters.area;
      const matchesTool = filters.tool === "todas" || automation.tool === filters.tool;

      return matchesSearch && matchesStatus && matchesArea && matchesTool;
    });
  }, [automations, filters]);

  const selectedAutomation =
    automations.find((automation) => automation.id === selectedId) ?? null;

  function handleSubmit(
    data: Omit<
      Automation,
      "id" | "checklist" | "lastExecutionAt" | "createdAt" | "updatedAt"
    >
  ) {
    const now = new Date().toISOString();

    if (editingAutomation) {
      const updated = automations.map((automation) =>
        automation.id === editingAutomation.id
          ? {
              ...automation,
              ...data,
              updatedAt: now
            }
          : automation
      );

      setAutomations(updated);
      setEditingAutomation(null);
      setSelectedId(editingAutomation.id);
      return;
    }

    const newAutomation: Automation = {
      id: `auto-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      ...data,
      checklist: {
        triggerTested: false,
        inputChecked: false,
        actionValidated: false,
        errorHandled: false,
        documentationReviewed: false
      },
      lastExecutionAt: null,
      createdAt: now,
      updatedAt: now
    };

    setAutomations((current) => [newAutomation, ...current]);
    setSelectedId(newAutomation.id);
  }

  function handleDelete(id: string) {
    const nextAutomations = automations.filter((automation) => automation.id !== id);
    setAutomations(nextAutomations);
    setLogs((current) => current.filter((log) => log.automationId !== id));

    if (selectedId === id) {
      setSelectedId(nextAutomations[0]?.id ?? null);
    }

    if (editingAutomation?.id === id) {
      setEditingAutomation(null);
    }
  }

  function handleStatusChange(id: string, status: AutomationStatus) {
    setAutomations((current) =>
      current.map((automation) =>
        automation.id === id
          ? { ...automation, status, updatedAt: new Date().toISOString() }
          : automation
      )
    );
  }

  function handleGenerateLog(automation: Automation) {
    const log = generateSimulatedLog(automation);

    setLogs((current) => [log, ...current]);
    setAutomations((current) =>
      current.map((item) =>
        item.id === automation.id
          ? {
              ...item,
              lastExecutionAt: log.createdAt,
              updatedAt: log.createdAt
            }
          : item
      )
    );
    setSelectedId(automation.id);
  }

  function handleChecklistChange(
    id: string,
    key: keyof AutomationChecklist,
    value: boolean
  ) {
    setAutomations((current) =>
      current.map((automation) =>
        automation.id === id
          ? {
              ...automation,
              checklist: {
                ...automation.checklist,
                [key]: value
              },
              updatedAt: new Date().toISOString()
            }
          : automation
      )
    );
  }

  return (
    <main className="min-h-screen">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <Hero />
        <AutomationDashboard automations={automations} logs={logs} />

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_25rem]">
          <div className="space-y-5">
            <AutomationForm
              editingAutomation={editingAutomation}
              onSubmit={handleSubmit}
              onCancelEdit={() => setEditingAutomation(null)}
            />
            <FiltersBar filters={filters} onChange={setFilters} />
            <AutomationList
              automations={filteredAutomations}
              selectedId={selectedId}
              onSelect={(automation) => setSelectedId(automation.id)}
              onEdit={(automation) => {
                setEditingAutomation(automation);
                setSelectedId(automation.id);
              }}
              onDelete={handleDelete}
              onStatusChange={handleStatusChange}
              onGenerateLog={handleGenerateLog}
            />
          </div>

          <AutomationDetails
            automation={selectedAutomation}
            logs={logs}
            onChecklistChange={handleChecklistChange}
          />
        </div>
      </section>
    </main>
  );
}

function Hero() {
  return (
    <header className="overflow-hidden rounded-lg border border-line bg-panel/70 p-6 shadow-glow md:p-8">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-200">
            MVP de portfólio | Central de automações
          </p>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold text-white sm:text-5xl">
            AI Automation Hub
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300">
            Central operacional para pequenas empresas documentarem, acompanharem
            e testarem automações internas. Esta versão usa logs simulados,
            webhooks simulados e IA mock para demonstrar o fluxo completo sem
            depender de integrações externas.
          </p>
        </div>
        <div className="rounded-lg border border-line bg-[#080c16] p-4">
          <p className="text-sm leading-6 text-slate-300">
            Simulação estruturada preparada para futura integração com n8n,
            APIs reais, banco de dados e IA real via API.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-200">
            <span className="rounded-full border border-line px-3 py-1">Next.js</span>
            <span className="rounded-full border border-line px-3 py-1">TypeScript</span>
            <span className="rounded-full border border-line px-3 py-1">localStorage</span>
            <span className="rounded-full border border-line px-3 py-1">IA mock</span>
          </div>
        </div>
      </div>
    </header>
  );
}
