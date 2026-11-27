export type LogEvent = "task_created" | "task_deleted" | "error";

export interface AppMetrics {
  createdTasks: number;
  errorCount: number;
}

export interface LogEntry {
  timestamp: string;
  event: LogEvent;
  details?: Record<string, unknown>;
}

const MONITORING_STORAGE_KEY = "septem-monitoring";

let metrics: AppMetrics = {
  createdTasks: 0,
  errorCount: 0,
};

let logEntries: LogEntry[] = [];

// Load previously saved monitoring data
function loadMonitoringData(): void {
  try {
    const savedData = localStorage.getItem(MONITORING_STORAGE_KEY);

    if (!savedData) return;

    const data = JSON.parse(savedData);

    if (
      typeof data.metrics?.createdTasks === "number" &&
      typeof data.metrics?.errorCount === "number" &&
      Array.isArray(data.logEntries)
    ) {
      metrics = data.metrics;
      logEntries = data.logEntries;
    }
  } catch {
    console.warn("Unable to load previous monitoring data.");
  }
}

// Save monitoring data independently from tasks
function saveMonitoringData(): void {
  try {
    localStorage.setItem(
      MONITORING_STORAGE_KEY,
      JSON.stringify({ metrics, logEntries }),
    );
  } catch {
    console.warn("Unable to save monitoring data.");
  }
}

// Load data when the logger is initialized
loadMonitoringData();

export function logEvent(
  event: LogEvent,
  details?: Record<string, unknown>,
): AppMetrics {
  const timestamp = new Date().toISOString();

  const logEntry: LogEntry = {
    timestamp,
    event,
    details,
  };

  logEntries.push(logEntry);

  if (event === "error") {
    metrics.errorCount++;
    console.error(logEntry);
  } else {
    if (event === "task_created") {
      metrics.createdTasks++;
    }

    console.info(logEntry);
  }

  saveMonitoringData();

  return { ...metrics };
}

export function getMetrics(): AppMetrics {
  return { ...metrics };
}

export function getLogEntries(): LogEntry[] {
  return [...logEntries];
}

export function createMonitoringReport(): string {
  const eventHistory = logEntries.map((entry) => {
    const level = entry.event === "error" ? "ERROR" : "INFO";
    const details = entry.details ? ` | ${JSON.stringify(entry.details)}` : "";

    return `[${level}] ${entry.timestamp} - ${entry.event}${details}`;
  });

  return [
    "SEPTEM MONITORING REPORT",
    "=======================",
    `Generated: ${new Date().toISOString()}`,
    "",
    "MONITORING SUMMARY",
    `Tasks created: ${metrics.createdTasks}`,
    `Errors detected: ${metrics.errorCount}`,
    "",
    "EVENT HISTORY",
    "=============",
    ...eventHistory,
  ].join("\n");
}
