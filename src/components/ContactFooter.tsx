import {Globe, Mail, MapPin, Phone} from 'lucide-react';
import {
  BRAND_LOGO_PATH,
  LAHABITAT_LOGO_PATH,
  ORGANISATION_DETAILS,
} from '../data/content';
import {SectionReveal} from './SectionReveal';
import {ShieldGeometryBand} from './ShieldGeometryBand';

export function ContactFooter() {
  return (
    <footer id="contact" className="bg-[#EFECE5] text-[#1A1918]">
      <SectionReveal className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        <div className="pb-8 border-b border-[#E2DDD3] flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
              Governance, Registration &amp; Contact
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#1A1918]">
              Contact Ikhaka Le Africa
            </h2>
          </div>
          <p className="text-sm text-[#524E48]">
            Official Registration &amp; Public Benefit Credentials
          </p>
        </div>

        {/* Structured 2-column institutional ledger + logo crest */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Organisation & Registration */}
          <div className="lg:col-span-5 bg-white border border-[#E2DDD3] p-6 lg:p-7">
            <h3 className="font-serif text-xl font-semibold text-[#1A1918] pb-3 border-b border-[#E2DDD3]">
              Organisation &amp; Registration
            </h3>
            <dl className="mt-4 space-y-3.5 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                  Legal Entity
                </dt>
                <dd className="mt-0.5 font-medium text-[#1A1918]">
                  {ORGANISATION_DETAILS.legalEntity}
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-[#E2DDD3]/70">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                    Registration No.
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm text-[#1A1918] tabular-nums">
                    {ORGANISATION_DETAILS.registrationNo}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                    NPO No.
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm text-[#1A1918] tabular-nums">
                    {ORGANISATION_DETAILS.npoNo}
                  </dd>
                </div>
              </div>
              <div className="pt-2 border-t border-[#E2DDD3]/70">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                  Tax Status
                </dt>
                <dd className="mt-0.5 font-medium text-[#0B6E43]">
                  {ORGANISATION_DETAILS.taxStatus}
                </dd>
              </div>
              <div className="pt-2 border-t border-[#E2DDD3]/70">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#7D5830]" />
                  <span>Physical Address</span>
                </dt>
                <dd className="mt-1 text-[#524E48] leading-relaxed">
                  {ORGANISATION_DETAILS.physicalAddress}
                </dd>
              </div>
            </dl>
          </div>

          {/* Direct Contact Details */}
          <div className="lg:col-span-5 bg-white border border-[#E2DDD3] p-6 lg:p-7">
            <h3 className="font-serif text-xl font-semibold text-[#1A1918] pb-3 border-b border-[#E2DDD3]">
              Direct Contact
            </h3>
            <dl className="mt-4 space-y-3.5 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                  Contact Person
                </dt>
                <dd className="mt-0.5 font-serif text-lg font-semibold text-[#1A1918]">
                  {ORGANISATION_DETAILS.contactPerson}
                </dd>
              </div>

              <div className="pt-2 border-t border-[#E2DDD3]/70">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48] flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#7D5830]" />
                  <span>Phone</span>
                </dt>
                <dd className="mt-0.5">
                  <a
                    href={ORGANISATION_DETAILS.phoneHref}
                    className="font-mono text-sm font-medium text-[#1A1918] hover:text-[#0B6E43] transition-colors tabular-nums"
                  >
                    {ORGANISATION_DETAILS.phone}
                  </a>
                </dd>
              </div>

              <div className="pt-2 border-t border-[#E2DDD3]/70">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48] flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#7D5830]" />
                  <span>Email</span>
                </dt>
                <dd className="mt-1 flex flex-col gap-1">
                  <a
                    href={`mailto:${ORGANISATION_DETAILS.primaryEmail}`}
                    className="font-medium text-[#0B6E43] hover:underline"
                  >
                    {ORGANISATION_DETAILS.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${ORGANISATION_DETAILS.secondaryEmail}`}
                    className="font-medium text-[#0B6E43] hover:underline"
                  >
                    {ORGANISATION_DETAILS.secondaryEmail}
                  </a>
                </dd>
              </div>

              <div className="pt-2 border-t border-[#E2DDD3]/70">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48] flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#7D5830]" />
                  <span>Website &amp; Facebook</span>
                </dt>
                <dd className="mt-1 flex flex-col gap-1">
                  <span className="font-medium text-[#1A1918]">
                    {ORGANISATION_DETAILS.website}
                  </span>
                  <a
                    href={ORGANISATION_DETAILS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0B6E43] hover:underline"
                  >
                    Ikhaka Le Africa on Facebook
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Dual Emblem Lockup */}
          <div className="lg:col-span-2 bg-white border border-[#E2DDD3] p-5 flex flex-col items-center justify-center text-center gap-5">
            <img
              src={BRAND_LOGO_PATH}
              alt="Ikhaka Le Africa — Community Safety emblem"
              referrerPolicy="no-referrer"
              className="w-24 h-auto object-contain"
            />
            <div className="w-full border-t border-[#E2DDD3] pt-4 flex flex-col items-center">
              <img
                src={LAHABITAT_LOGO_PATH}
                alt="Lahabitat Foundation NPC emblem"
                referrerPolicy="no-referrer"
                className="w-24 h-auto object-contain"
              />
            </div>
            <p className="text-[11px] text-[#524E48] leading-snug">
              Gqeberha, South Africa
            </p>
          </div>
        </div>
      </SectionReveal>

      {/* Quiet Institutional Bottom Bar */}
      <ShieldGeometryBand />
      <div className="bg-[#1A1918] text-white/80">
        <div className="max-w-[1200px] mx-auto px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
          <span>
            &copy; {new Date().getFullYear()} {ORGANISATION_DETAILS.legalEntity}. All rights
            reserved.{' '}
            <span aria-hidden="true" className="mx-1.5 text-white/40">
              ·
            </span>
            Designed by{' '}
            <a
              href="https://madcom.co.za"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-2 hover:text-[#E5A91B] transition-colors"
            >
              MadCom
            </a>
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#programmes" className="hover:text-white transition-colors">
              Programmes
            </a>
            <a href="#impact" className="hover:text-white transition-colors">
              Impact
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#partner" className="hover:text-white transition-colors">
              Partner &amp; Donate
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
