import {useState} from 'react';
import {IMPACT_OBJECTIVES, type ImpactRow} from '../data/content';
import {SectionReveal} from './SectionReveal';

type ImpactCategory = 'All' | ImpactRow['category'];

const CATEGORIES: ImpactCategory[] = ['All', 'Safety', 'Equipment', 'Community'];

export function ImpactSection() {
  const [selectedCategory, setSelectedCategory] = useState<ImpactCategory>('All');

  const filteredRows =
    selectedCategory === 'All'
      ? IMPACT_OBJECTIVES
      : IMPACT_OBJECTIVES.filter((row) => row.category === selectedCategory);

  return (
    <section id="impact" className="bg-[#F8F7F4] py-16 lg:py-24 border-b border-[#E2DDD3]">
      <SectionReveal className="max-w-[1200px] mx-auto px-6">
        <div className="pb-8 border-b border-[#E2DDD3]">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
            Our Impact &amp; Measurable Objectives
          </p>
          <h2
            className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#1A1918] tracking-tight"
            style={{textWrap: 'balance'}}
          >
            Accountability &amp; Key Milestones Achieved
          </h2>
        </div>

        {/* Key Milestones Highlight Block */}
        <div className="mt-8 bg-[#0B3B27] text-white border border-[#0B6E43]/40 p-7 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#E5A91B]">
                Verified Field Milestones · Nelson Mandela Bay
              </p>
              <p className="mt-3 text-base lg:text-lg leading-relaxed text-white/95">
                Trained an initial cohort of{' '}
                <strong className="font-semibold text-white">
                  100 volunteers in security grades
                </strong>
                ; sourced and distributed essential PPE (reflective vests, flashlights, first
                aid kits); and—sponsored by the{' '}
                <strong className="font-semibold text-white">
                  Royal Academy of Engineering (United Kingdom)
                </strong>
                —installed free community safety alarms in{' '}
                <strong className="font-semibold text-white">
                  20 elderly and disabled women&apos;s households in Zwide
                </strong>
                , Nelson Mandela Bay.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-4 pt-6 lg:pt-0 lg:border-l lg:border-white/15 lg:pl-8">
              <div>
                <span className="block font-serif text-3xl lg:text-4xl font-semibold tabular-nums text-white">
                  100
                </span>
                <span className="mt-1 block text-xs text-white/80">
                  Security-grade cohort trained
                </span>
              </div>
              <div>
                <span className="block font-serif text-3xl lg:text-4xl font-semibold tabular-nums text-white">
                  20
                </span>
                <span className="mt-1 block text-xs text-white/80">
                  Zwide households alarmed
                </span>
              </div>
              <div>
                <span className="block font-serif text-3xl lg:text-4xl font-semibold tabular-nums text-[#E5A91B]">
                  10%
                </span>
                <span className="mt-1 block text-xs text-white/80">
                  2-year crime reduction target
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Measurable Objectives Table */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
            <h3 className="font-serif text-2xl font-semibold text-[#1A1918]">
              Measurable Objectives &amp; Evaluation Matrix
            </h3>

            <div
              role="tablist"
              aria-label="Filter objectives by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE5] border border-[#E2DDD3]"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43] ${
                      active
                        ? 'bg-[#0B6E43] text-white'
                        : 'text-[#524E48] hover:text-[#1A1918]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop Table */}
          <div className="hidden md:block bg-white border border-[#E2DDD3] overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0B3B27] text-white text-xs font-semibold tracking-wide uppercase">
                  <th className="py-4 px-6 w-[22%]">Objective Area</th>
                  <th className="py-4 px-6 w-[39%]">Measurable Goal</th>
                  <th className="py-4 px-6 w-[39%]">Impact Measurement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDD3] text-sm">
                {filteredRows.map((row, idx) => (
                  <tr
                    key={row.objectiveArea}
                    className={idx % 2 === 1 ? 'bg-[#F8F7F4]/60' : 'bg-white'}
                  >
                    <td className="py-5 px-6 align-top font-serif text-base font-semibold text-[#1A1918]">
                      {row.objectiveArea}
                    </td>
                    <td className="py-5 px-6 align-top text-[#1A1918] leading-relaxed tabular-nums">
                      {row.measurableGoal}
                    </td>
                    <td className="py-5 px-6 align-top text-[#524E48] leading-relaxed">
                      {row.impactMeasurement}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Rows */}
          <div className="md:hidden space-y-4">
            {filteredRows.map((row) => (
              <div
                key={row.objectiveArea}
                className="bg-white border border-[#E2DDD3] p-5 space-y-3"
              >
                <div className="flex items-baseline justify-between border-b border-[#E2DDD3] pb-2">
                  <h4 className="font-serif text-lg font-semibold text-[#1A1918]">
                    {row.objectiveArea}
                  </h4>
                  <span className="text-xs font-medium text-[#7D5830]">{row.category}</span>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                    Measurable Goal
                  </p>
                  <p className="mt-1 text-sm text-[#1A1918] tabular-nums">
                    {row.measurableGoal}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                    Impact Measurement
                  </p>
                  <p className="mt-1 text-sm text-[#524E48]">{row.impactMeasurement}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
