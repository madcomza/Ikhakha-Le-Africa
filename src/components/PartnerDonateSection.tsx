import {useEffect, useState, type FormEvent} from 'react';
import {Check, Copy, Mail, ShieldCheck} from 'lucide-react';
import {ORGANISATION_DETAILS, PARTNER_REASONS} from '../data/content';
import {SectionReveal} from './SectionReveal';
import {ShieldGeometryBand} from './ShieldGeometryBand';

export type SupportFocus =
  | 'CSI / Institutional Partnership'
  | 'Support a Volunteer Patroller'
  | 'Household Safety Alarms Sponsorship'
  | 'Climate & Disaster Risk Reduction';

interface PartnerDonateSectionProps {
  selectedFocus: SupportFocus;
  onFocusChange: (focus: SupportFocus) => void;
}

const FOCUS_OPTIONS: SupportFocus[] = [
  'CSI / Institutional Partnership',
  'Support a Volunteer Patroller',
  'Household Safety Alarms Sponsorship',
  'Climate & Disaster Risk Reduction',
];

export function PartnerDonateSection({
  selectedFocus,
  onFocusChange,
}: PartnerDonateSectionProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [fullName, setFullName] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState<SupportFocus>(selectedFocus);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);

  useEffect(() => {
    setFocus(selectedFocus);
  }, [selectedFocus]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const fullBankingText = [
    `Account Name: ${ORGANISATION_DETAILS.banking.accountName}`,
    `Bank: ${ORGANISATION_DETAILS.banking.bank}`,
    `Account Number: ${ORGANISATION_DETAILS.banking.accountNumber}`,
    `Branch Code: ${ORGANISATION_DETAILS.banking.branchCode}`,
    `Tax Status: ${ORGANISATION_DETAILS.taxStatus}`,
  ].join('\n');

  const sanitizeSingleLine = (value: string) =>
    value.replace(/[\u0000-\u001F\u007F]/g, '').trim();

  const safeFocus: SupportFocus = FOCUS_OPTIONS.includes(focus)
    ? focus
    : FOCUS_OPTIONS[0];

  const buildMailtoHref = (briefText: string, senderName: string) =>
    `mailto:${ORGANISATION_DETAILS.primaryEmail}?subject=${encodeURIComponent(
      `[${safeFocus}] Partnership & Support Inquiry — ${senderName}`,
    )}&body=${encodeURIComponent(briefText)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanName = sanitizeSingleLine(fullName);
    const cleanOrg = sanitizeSingleLine(organisation);
    const cleanEmail = sanitizeSingleLine(email);
    const cleanMessage = message.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();

    if (!cleanName) {
      setError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cleanEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!cleanMessage) {
      setError('Please share a brief note about how you would like to partner or support.');
      return;
    }

    const brief = [
      `To: ${ORGANISATION_DETAILS.primaryEmail}`,
      `Partnership / Support Inquiry — Ikhaka Le Africa`,
      `Name: ${cleanName}`,
      `Organisation / Stakeholder Type: ${cleanOrg || 'Individual Supporter'}`,
      `Email: ${cleanEmail}`,
      `Focus Area: ${safeFocus}`,
      `Message: ${cleanMessage}`,
    ].join('\n');

    setSubmittedBrief(brief);

    // Launch default email client addressed to info@ikhakaleafrica.org.za
    const link = document.createElement('a');
    link.href = buildMailtoHref(brief, cleanName);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const mailtoHref = submittedBrief
    ? buildMailtoHref(submittedBrief, sanitizeSingleLine(fullName))
    : '#';

  return (
    <section id="partner" className="bg-white py-16 lg:py-24 border-b border-[#E2DDD3]">
      <SectionReveal className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#E2DDD3]">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
              Partner With Us &amp; Donate
            </p>
            <h2
              className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#1A1918] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Build Safer, Climate-Resilient Neighbourhoods Together
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="text-base leading-relaxed text-[#524E48]">
              We welcome partnerships with philanthropic foundations and trusts, Corporate
              Social Investment (CSI) programmes, corporate donors, municipal and government
              stakeholders, environmental organisations, disaster management agencies,
              development organisations, and civil society groups.
            </p>
          </div>
        </div>

        {/* 4 Partnership Advantages */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PARTNER_REASONS.map((reason) => (
            <div
              key={reason.index}
              className="bg-[#F8F7F4] border border-[#E2DDD3] p-6 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-xs font-medium text-[#7D5830] tabular-nums">
                  {reason.index}.
                </span>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#1A1918]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#524E48]">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Side-by-side Action Panels: Banking / Section 18A + Inquiry Form */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Direct EFT Banking Details */}
          <div
            id="donate"
            className="lg:col-span-5 bg-[#F8F7F4] border border-[#E2DDD3] flex flex-col justify-between"
          >
            <div>
              <ShieldGeometryBand />
              <div className="p-7 lg:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0B6E43]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Direct EFT &amp; Section 18A Donations</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1A1918]">
                  Banking Details (Donations)
                </h3>
                <p className="mt-2 text-sm text-[#524E48] leading-relaxed">
                  Lahabitat Foundation NPC is a registered SARS Public Benefit Organisation
                  (PBO) with approved Section 18A status for tax-deductible donor receipts.
                </p>

                <dl className="mt-6 border-t border-[#E2DDD3] divide-y divide-[#E2DDD3] text-sm">
                  <div className="py-3.5 flex flex-col gap-1">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                      Account Name
                    </dt>
                    <dd className="font-medium text-[#1A1918]">
                      {ORGANISATION_DETAILS.banking.accountName}
                    </dd>
                  </div>

                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                        Bank
                      </dt>
                      <dd className="font-medium text-[#1A1918] mt-0.5">
                        {ORGANISATION_DETAILS.banking.bank}
                      </dd>
                    </div>
                  </div>

                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                        Account Number
                      </dt>
                      <dd className="font-mono text-base font-medium text-[#1A1918] tabular-nums mt-0.5">
                        {ORGANISATION_DETAILS.banking.accountNumber}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('accNo', ORGANISATION_DETAILS.banking.accountNumber)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#E2DDD3] hover:border-[#0B6E43] text-[#1A1918] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedKey === 'accNo' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0B6E43]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#524E48]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                        Branch Code
                      </dt>
                      <dd className="font-mono text-base font-medium text-[#1A1918] tabular-nums mt-0.5">
                        {ORGANISATION_DETAILS.banking.branchCode}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy('branch', ORGANISATION_DETAILS.banking.branchCode)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-white border border-[#E2DDD3] hover:border-[#0B6E43] text-[#1A1918] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedKey === 'branch' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0B6E43]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#524E48]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </dl>
              </div>
            </div>

            <div className="px-7 pb-7 lg:px-8 lg:pb-8">
              <button
                type="button"
                onClick={() => handleCopy('allBanking', fullBankingText)}
                className="w-full py-3 px-4 text-sm font-semibold bg-[#1A1918] text-white hover:bg-[#0B6E43] transition-colors duration-150 inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {copiedKey === 'allBanking' ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>All Banking Details Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Full Banking Details</span>
                  </>
                )}
              </button>
              <p className="mt-3 text-xs text-[#524E48]">
                For Section 18A receipts, email proof of payment to{' '}
                <a
                  href={`mailto:${ORGANISATION_DETAILS.primaryEmail}`}
                  className="text-[#0B6E43] underline underline-offset-2"
                >
                  {ORGANISATION_DETAILS.primaryEmail}
                </a>
                .
              </p>
            </div>
          </div>

          {/* Partnership & Patroller Support Inquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E2DDD3] p-7 lg:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
                Direct Collaboration Desk
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1A1918]">
                Initiate a Partnership or Patroller Support Pledge
              </h3>
              <p className="mt-2 text-sm text-[#524E48]">
                Complete your inquiry below. All form submissions are addressed directly to{' '}
                <a
                  href={`mailto:${ORGANISATION_DETAILS.primaryEmail}`}
                  className="font-medium text-[#0B6E43] underline underline-offset-2"
                >
                  {ORGANISATION_DETAILS.primaryEmail}
                </a>
                .
              </p>

              {submittedBrief ? (
                <div className="mt-6 bg-[#F8F7F4] border border-[#0B6E43]/40 p-6 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#0B6E43]">
                    <Check className="w-4 h-4" />
                    <span>
                      Inquiry Addressed to {ORGANISATION_DETAILS.primaryEmail}
                    </span>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-sm text-[#1A1918] bg-white border border-[#E2DDD3] p-4 leading-relaxed">
                    {submittedBrief}
                  </pre>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B6E43] hover:bg-[#085433] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send to {ORGANISATION_DETAILS.primaryEmail}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy('brief', submittedBrief)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#1A1918] bg-white border border-[#E2DDD3] hover:border-[#0B6E43] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedKey === 'brief' ? (
                        <>
                          <Check className="w-4 h-4 text-[#0B6E43]" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Inquiry Brief</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedBrief(null)}
                      className="px-3 py-2 text-sm font-medium text-[#524E48] hover:text-[#1A1918] cursor-pointer"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="partner-name"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#524E48]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="partner-name"
                        type="text"
                        required
                        maxLength={120}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Thabo Mokoena"
                        className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DDD3] text-[#1A1918] focus:bg-white focus:border-[#0B6E43] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="partner-org"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#524E48]"
                      >
                        Organisation / Stakeholder
                      </label>
                      <input
                        id="partner-org"
                        type="text"
                        maxLength={120}
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        placeholder="e.g. Foundation, CSI, Municipal, Individual"
                        className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DDD3] text-[#1A1918] focus:bg-white focus:border-[#0B6E43] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="partner-email"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#524E48]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="partner-email"
                        type="email"
                        required
                        maxLength={160}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organisation.org"
                        className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DDD3] text-[#1A1918] focus:bg-white focus:border-[#0B6E43] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="partner-focus"
                        className="block text-xs font-semibold uppercase tracking-wide text-[#524E48]"
                      >
                        Partnership or Support Focus
                      </label>
                      <select
                        id="partner-focus"
                        value={focus}
                        onChange={(e) => {
                          const next = e.target.value as SupportFocus;
                          if (FOCUS_OPTIONS.includes(next)) {
                            setFocus(next);
                            onFocusChange(next);
                          }
                        }}
                        className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DDD3] text-[#1A1918] focus:bg-white focus:border-[#0B6E43] focus:outline-none"
                      >
                        {FOCUS_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="partner-message"
                      className="block text-xs font-semibold uppercase tracking-wide text-[#524E48]"
                    >
                      How Would You Like to Collaborate? *
                    </label>
                    <textarea
                      id="partner-message"
                      rows={4}
                      required
                      maxLength={1500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details on CSI alignment, patroller PPE or stipend sponsorship, household safety alarms, or disaster preparedness collaboration..."
                      className="mt-1.5 w-full px-3.5 py-2.5 text-sm bg-[#F8F7F4] border border-[#E2DDD3] text-[#1A1918] focus:bg-white focus:border-[#0B6E43] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-sm font-medium text-[#C93B2F] bg-[#C93B2F]/10 border border-[#C93B2F]/30 px-4 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 sm:gap-4">
                    <button
                      type="submit"
                      className="w-full sm:w-auto max-w-full px-6 py-3 text-sm font-semibold text-white bg-[#0B6E43] hover:bg-[#085433] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
                    >
                      Send Partnership Inquiry
                    </button>
                    <span className="text-xs text-[#524E48] break-all sm:break-normal">
                      Sent to {ORGANISATION_DETAILS.primaryEmail}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
