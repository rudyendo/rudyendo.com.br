import React, { useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  Briefcase,
  Building2,
  ClipboardCheck,
  FileSearch,
  FileSignature,
  Gavel,
  Scale,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import {
  OTHER_AREAS_CONTENT,
  PRACTICE_AREAS_HEADER,
  PRACTICE_PILLARS,
  PracticeAreaId,
  getCondominiosWhatsAppUrl,
  getLicitacoesWhatsAppUrl,
} from '../src/content';
import { trackWhatsAppClick } from '../src/tracking';

interface PracticeAreasProps {
  activeArea: PracticeAreaId;
  onSelectArea: (area: PracticeAreaId) => void;
  onRequestContact: (area: PracticeAreaId | 'outro') => void;
}

const serviceIconMap: Record<string, React.ReactNode> = {
  'analise-edital': <FileSearch className="w-6 h-6" aria-hidden="true" />,
  impugnacoes: <AlertOctagon className="w-6 h-6" aria-hidden="true" />,
  recursos: <Gavel className="w-6 h-6" aria-hidden="true" />,
  reequilibrio: <TrendingUp className="w-6 h-6" aria-hidden="true" />,
  'gestao-contratos': <FileSignature className="w-6 h-6" aria-hidden="true" />,
  sancoes: <ShieldAlert className="w-6 h-6" aria-hidden="true" />,
  'assessoria-sindico': <ShieldCheck className="w-6 h-6" aria-hidden="true" />,
  'cobranca-inadimplencia': <Wallet className="w-6 h-6" aria-hidden="true" />,
  'assembleias-convencao': <ClipboardCheck className="w-6 h-6" aria-hidden="true" />,
  'contratos-obras': <FileSignature className="w-6 h-6" aria-hidden="true" />,
  'conflitos-multas': <Users className="w-6 h-6" aria-hidden="true" />,
  'defesa-judicial': <Scale className="w-6 h-6" aria-hidden="true" />,
};

export const PracticeAreas: React.FC<PracticeAreasProps> = ({
  activeArea,
  onSelectArea,
  onRequestContact,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const selectedPillar =
    PRACTICE_PILLARS.find((pillar) => pillar.id === activeArea) ??
    PRACTICE_PILLARS[0];

  const handleExplorePillar = (area: PracticeAreaId) => {
    onSelectArea(area);
    const detailsEl = document.querySelector('#detalhes-atuacao');
    if (detailsEl) {
      detailsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getPillarWhatsAppUrl = (area: PracticeAreaId) =>
    area === 'licitacoes'
      ? getLicitacoesWhatsAppUrl()
      : getCondominiosWhatsAppUrl();

  return (
    <section id="atuacao" className="py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-5 sm:px-6 max-w-6xl">
        <div className="max-w-3xl mb-14">
          <p className="eyebrow-label text-[#912018] mb-3">
            {PRACTICE_AREAS_HEADER.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-5 text-balance leading-tight">
            {PRACTICE_AREAS_HEADER.title}
          </h2>
          <p className="text-base md:text-[17px] text-slate-700 leading-[1.68]">
            {PRACTICE_AREAS_HEADER.subtitle}
          </p>
        </div>

        {/* Two Predominant Practice Pillar Cards */}
        <div className="grid lg:grid-cols-2 gap-8 items-stretch mb-20">
          {PRACTICE_PILLARS.map((pillar) => {
            const isActive = pillar.id === activeArea;
            return (
              <article
                key={pillar.id}
                className={`flex flex-col rounded-2xl border overflow-hidden transition-colors bg-slate-50 ${
                  isActive
                    ? 'border-[#912018]/50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="aspect-[4/3] w-full bg-slate-900 overflow-hidden relative">
                  {!imgErrors[pillar.id] ? (
                    <img
                      src={pillar.imageUrl}
                      alt={pillar.imageAlt}
                      width={1200}
                      height={900}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [pillar.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#1A1A1A] to-[#451F19] flex flex-col items-center justify-center p-8 text-center text-white">
                      {pillar.id === 'licitacoes' ? (
                        <Gavel
                          className="w-12 h-12 text-[#e06c65] mb-3"
                          aria-hidden="true"
                        />
                      ) : (
                        <Building2
                          className="w-12 h-12 text-[#e06c65] mb-3"
                          aria-hidden="true"
                        />
                      )}
                      <span className="font-semibold text-lg">{pillar.title}</span>
                    </div>
                  )}
                </div>

                <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 mb-2">
                      <span className="num-display text-[#912018]">
                        {pillar.number}.
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{pillar.audience}</span>
                    </div>

                    <h3 className="text-2xl font-semibold text-slate-900 mb-3 leading-snug">
                      {pillar.title}
                    </h3>

                    <p className="text-slate-700 leading-[1.68] text-base md:text-[17px] mb-5">
                      {pillar.summary}
                    </p>

                    <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-slate-700 mb-5">
                      {pillar.services.map((service) => (
                        <li key={service.id} className="leading-snug">
                          · {service.title}
                        </li>
                      ))}
                    </ul>

                    <p className="text-xs sm:text-sm text-slate-500 pt-4 border-t border-slate-200">
                      {pillar.legalBasis}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => handleExplorePillar(pillar.id)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] bg-[#912018] text-white font-semibold rounded-xl hover:bg-[#451F19] transition-colors text-sm sm:text-base whitespace-nowrap shrink-0"
                    >
                      <span>Ver serviços da área</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>

                    <a
                      href={getPillarWhatsAppUrl(pillar.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(`pillar_${pillar.id}`)}
                      className="inline-flex items-center justify-center px-5 py-3 min-h-[46px] bg-white text-slate-900 font-semibold rounded-xl border border-slate-300 hover:border-[#912018] hover:text-[#912018] transition-colors text-sm sm:text-base whitespace-nowrap shrink-0"
                    >
                      {pillar.ctaLabel}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive Service Explorer */}
        <div
          id="detalhes-atuacao"
          className="pt-12 border-t border-slate-200 scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="eyebrow-label text-[#912018] mb-2">
                Escopo das frentes predominantes
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight">
                {selectedPillar.title}
              </h3>
              <p className="text-slate-600 mt-2 text-base">
                {selectedPillar.audience}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Selecionar área de atuação para ver os serviços"
              className="inline-flex p-1.5 bg-slate-100 rounded-xl border border-slate-200 self-start lg:self-auto"
            >
              {PRACTICE_PILLARS.map((pillar) => {
                const isSelected = pillar.id === selectedPillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onSelectArea(pillar.id)}
                    className={`px-4 py-2.5 min-h-[42px] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-white text-[#912018] shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    {pillar.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            role="tabpanel"
            aria-label={selectedPillar.title}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {selectedPillar.services.map((service, index) => (
              <article
                key={service.id}
                className="p-6 sm:p-7 border border-slate-200 rounded-2xl bg-slate-50/70 hover:border-[#912018]/40 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-[#912018]">{serviceIconMap[service.id]}</div>
                  <span className="num-display text-xs text-slate-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h4 className="text-[18px] font-semibold text-slate-900 mb-2.5 leading-snug">
                  {service.title}
                </h4>
                <p className="text-slate-700 leading-[1.65] text-base">
                  {service.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-[#1A1A1A] text-white p-7 sm:p-9 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-5 max-w-3xl">
              <div className="w-12 h-12 rounded-xl bg-[#912018]/25 text-[#e06c65] flex items-center justify-center shrink-0">
                <Briefcase className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-semibold text-white mb-2">
                  {selectedPillar.highlightTitle}
                </h4>
                <p className="text-slate-300 leading-[1.65] text-base">
                  {selectedPillar.highlightDescription}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onRequestContact(selectedPillar.id)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] bg-[#912018] text-white font-semibold rounded-xl hover:bg-[#451F19] transition-colors text-sm sm:text-base whitespace-nowrap"
              >
                <span>Solicitar proposta na área</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href={getPillarWhatsAppUrl(selectedPillar.id)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick(`escopo_${selectedPillar.id}`)
                }
                className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/15 transition-colors text-sm whitespace-nowrap"
              >
                Falar pelo WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Complementary Practice Areas */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="eyebrow-label text-[#912018] mb-2">
                {OTHER_AREAS_CONTENT.eyebrow}
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-slate-900 leading-tight mb-3">
                {OTHER_AREAS_CONTENT.title}
              </h3>
              <p className="text-slate-700 leading-[1.65] text-base">
                {OTHER_AREAS_CONTENT.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onRequestContact('outro')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] bg-slate-100 text-slate-900 font-semibold rounded-xl border border-slate-300 hover:border-[#912018] hover:text-[#912018] transition-colors text-sm sm:text-base whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <span>{OTHER_AREAS_CONTENT.ctaLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {OTHER_AREAS_CONTENT.items.map((item, idx) => (
              <div key={idx} className="pt-5 border-t border-slate-300">
                <h4 className="text-lg font-semibold text-slate-900 mb-2.5">
                  {item.title}
                </h4>
                <p className="text-slate-700 leading-[1.65] text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
