import { useState } from 'react';
import { SKILL_CATEGORIES, type SkillCategory } from '../../data/portfolio';
import { SkillConstellation3D } from '../three/SkillConstellation3D';

export function SkillsSection() {
  const [selected, setSelected] = useState<SkillCategory['id'] | 'all'>('all');

  const visibleCategories =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selected);

  return (
    <section id="skills" className="relative scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-[var(--section-max-w)] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold text-[#eef4ff]">
              Technical Skills
            </h2>
            <p className="mt-4 text-base text-[#9cb4d2]">
              An interactive 3D constellation mapping concepts, tools, languages, and development environments explored across academic coursework and hands-on labs. No arbitrary percentage scores are displayed.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter skill categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === 'all'}
              onClick={() => setSelected('all')}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                selected === 'all'
                  ? 'border border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                  : 'border border-white/10 bg-white/[0.03] text-[#9eb5d4] hover:border-cyan-400/30 hover:text-white'
              }`}
            >
              All Clusters
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected === cat.id}
                onClick={() => setSelected(cat.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
                  selected === cat.id
                    ? 'border border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                    : 'border border-white/10 bg-white/[0.03] text-[#9eb5d4] hover:border-cyan-400/30 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <SkillConstellation3D
            activeCategory={selected}
            onSelectCategory={(id) => setSelected((prev) => (prev === id ? 'all' : id))}
          />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="glass-panel-interactive flex flex-col p-6"
              style={{
                gridColumn: selected !== 'all' ? '1 / -1' : undefined,
              }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: cat.color,
                    boxShadow: `0 0 12px ${cat.color}`,
                  }}
                />
                <h3 className="text-base font-semibold text-[#e8f1ff]">{cat.label}</h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#92aac9]">
                {cat.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-blue-300/15 bg-[#091833]/80 px-2.5 py-1.5 text-xs font-medium text-[#d6e4f7]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
