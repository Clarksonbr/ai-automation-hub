import {
  automationAreas,
  automationStatuses,
  automationTools,
  logTypes,
  type Automation,
  type AutomationChecklist,
  type AutomationLog
} from "@/types/automation";

const AUTOMATIONS_KEY = "ai-automation-hub:automations";
const LOGS_KEY = "ai-automation-hub:logs";

type StoredPayload<T> = {
  version: 1;
  data: T;
};

const isBrowser = () => typeof window !== "undefined";

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }

    const parsed = JSON.parse(raw) as Partial<StoredPayload<T>>;
    if (parsed.version !== 1 || !Array.isArray(parsed.data)) {
      return fallback;
    }

    return parsed.data as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, data: T) {
  if (!isBrowser()) {
    return;
  }

  const payload: StoredPayload<T> = {
    version: 1,
    data
  };

  window.localStorage.setItem(key, JSON.stringify(payload));
}

export function loadAutomations(fallback: Automation[]) {
  const stored = readJson<Automation[]>(AUTOMATIONS_KEY, fallback);
  return stored.every(isValidAutomation) ? stored : fallback;
}

export function saveAutomations(automations: Automation[]) {
  writeJson(AUTOMATIONS_KEY, automations);
}

export function loadLogs(fallback: AutomationLog[]) {
  const stored = readJson<AutomationLog[]>(LOGS_KEY, fallback);
  return stored.every(isValidLog) ? stored : fallback;
}

export function saveLogs(logs: AutomationLog[]) {
  writeJson(LOGS_KEY, logs);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isValidChecklist(value: unknown): value is AutomationChecklist {
  return (
    isRecord(value) &&
    typeof value.triggerTested === "boolean" &&
    typeof value.inputChecked === "boolean" &&
    typeof value.actionValidated === "boolean" &&
    typeof value.errorHandled === "boolean" &&
    typeof value.documentationReviewed === "boolean"
  );
}

function isValidAutomation(value: unknown): value is Automation {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isString(value.id) &&
    isString(value.name) &&
    automationAreas.includes(value.area as Automation["area"]) &&
    automationTools.includes(value.tool as Automation["tool"]) &&
    automationStatuses.includes(value.status as Automation["status"]) &&
    isString(value.objective) &&
    isString(value.trigger) &&
    isString(value.mainAction) &&
    isString(value.frequency) &&
    isString(value.owner) &&
    isString(value.simulatedWebhook) &&
    isString(value.technicalNotes) &&
    isValidChecklist(value.checklist) &&
    (value.lastExecutionAt === null || isString(value.lastExecutionAt)) &&
    isString(value.createdAt) &&
    isString(value.updatedAt)
  );
}

function isValidLog(value: unknown): value is AutomationLog {
  if (!isRecord(value)) {
    return false;
  }

  return (
    isString(value.id) &&
    isString(value.automationId) &&
    logTypes.includes(value.type as AutomationLog["type"]) &&
    isString(value.message) &&
    isString(value.detail) &&
    isString(value.createdAt)
  );
}
