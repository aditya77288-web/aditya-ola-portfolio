import { AlertTriangle } from 'lucide-react';

interface DisclosureBannerProps {
  title: string;
  body: string;
}

export function DisclosureBanner({ title, body }: DisclosureBannerProps) {
  return (
    <div
      className="rounded-2xl border border-amber-400/30 bg-amber-400/[0.06] p-5 backdrop-blur-md"
      role="note"
    >
      <div className="flex items-start gap-3.5">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" strokeWidth={1.8} />
        <div>
          <h4 className="font-[var(--font-display)] text-sm font-semibold text-amber-200">
            {title}
          </h4>
          <p className="mt-1.5 text-sm leading-relaxed text-[#d7dfec]">
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}
