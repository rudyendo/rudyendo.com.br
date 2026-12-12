import React, { useState } from 'react';
import { CheckCircle2, Scale, Users } from 'lucide-react';
import { ABOUT_CONTENT, SITE_CONFIG } from '../src/content';

export const About: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="sobre"
      className="py-20 lg:py-24 bg-white border-t border-slate-200/80"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-6xl">
        {/* Firm & Team Introduction */}
        <div className="max-w-4xl mb-14 pb-12 border-b border-slate-200">
          <p className="eyebrow-label text-[#912018] mb-3">
            {ABOUT_CONTENT.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-3 text-balance">
            {ABOUT_CONTENT.title}
          </h2>
          <p className="text-sm text-slate-600 mb-6 flex items-center gap-2">
            <Users className="w-4 h-4 text-[#912018] shrink-0" aria-hidden="true" />
            <span>{ABOUT_CONTENT.societyLine}</span>
          </p>
          <div className="space-y-4 text-base md:text-[17px] text-slate-700 leading-[1.68]">
            {ABOUT_CONTENT.firmParagraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Managing Partner Photo + Curricular History */}
        <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-16">
          <div className="w-full lg:w-5/12 flex">
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 w-full min-h-[380px] lg:h-full">
              {!imgError ? (
                <img
                  src={SITE_CONFIG.BRANDING.aboutImageUrl}
                  alt={SITE_CONFIG.BRANDING.aboutImageAlt}
                  width={1213}
                  height={1297}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-slate-900 via-[#1A1A1A] to-[#451F19] flex flex-col items-center justify-center p-8 text-center text-white">
                  <Scale
                    className="w-12 h-12 text-[#e06c65] mb-4"
                    aria-hidden="true"
                  />
                  <p className="font-semibold text-2xl mb-1">Dr. Rudy Endo</p>
                  <p className="text-sm text-slate-300">
                    {SITE_CONFIG.BRANDING.oabLawyer}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="w-full lg:w-7/12 flex flex-col justify-center">
            <p className="eyebrow-label text-[#912018] mb-2">
              Coordenação técnica
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-1.5">
              {ABOUT_CONTENT.founderHeading}
            </h3>
            <p className="text-base md:text-[17px] font-semibold text-[#912018] mb-6">
              {ABOUT_CONTENT.founderRole}
            </p>

            <div className="space-y-4 text-base md:text-[17px] text-slate-700 leading-[1.68] mb-8">
              {ABOUT_CONTENT.founderParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-200">
              <h4 className="text-[18px] sm:text-[19px] font-semibold text-slate-900 mb-4">
                {ABOUT_CONTENT.credentialsTitle}
              </h4>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {ABOUT_CONTENT.credentials.map((item, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-[#912018] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-slate-700 font-medium text-sm sm:text-base leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
