import {useState} from 'react';
import {PROGRAMMES} from '../data/content';
import {SectionReveal} from './SectionReveal';

type ProgrammeFilter = 'all' | 'safety' | 'climate';

const FILTER_OPTIONS: {id: ProgrammeFilter; label: string; count: number}[] = [
  {id: 'all', label: 'All Programmes', count: PROGRAMMES.length},
  {
    id: 'safety',
    label: 'Community Safety (Ikhaka Le Africa)',
    count: PROGRAMMES.filter((p) => p.track === 'safety').length,
  },
  {
    id: 'climate',
    label: 'Climate & Disasters (Lahabitat NPC)',
    count: PROGRAMMES.filter((p) => p.track === 'climate').length,
  },
];

export function ProgrammesSection() {
  const [activeTrack, setActiveTrack] = useState<ProgrammeFilter>('all');

  const visibleProgrammes =
    activeTrack === 'all'
      ? PROGRAMMES
      : PROGRAMMES.filter((item) => item.track === activeTrack);

  return (
    <section id="programmes" className="bg-white py-16 lg:py-24 border-b border-[#E2DDD3]">
      <SectionReveal className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#E2DDD3]">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
              Our Programmes &amp; Services
            </p>
            <h2
              className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#1A1918] tracking-tight max-w-2xl"
              style={{textWrap: 'balance'}}
            >
              Frontline Safety &amp; Climate Action
            </h2>
          </div>

          {/* Interactive Track Filter */}
          <div
            role="tablist"
            aria-label="Filter programmes by division"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] border border-[#E2DDD3]"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeTrack === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTrack(option.id)}
                  className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43] ${
                    isSelected
                      ? 'bg-[#0B6E43] text-white'
                      : 'text-[#524E48] hover:text-[#1A1918]'
                  }`}
                >
                  {option.label} ({option.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Division Overview Context */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className={`p-6 border transition-colors duration-150 ${
              activeTrack === 'climate'
                ? 'border-[#E2DDD3] bg-[#F8F7F4]/60 opacity-75'
                : 'border-[#0B6E43]/40 bg-[#F8F7F4]'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold tracking-wide text-[#0B6E43]">
                Division A · Ikhaka Le Africa
              </span>
              <span className="font-mono text-xs text-[#524E48] tabular-nums">
                5 Initiatives
              </span>
            </div>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#1A1918]">
              Community Safety &amp; Volunteer Patroller Support
            </h3>
            <p className="mt-2 text-sm text-[#524E48]">
              Equipping and training local safety patrollers, installing household alarms, and
              building neighbourhood solidarity with NGOs and law enforcement.
            </p>
          </div>

          <div
            className={`p-6 border transition-colors duration-150 ${
              activeTrack === 'safety'
                ? 'border-[#E2DDD3] bg-[#F8F7F4]/60 opacity-75'
                : 'border-[#7D5830]/40 bg-[#F8F7F4]'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold tracking-wide text-[#7D5830]">
                Division B · Lahabitat Foundation NPC
              </span>
              <span className="font-mono text-xs text-[#524E48] tabular-nums">
                3 Initiatives
              </span>
            </div>
            <h3 className="mt-2 font-serif text-xl font-semibold text-[#1A1918]">
              Disaster Preparedness, Climate &amp; Environment
            </h3>
            <p className="mt-2 text-sm text-[#524E48]">
              Disaster Risk Reduction (DRR) training, shack fire and flood relief, urban
              forestry, river restoration, and community waste stewardship.
            </p>
          </div>
        </div>

        {/* Programmes List Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProgrammes.map((item) => (
            <article
              key={item.index}
              className="border border-[#E2DDD3] bg-[#F8F7F4]/50 p-6 lg:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#E2DDD3]">
                  <span className="font-mono text-xs font-medium text-[#7D5830] tabular-nums">
                    Programme {item.index}
                  </span>
                  <span className="text-xs font-medium text-[#524E48]">
                    {item.entity}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-xl lg:text-2xl font-semibold text-[#1A1918]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#524E48]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
