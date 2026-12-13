import { Info, Lock } from "lucide-react";
import { kpis, pipelineStages } from "@/data/socDemo";
import Sparkline from "./soc/Sparkline";
import HourlyAlertsChart from "./soc/HourlyAlertsChart";
import SeverityBreakdown from "./soc/SeverityBreakdown";
import MitreTechniques from "./soc/MitreTechniques";
import AlertFeed from "./soc/AlertFeed";

/**
 * Interactive preview of the Custom SOC Dashboard. Lives inside the Projects
 * section, directly under the project it illustrates.
 */
export default function ConsolePanel() {
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
          Interface preview
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1 font-mono text-[10.5px] text-warning">
          <Info className="h-3 w-3" aria-hidden />
          Sample data
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10.5px] text-muted">
          <Lock className="h-3 w-3" aria-hidden />
          Live instance is internal only
        </span>
      </div>

      <div className="card overflow-hidden">
        {/* window chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2 px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-[11px] text-faint">
            <span className="h-2.5 w-2.5 rounded-full bg-[#dc3c3d]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#fbb315]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0aac23]/70" />
            <span className="ml-2">soc-dashboard · overview</span>
          </div>
          <span className="hidden font-mono text-[11px] text-faint sm:inline">
            wazuh-manager · opensearch · grafana
          </span>
        </div>

        {/* KPI tiles */}
        <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <div key={kpi.key} className="bg-surface px-5 py-4">
              <p className="text-[12.5px] text-muted">{kpi.label}</p>
              <div className="mt-2 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[26px] font-semibold leading-none text-text">
                    {kpi.value}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-faint">
                    {kpi.caption}
                  </p>
                </div>
                <Sparkline
                  points={kpi.trend}
                  label={`${kpi.label} trend`}
                  color={kpi.key === "mttd" ? "var(--series-2)" : "var(--series-1)"}
                />
              </div>
            </div>
          ))}
        </div>

        {/* charts */}
        <div className="grid gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
          <div className="bg-surface px-5 py-6">
            <HourlyAlertsChart />
          </div>
          <div className="bg-surface px-5 py-6">
            <SeverityBreakdown />
          </div>
          <div className="bg-surface px-5 py-6">
            <AlertFeed />
          </div>
          <div className="bg-surface px-5 py-6">
            <MitreTechniques />
          </div>
        </div>

        {/* pipeline */}
        <div className="border-t border-line bg-surface-2/50 px-5 py-5">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
            Detection pipeline
          </p>
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-3">
            {pipelineStages.map((stage, index) => (
              <li key={stage.stage} className="flex items-center gap-2">
                <div className="rounded-lg border border-line bg-surface px-3 py-2">
                  <p className="font-mono text-[12px] text-accent">{stage.stage}</p>
                  <p className="mt-0.5 text-[11px] text-faint">{stage.detail}</p>
                </div>
                {index < pipelineStages.length - 1 ? (
                  <span aria-hidden className="font-mono text-faint">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
