"use client";

import { useEffect, useState } from "react";
import {
  automationAreas,
  automationStatuses,
  automationTools,
  type Automation
} from "@/types/automation";

type FormState = Omit<
  Automation,
  "id" | "checklist" | "lastExecutionAt" | "createdAt" | "updatedAt"
>;

const emptyState: FormState = {
  name: "",
  area: "marketing",
  tool: "n8n",
  status: "em teste",
  objective: "",
  trigger: "",
  mainAction: "",
  frequency: "",
  owner: "",
  simulatedWebhook: "",
  technicalNotes: ""
};

type Props = {
  editingAutomation: Automation | null;
  onSubmit: (data: FormState) => void;
  onCancelEdit: () => void;
};

export function AutomationForm({
  editingAutomation,
  onSubmit,
  onCancelEdit
}: Props) {
  const [form, setForm] = useState<FormState>(emptyState);

  useEffect(() => {
    if (editingAutomation) {
      const {
        name,
        area,
        tool,
        status,
        objective,
        trigger,
        mainAction,
        frequency,
        owner,
        simulatedWebhook,
        technicalNotes
      } = editingAutomation;

      setForm({
        name,
        area,
        tool,
        status,
        objective,
        trigger,
        mainAction,
        frequency,
        owner,
        simulatedWebhook,
        technicalNotes
      });
    }
  }, [editingAutomation]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(form);
    setForm(emptyState);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-line bg-panel/90 p-5 shadow-glow"
    >
      <div className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            {editingAutomation ? "Editar automação" : "Cadastrar automação"}
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Registre objetivo, gatilho, ação principal, responsável e observações técnicas.
          </p>
        </div>
        {editingAutomation ? (
          <button
            type="button"
            onClick={() => {
              setForm(emptyState);
              onCancelEdit();
            }}
            className="rounded-md border border-line px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-300/60"
          >
            Cancelar edição
          </button>
        ) : null}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <Field label="Nome da automação">
          <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className={inputClass} placeholder="Ex.: Triagem de leads do site" />
        </Field>
        <Field label="Responsável">
          <input required value={form.owner} onChange={(event) => setForm({ ...form, owner: event.target.value })} className={inputClass} placeholder="Ex.: Marketing, Suporte ou Victor Giovani" />
        </Field>
        <Field label="Área">
          <select value={form.area} onChange={(event) => setForm({ ...form, area: event.target.value as FormState["area"] })} className={inputClass}>
            {automationAreas.map((area) => <option key={area} value={area}>{area}</option>)}
          </select>
        </Field>
        <Field label="Ferramenta">
          <select value={form.tool} onChange={(event) => setForm({ ...form, tool: event.target.value as FormState["tool"] })} className={inputClass}>
            {automationTools.map((tool) => <option key={tool} value={tool}>{tool}</option>)}
          </select>
        </Field>
        <Field label="Status">
          <select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as FormState["status"] })} className={inputClass}>
            {automationStatuses.map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </Field>
        <Field label="Frequência">
          <input required value={form.frequency} onChange={(event) => setForm({ ...form, frequency: event.target.value })} className={inputClass} placeholder="Ex.: diária, em tempo real, semanal" />
        </Field>
        <Field label="Gatilho">
          <input required value={form.trigger} onChange={(event) => setForm({ ...form, trigger: event.target.value })} className={inputClass} placeholder="Ex.: Novo formulário enviado" />
        </Field>
        <Field label="Ação principal">
          <input required value={form.mainAction} onChange={(event) => setForm({ ...form, mainAction: event.target.value })} className={inputClass} placeholder="Ex.: Classificar dados e enviar alerta" />
        </Field>
        <Field label="Webhook simulado">
          <input value={form.simulatedWebhook} onChange={(event) => setForm({ ...form, simulatedWebhook: event.target.value })} className={inputClass} placeholder="https://webhook.site/exemplo" />
        </Field>
        <Field label="Objetivo da automação">
          <textarea required value={form.objective} onChange={(event) => setForm({ ...form, objective: event.target.value })} className={`${inputClass} min-h-24 resize-none`} placeholder="Explique o resultado esperado para o negócio." />
        </Field>
        <Field label="Observações técnicas">
          <textarea value={form.technicalNotes} onChange={(event) => setForm({ ...form, technicalNotes: event.target.value })} className={`${inputClass} min-h-24 resize-none`} placeholder="Documente payload esperado, regra de erro, dependências ou hipóteses futuras." />
        </Field>
      </div>

      <button
        type="submit"
        className="mt-4 rounded-md bg-teal-300 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-200"
      >
        {editingAutomation ? "Salvar alterações" : "Adicionar automação"}
      </button>
    </form>
  );
}

const inputClass =
  "w-full rounded-md border border-line bg-[#0b1020] px-3 py-2 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-teal-300/70";

function Field({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-slate-300">
      <span className="mb-1.5 block">{label}</span>
      {children}
    </label>
  );
}
