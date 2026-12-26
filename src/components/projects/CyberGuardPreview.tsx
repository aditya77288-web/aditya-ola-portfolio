import { Database } from 'lucide-react';
import { CYBERGUARD_DATA_SOURCES } from '../../data/portfolio';

export function CyberGuardPreview() {
  return (
    <div className="glass-panel p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-[#eef4ff]">
            <Database className="h-5 w-5 text-cyan-300" />
            <span>Nine Synthetic Data Sources (Simulated)</span>
          </h3>
          <p className="mt-1.5 text-sm text-[#9cb4d2]">
            All collector telemetry, EPS metrics, and ingestion batches in CyberGuard SOC Lab are local synthetic demonstration fixtures.
          </p>
        </div>
        <span className="status-badge status-badge-simulated">Synthetic Fixtures</span>
      </div>

      <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {CYBERGUARD_DATA_SOURCES.map((src) => (
          <div
            key={src.name}
            className="rounded-xl border border-blue-300/14 bg-[#030b1c]/80 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-cyan-300">{src.type}</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-amber-300/90">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                Simulated
              </span>
            </div>
            <h4 className="mt-2 text-sm font-semibold text-[#e8f1ff]">{src.name}</h4>
            <p className="mt-1 text-xs leading-relaxed text-[#92aac9]">{src.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
