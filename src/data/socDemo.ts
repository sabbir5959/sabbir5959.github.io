/**
 * SAMPLE data for the embedded SOC console.
 *
 * These numbers are illustrative only -- they are NOT production telemetry.
 * The real dashboard runs against a live Wazuh + OpenSearch stack on an
 * internal Docker host and is not publicly exposed. The UI labels this
 * section as sample data so the distinction travels with the figure.
 */

export type Severity = "critical" | "high" | "medium" | "low";

export const severityMeta: Record<
  Severity,
  { label: string; color: string; glyph: string }
> = {
  critical: { label: "Critical", color: "var(--critical)", glyph: "!!" },
  high: { label: "High", color: "var(--serious)", glyph: "!" },
  medium: { label: "Medium", color: "var(--warning)", glyph: "~" },
  low: { label: "Low", color: "var(--good)", glyph: "." },
};

export const kpis = [
  {
    key: "events",
    label: "Events ingested",
    value: "1.42M",
    caption: "last 24 h",
    trend: [38, 41, 36, 44, 52, 47, 58, 61, 55, 64, 71, 68],
  },
  {
    key: "alerts",
    label: "Alerts triaged",
    value: "312",
    caption: "last 24 h",
    trend: [12, 18, 14, 22, 19, 26, 31, 24, 29, 35, 28, 33],
  },
  {
    key: "agents",
    label: "Agents reporting",
    value: "184/187",
    caption: "3 disconnected",
    trend: [182, 183, 185, 184, 186, 187, 185, 184, 186, 185, 184, 184],
  },
  {
    key: "mttd",
    label: "Median time to detect",
    value: "4m 12s",
    caption: "rolling 7 d",
    trend: [7.2, 6.8, 6.1, 5.9, 5.4, 5.6, 4.9, 4.7, 4.4, 4.5, 4.3, 4.2],
  },
] as const;

/** Alert volume per hour, last 24 hours (single series). */
export const hourlyAlerts = [
  { hour: "00", count: 7 },
  { hour: "01", count: 5 },
  { hour: "02", count: 4 },
  { hour: "03", count: 9 },
  { hour: "04", count: 6 },
  { hour: "05", count: 3 },
  { hour: "06", count: 8 },
  { hour: "07", count: 12 },
  { hour: "08", count: 19 },
  { hour: "09", count: 24 },
  { hour: "10", count: 21 },
  { hour: "11", count: 17 },
  { hour: "12", count: 14 },
  { hour: "13", count: 18 },
  { hour: "14", count: 23 },
  { hour: "15", count: 27 },
  { hour: "16", count: 20 },
  { hour: "17", count: 15 },
  { hour: "18", count: 11 },
  { hour: "19", count: 13 },
  { hour: "20", count: 16 },
  { hour: "21", count: 10 },
  { hour: "22", count: 8 },
  { hour: "23", count: 6 },
];

export const severityBreakdown: { severity: Severity; count: number }[] = [
  { severity: "critical", count: 6 },
  { severity: "high", count: 34 },
  { severity: "medium", count: 118 },
  { severity: "low", count: 154 },
];

/** Most frequently triggered MITRE ATT&CK techniques this week. */
export const mitreTechniques = [
  { id: "T1110", name: "Brute Force", count: 86 },
  { id: "T1078", name: "Valid Accounts", count: 61 },
  { id: "T1059", name: "Command & Scripting Interpreter", count: 44 },
  { id: "T1046", name: "Network Service Discovery", count: 32 },
  { id: "T1562", name: "Impair Defenses", count: 18 },
];

export type FeedEvent = {
  time: string;
  rule: string;
  title: string;
  agent: string;
  severity: Severity;
};

export const alertFeed: FeedEvent[] = [
  {
    time: "14:02:11",
    rule: "5710",
    title: "Multiple failed SSH logins from a single source",
    agent: "web-edge-02",
    severity: "high",
  },
  {
    time: "14:01:48",
    rule: "550",
    title: "File integrity checksum changed in /etc",
    agent: "db-core-01",
    severity: "medium",
  },
  {
    time: "14:00:57",
    rule: "100210",
    title: "Firewall denied inbound scan burst",
    agent: "fw-perimeter",
    severity: "low",
  },
  {
    time: "13:58:32",
    rule: "92052",
    title: "Suspicious PowerShell encoded command",
    agent: "win-hr-14",
    severity: "critical",
  },
  {
    time: "13:55:04",
    rule: "60122",
    title: "New account added to privileged group",
    agent: "dc-primary",
    severity: "high",
  },
  {
    time: "13:52:19",
    rule: "31151",
    title: "Repeated web request errors from one IP",
    agent: "web-edge-01",
    severity: "medium",
  },
  {
    time: "13:49:41",
    rule: "5503",
    title: "User login failed - unknown user",
    agent: "vpn-gw",
    severity: "low",
  },
  {
    time: "13:47:02",
    rule: "87105",
    title: "Agent stopped sending keep-alive",
    agent: "win-fin-07",
    severity: "medium",
  },
];

export const pipelineStages = [
  { stage: "Collect", detail: "Agents, firewall & syslog" },
  { stage: "Normalise", detail: "Decoders & field mapping" },
  { stage: "Detect", detail: "Custom Wazuh rules" },
  { stage: "Triage", detail: "Dashboard & investigation" },
  { stage: "Respond", detail: "Containment & report" },
];
