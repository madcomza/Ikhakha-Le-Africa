import {useEffect, useRef, useState} from 'react';
import {ExternalLink, RefreshCw} from 'lucide-react';
import {HORIZONTAL_LOGO_PATH, ORGANISATION_DETAILS} from '../data/content';
import {SectionReveal} from './SectionReveal';
import {ShieldGeometryBand} from './ShieldGeometryBand';

type FacebookTab = 'timeline' | 'events';

export function FacebookFeedSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeTab, setActiveTab] = useState<FacebookTab>('timeline');
  const [embedWidth, setEmbedWidth] = useState<number>(500);
  const [reloadNonce, setReloadNonce] = useState<number>(0);

  // Measure container width cleanly so Facebook's plugin adapts without horizontal overflow
  useEffect(() => {
    const updateWidth = () => {
      const el = containerRef.current;
      if (!el) return;
      const clamped = Math.max(280, Math.min(500, Math.floor(el.clientWidth)));
      setEmbedWidth(clamped);
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const canonicalFacebookUrl = 'https://www.facebook.com/profile.php?id=61569868593120';
  const pluginSrc = `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(
    canonicalFacebookUrl,
  )}&tabs=${activeTab}&width=${embedWidth}&height=560&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true&appId=&_r=${reloadNonce}`;

  return (
    <section
      id="facebook-feed"
      className="bg-[#F8F7F4] py-16 lg:py-24 border-b border-[#E2DDD3]"
    >
      <SectionReveal className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b border-[#E2DDD3]">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#7D5830]">
              Community Updates · Live Social Feed
            </p>
            <h2
              className="mt-2 font-serif text-3xl lg:text-4xl font-semibold text-[#1A1918] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Follow Ikhaka Le Africa on Facebook
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div
              role="tablist"
              aria-label="Select Facebook feed tab"
              className="flex items-center gap-1 p-1 bg-[#EFECE5] border border-[#E2DDD3]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'timeline'}
                onClick={() => setActiveTab('timeline')}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43] ${
                  activeTab === 'timeline'
                    ? 'bg-[#0B6E43] text-white'
                    : 'text-[#524E48] hover:text-[#1A1918]'
                }`}
              >
                Timeline
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'events'}
                onClick={() => setActiveTab('events')}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43] ${
                  activeTab === 'events'
                    ? 'bg-[#0B6E43] text-white'
                    : 'text-[#524E48] hover:text-[#1A1918]'
                }`}
              >
                Events
              </button>
            </div>

            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              aria-label="Refresh Facebook feed"
              className="inline-flex items-center justify-center w-10 h-10 bg-white border border-[#E2DDD3] hover:border-[#0B6E43] text-[#1A1918] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6E43]"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Context & Direct Profile Card */}
          <div className="lg:col-span-5 bg-white border border-[#E2DDD3] flex flex-col justify-between">
            <div>
              <ShieldGeometryBand />
              <div className="p-7 lg:p-8">
                <img
                  src={HORIZONTAL_LOGO_PATH}
                  alt="Ikhaka Le Africa — Community Safety"
                  referrerPolicy="no-referrer"
                  className="h-12 w-auto object-contain"
                />

                <h3 className="mt-6 font-serif text-2xl font-semibold text-[#1A1918]">
                  Latest Field Activity &amp; Neighbourhood Notices
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#524E48]">
                  Follow our official Facebook profile for day-to-day volunteer patrols,
                  pedestrian crossing activations, community awareness campaigns, and disaster
                  response updates across Gqeberha and Nelson Mandela Bay.
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E2DDD3] space-y-3 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                      Profile
                    </dt>
                    <dd className="font-medium text-[#1A1918]">Ikhaka Le Africa</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                      Region
                    </dt>
                    <dd className="text-[#524E48]">Gqeberha, Eastern Cape</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-[#524E48]">
                      Parent NPC
                    </dt>
                    <dd className="text-[#524E48]">Lahabitat Foundation NPC</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="px-7 pb-7 lg:px-8 lg:pb-8 space-y-3">
              <a
                href={ORGANISATION_DETAILS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B6E43] hover:bg-[#085433] transition-colors duration-150 inline-flex items-center justify-center gap-2"
              >
                <span>Open Facebook Profile</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-xs text-[#524E48] leading-relaxed">
                If your browser blocks embedded social plugins or you are not signed into
                Facebook, use the button above to view posts directly on Facebook.
              </p>
            </div>
          </div>

          {/* Right Official Facebook Page Plugin Embed */}
          <div className="lg:col-span-7 bg-white border border-[#E2DDD3] p-5 sm:p-7 flex flex-col justify-between">
            <div
              ref={containerRef}
              className="w-full flex flex-col items-center justify-center min-h-[560px] bg-[#F8F7F4] border border-[#E2DDD3] overflow-hidden"
            >
              <iframe
                key={`${activeTab}-${embedWidth}-${reloadNonce}`}
                title="Ikhaka Le Africa Official Facebook Feed"
                src={pluginSrc}
                width={embedWidth}
                height={560}
                style={{border: 'none', overflow: 'hidden'}}
                scrolling="no"
                frameBorder="0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>

            <div className="mt-4 pt-4 border-t border-[#E2DDD3] flex flex-wrap items-center justify-between gap-3 text-xs text-[#524E48]">
              <span>
                Source: Official Facebook Feed ({activeTab === 'timeline' ? 'Timeline' : 'Events'})
              </span>
              <a
                href={ORGANISATION_DETAILS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0B6E43] hover:underline"
              >
                <span>View directly on web.facebook.com</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
