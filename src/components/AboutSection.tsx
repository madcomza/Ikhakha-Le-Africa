import {CHALLENGES, CORE_VALUES, FOUR_PILLARS, LAHABITAT_LOGO_PATH} from '../data/content';
import {SectionReveal} from './SectionReveal';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F8F7F4] py-16 lg:py-24 border-b border-[#E2DDD3]">
      <SectionReveal className="max-w-[1200px] mx-auto px-6">
        {/* Four Strategic Pillars */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-[#E2DDD3]">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
                Strategic Foundation
              </p>
              <h2
                className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#1A1918] tracking-tight"
                style={{textWrap: 'balance'}}
              >
                Four Pillars of Community Resilience
              </h2>
            </div>
            <p className="text-sm text-[#524E48] max-w-md">
              Integrating volunteer neighbourhood protection with environmental restoration and
              disaster risk reduction.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOUR_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white border border-[#E2DDD3] p-6 lg:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-medium text-[#7D5830] tabular-nums">
                    {pillar.index}.
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-[#1A1918]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#524E48]">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#E2DDD3]/70">
                  <span className="text-xs font-medium text-[#0B6E43]">
                    Ikhaka Le Africa Mandate
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Us & Why Our Work Matters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left 7 columns: Narrative & Challenges */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
                About Us &amp; Our Parent Organisation
              </p>
              <h2
                className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#1A1918] tracking-tight"
                style={{textWrap: 'balance'}}
              >
                Lahabitat Foundation NPC, Trading as Ikhaka Le Africa
              </h2>

              <p className="mt-6 text-base lg:text-[17px] leading-[1.75] text-[#1A1918] max-w-[65ch] first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#0B6E43]">
                Lahabitat Foundation NPC (trading as Ikhaka Le Africa, meaning “The Shield of
                Africa”) is a community-driven Non-Profit Company operating in Gqeberha, Eastern
                Cape, South Africa. We operate at the intersection of community safety, climate
                resilience, environmental justice, and disaster risk reduction.
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-[#E2DDD3]">
              <h3 className="font-serif text-2xl font-semibold text-[#1A1918]">
                Why Our Work Matters
              </h3>
              <div className="mt-5 space-y-5">
                {CHALLENGES.map((challenge, idx) => (
                  <div
                    key={challenge.title}
                    className="bg-white border border-[#E2DDD3] p-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-medium text-[#C93B2F] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <h4 className="font-serif text-xl font-semibold text-[#1A1918]">
                        {challenge.title}
                      </h4>
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#524E48] max-w-[65ch]">
                      {challenge.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 columns: Parent Logo, Vision & Dual Missions */}
          <div className="lg:col-span-5 bg-white border border-[#E2DDD3] p-7 lg:p-8 flex flex-col justify-between gap-6">
            <div className="pb-6 border-b border-[#E2DDD3] flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
              <div className="w-28 shrink-0 bg-white flex items-center justify-center">
                <img
                  src={LAHABITAT_LOGO_PATH}
                  alt="Lahabitat Foundation NPC — Protect. Empower. Sustain."
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="text-center sm:text-left lg:text-center xl:text-left">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
                  Parent Organisation
                </p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#1A1918]">
                  Lahabitat Foundation NPC
                </p>
                <p className="mt-1 text-xs text-[#524E48] leading-relaxed">
                  Registered Non-Profit Company · Environmental Justice, Climate Resilience &amp;
                  Disaster Risk Reduction
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
                Vision
              </p>
              <p className="mt-2 font-serif text-xl leading-snug text-[#1A1918]">
                To build climate-resilient, ecologically sustainable, and safe informal
                settlements across the Nelson Mandela Bay Metro and broader Africa.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E2DDD3]">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0B6E43]">
                Mission — Community Safety
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#524E48]">
                To enhance community safety and well-being by empowering volunteer safety
                patrollers through comprehensive training, essential resources, and active
                community engagement.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E2DDD3]">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0B6E43]">
                Mission — Environment &amp; Disasters
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-[#524E48]">
                To mitigate environmental degradation and natural disasters in informal
                communities through proactive ecosystem restoration, sustainable waste
                management, tree planting, and community-led disaster preparedness.
              </p>
            </div>
          </div>

          {/* Full-width Core Values Band */}
          <div className="lg:col-span-12 bg-white border border-[#E2DDD3] p-6 lg:p-7">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-4 border-b border-[#E2DDD3]">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
                Core Values
              </p>
              <span className="text-xs text-[#524E48]">
                Guiding principles across Lahabitat Foundation NPC &amp; Ikhaka Le Africa
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-3 text-sm text-[#1A1918]">
              {CORE_VALUES.map((value, i) => (
                <div
                  key={value}
                  className="flex items-baseline gap-2.5 border-b border-[#E2DDD3]/60 pb-2.5"
                >
                  <dt className="font-mono text-[11px] text-[#7D5830] tabular-nums">
                    0{i + 1}
                  </dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
