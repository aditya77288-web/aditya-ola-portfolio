import { PERSONAL_INFO } from '../../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#02050c] py-10">
      <div className="mx-auto flex max-w-[var(--section-max-w)] flex-col items-start justify-between gap-4 px-5 text-xs text-[#7e98ba] sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <div>
          <p className="font-[var(--font-display)] text-sm font-semibold text-[#dce8f8]">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1">
            Cybersecurity Academic Portfolio — Built with factual documentation and transparent AI disclosures.
          </p>
        </div>
        <p className="text-[#6f89ac]">
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}
        </p>
      </div>
    </footer>
  );
}
