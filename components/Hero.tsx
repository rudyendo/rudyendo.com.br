import React, { useState } from 'react';
import { ArrowRight, Scale } from 'lucide-react';
import { HERO_CONTENT, SITE_CONFIG, getWhatsAppUrl } from '../src/content';
import { trackWhatsAppClick } from '../src/tracking';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  const handleScrollToAreas = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#atuacao');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[620px] lg:min-h-[86vh] flex items-center overflow-hidden bg-[#1A1A1A] pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="absolute inset-0 z-0">
        {!imgError && SITE_CONFIG.BRANDING.heroImageUrl ? (
          <img
            src={SITE_CONFIG.BRANDING.heroImageUrl}
            alt="Sala de reuniões do escritório Rudy Endo Advocacia em Natal/RN, especializado em licitações públicas e direito condominial"
            width={1600}
            height={900}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover opacity-55"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#1A1A1A] via-[#261614] to-[#1A1A1A] flex items-center justify-end pr-16 opacity-60">
            <Scale className="w-40 h-40 text-white/5" aria-hidden="true" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/95 via-[#1A1A1A]/80 to-[#1A1A1A]/40" />
      </div>

      <div className="container mx-auto px-5 sm:px-6 relative z-10 max-w-6xl">
        <div className="max-w-3xl">
          <p className="eyebrow-label text-[#e06c65] mb-5">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold text-white leading-[1.12] mb-6 text-balance">
            {HERO_CONTENT.titleLine1}{' '}
            <span className="text-[#e06c65]">{HERO_CONTENT.titleLine2}</span>
          </h1>

          <p className="text-base md:text-[17px] text-slate-200 mb-9 leading-[1.68] max-w-2xl">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('hero')}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] bg-[#912018] text-white font-semibold rounded-xl hover:bg-[#451F19] transition-colors shadow-lg text-base text-center sm:whitespace-nowrap shrink-0"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#atuacao"
              onClick={handleScrollToAreas}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] bg-white/5 text-white font-semibold rounded-xl border border-white/25 hover:bg-white/10 transition-colors text-base text-center sm:whitespace-nowrap shrink-0"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
            </a>
          </div>

          <p className="mt-8 text-sm sm:text-[15px] text-slate-300 leading-[1.7] max-w-2xl">
            {HERO_CONTENT.supportItems.map((item, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && (
                  <span aria-hidden="true" className="mx-2.5 text-slate-500">
                    ·
                  </span>
                )}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
};
