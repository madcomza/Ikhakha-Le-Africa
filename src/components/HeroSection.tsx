import {ArrowRight, ShieldCheck} from 'lucide-react';
import {BRAND_LOGO_PATH, HERO_STATS} from '../data/content';
import {ShieldGeometryBand} from './ShieldGeometryBand';

interface HeroSectionProps {
  onPartnerClick: () => void;
  onSupportPatrollerClick: () => void;
}

export function HeroSection({
  onPartnerClick,
  onSupportPatrollerClick,
}: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#F8F7F4]">
      <div className="max-w-[1200px] mx-auto px-6 pt-10 pb-12 lg:pt-16 lg:pb-16">
        {/* Two-column editorial split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              {/* Quiet unboxed institutional metadata line */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#524E48] mb-5">
                <span className="text-[#7D5830] font-semibold">Lahabitat Foundation NPC</span>
                <span aria-hidden="true">·</span>
                <span>Gqeberha, Nelson Mandela Bay</span>
                <span aria-hidden="true">·</span>
                <span>SARS PBO Section 18A</span>
              </div>

              <h1
                className="font-serif font-semibold text-[#1A1918] tracking-tight leading-[1.08] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                  textWrap: 'balance',
                }}
              >
                Ikhaka Le Africa — The Shield of Africa
              </h1>

              <p className="mt-4 font-serif italic text-xl lg:text-2xl text-[#0B6E43] font-medium">
                Protecting Vulnerable Communities. Empowering Local Resilience.
              </p>

              <p className="mt-6 text-base lg:text-[17px] leading-relaxed text-[#524E48] max-w-[64ch]">
                Ikhaka Le Africa is the community-driven trading arm of Lahabitat Foundation
                NPC, based in Gqeberha, Nelson Mandela Bay Metropolitan Municipality. We work
                alongside residents in underserved and informal settlements to strengthen
                community safety, build climate resilience, restore degraded environments, and
                reduce disaster risks.
              </p>
            </div>

            {/* Primary Calls to Action */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPartnerClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B6E43] hover:bg-[#085433] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
              >
                <span>Partner With Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onSupportPatrollerClick}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#1A1918] bg-white border border-[#1A1918]/25 hover:border-[#0B6E43] hover:text-[#0B6E43] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
              >
                Support a Patroller
              </button>

              <a
                href="#programmes"
                className="inline-flex items-center px-2 py-2.5 text-sm font-semibold text-[#524E48] hover:text-[#1A1918] border-b border-[#A67C4E] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore Our Programmes
              </a>
            </div>
          </div>

          {/* Right Official Emblem Showcase */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="h-full bg-white border border-[#E2DDD3] flex flex-col justify-between">
              <ShieldGeometryBand />

              <div className="flex-1 flex flex-col items-center justify-center px-8 py-10">
                <div className="w-full max-w-[260px] flex items-center justify-center">
                  <img
                    src={BRAND_LOGO_PATH}
                    alt="Ikhaka Le Africa — Community Safety official shield emblem"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[310px] object-contain"
                  />
                </div>
                <noscript>
                  <div className="flex items-center gap-2 text-sm text-[#524E48]">
                    <ShieldCheck className="w-5 h-5 text-[#0B6E43]" />
                    <span>Ikhaka Le Africa — Community Safety</span>
                  </div>
                </noscript>
              </div>

              <div className="border-t border-[#E2DDD3] bg-[#EFECE5]/60 px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#524E48]">
                <span>Official Emblem · Nguni Shield Heritage</span>
                <span className="font-mono tabular-nums text-[#1A1918]">
                  NPO 311-619
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-Column KPI Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#E2DDD3] bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#E2DDD3]">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="p-6 lg:p-7 flex flex-col justify-between">
              <span className="text-xs font-semibold tracking-wide text-[#7D5830]">
                {stat.label}
              </span>
              <span className="mt-3 font-serif text-4xl font-semibold text-[#1A1918] tabular-nums tracking-tight">
                {stat.value}
              </span>
              <span className="mt-2 text-sm text-[#524E48]">{stat.detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tagline Banner */}
      <div className="bg-[#0B3B27] text-white border-y border-[#0B6E43]/40">
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="font-serif italic text-xl sm:text-2xl tracking-wide text-white">
            “Together, we can achieve more.”
          </p>
          <span className="text-xs tracking-wide text-white/80 font-medium">
            Nelson Mandela Bay Metropolitan Municipality · Eastern Cape
          </span>
        </div>
      </div>
    </section>
  );
}
