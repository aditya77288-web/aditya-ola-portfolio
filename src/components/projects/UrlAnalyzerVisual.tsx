import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Link2, ShieldAlert } from 'lucide-react';
import { evaluateUrlLocally } from '../../utils/urlHeuristics';

const SAMPLE_URLS = [
  {
    label: 'IP + HTTP + Login Path',
    url: 'http://192.0.2.45:8080/account/verify/login?redirect=https://example.org',
  },
  {
    label: 'Authority @ + Shortener',
    url: 'https://trusted-bank.example@bit.ly/urgent-claim?token=abc123',
  },
  {
    label: 'Punycode IDN Domain',
    url: 'https://xn--pypal-4ve.example/signin',
  },
  {
    label: 'Clean Example URL',
    url: 'https://docs.python.org/3/library/sqlite3.html',
  },
];

export function UrlAnalyzerVisual() {
  const [input, setInput] = useState(SAMPLE_URLS[0].url);
  const result = useMemo(() => evaluateUrlLocally(input), [input]);

  const gaugeColor =
    result.level === 'High'
      ? '#fb7185'
      : result.level === 'Medium'
        ? '#fbbf24'
        : '#34d399';

  return (
    <div className="glass-panel p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-bold text-[#eef4ff]">
            <Link2 className="h-5 w-5 text-cyan-300" />
            <span>Interactive Local URL Heuristic Preview</span>
          </h3>
          <p className="mt-1.5 text-sm text-[#9cb4d2]">
            Runs the 10 local structural URL rules offline in your browser. Zero external requests, DNS queries, or API calls are made here.
          </p>
        </div>
        <span className="status-badge status-badge-info">Client-Side Visual Demo</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {SAMPLE_URLS.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => setInput(s.url)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              input === s.url
                ? 'border-cyan-400/50 bg-cyan-400/12 text-cyan-200'
                : 'border-white/10 bg-white/[0.03] text-[#a0b7d4] hover:border-cyan-400/35 hover:text-white'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <label htmlFor="url-preview-input" className="sr-only">
          URL to analyze locally
        </label>
        <input
          id="url-preview-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste or type a URL (e.g., https://example.com)"
          spellCheck={false}
          className="font-mono-evidence w-full rounded-xl border border-blue-300/25 bg-[#020816] px-4 py-3 text-sm text-[#e8f1ff] placeholder:text-[#5d7799] focus:border-cyan-400/70 focus:outline-none"
        />
      </div>

      {!result.isValid ? (
        <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-400/[0.07] p-4 text-sm text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{result.error}</span>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Score Card */}
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#030a1a]/90 p-5 lg:col-span-4">
            <div>
              <p className="text-xs font-medium text-[#8ba5c8]">Heuristic Risk Score</p>
              <div className="mt-2 flex items-baseline gap-2">
                <span
                  className="font-mono-evidence text-4xl font-semibold"
                  style={{ color: gaugeColor }}
                >
                  {result.score}
                </span>
                <span className="font-mono-evidence text-sm text-[#7f98ba]">/ 100</span>
              </div>

              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${result.score}%`,
                    backgroundColor: gaugeColor,
                  }}
                />
              </div>

              <p className="mt-3 text-xs font-semibold" style={{ color: gaugeColor }}>
                {result.level} heuristic concern
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#9bb3d1]">
                {result.summary}
              </p>
            </div>

            <dl className="mt-5 space-y-2 border-t border-white/[0.08] pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#7f98ba]">Parsed Host</dt>
                <dd className="font-mono-evidence truncate text-right text-[#e8f1ff]">
                  {result.hostname}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#7f98ba]">Scheme</dt>
                <dd className="font-mono-evidence text-[#e8f1ff]">{result.protocol}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#7f98ba]">Port</dt>
                <dd className="font-mono-evidence text-[#e8f1ff]">{result.port}</dd>
              </div>
            </dl>
          </div>

          {/* Triggered Rules */}
          <div className="lg:col-span-8">
            <p className="mb-3 text-xs font-semibold text-[#8fb0d6]">
              Triggered Local Rules ({result.indicators.length} of 10)
            </p>
            {result.indicators.length === 0 ? (
              <div className="flex items-start gap-3 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] p-5 text-sm text-emerald-100">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                <div>
                  <p className="font-medium">No obvious suspicious patterns detected</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#b5d6cc]">
                    This does not guarantee a URL is safe—structural heuristics cannot inspect page content or detect compromised legitimate domains.
                  </p>
                </div>
              </div>
            ) : (
              <ul className="space-y-2.5">
                {result.indicators.map((ind) => (
                  <li
                    key={ind.ruleNumber}
                    className="rounded-xl border border-white/[0.08] bg-[#040d21]/85 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-sm font-semibold text-[#eef4ff]">
                        <ShieldAlert className="h-4 w-4 text-cyan-300" />
                        Rule {ind.ruleNumber}: {ind.name}
                      </span>
                      <span className="font-mono-evidence rounded bg-amber-400/15 px-2 py-0.5 text-xs text-amber-200">
                        +{ind.points} pts
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9eb5d4]">
                      {ind.explanation}
                    </p>
                    <p className="font-mono-evidence mt-1.5 text-[11px] text-cyan-300/90">
                      Evidence: {ind.evidence}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <p className="mt-5 text-[11.5px] leading-relaxed text-[#849ec0]">
        Disclaimer: Inspired by Fraud Link Detector’s offline heuristic engine. Output represents structural indicators only and does not claim independently validated phishing-detection accuracy.
      </p>
    </div>
  );
}
