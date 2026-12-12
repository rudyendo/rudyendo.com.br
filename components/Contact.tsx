import React, { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import {
  CONTACT_CONTENT,
  PracticeAreaId,
  SITE_CONFIG,
  getWhatsAppUrl,
} from '../src/content';
import {
  formatWhatsAppMask,
  getUtmParams,
  isValidWhatsApp,
  submitLeadForm,
  trackGenerateLead,
  trackWhatsAppClick,
} from '../src/tracking';

type ContactArea = PracticeAreaId | 'outro';

interface ContactProps {
  selectedArea: ContactArea;
  onAreaChange: (area: ContactArea) => void;
  onOpenPrivacy: () => void;
}

export const Contact: React.FC<ContactProps> = ({
  selectedArea,
  onAreaChange,
  onOpenPrivacy,
}) => {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [organizacao, setOrganizacao] = useState('');
  const [cidadeUf, setCidadeUf] = useState('');
  const [assunto, setAssunto] = useState('');
  const [urgencia, setUrgencia] = useState('Atendimento regular');
  const [mensagem, setMensagem] = useState('');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const utms = getUtmParams();
  const subjectOptions = CONTACT_CONTENT.subjectOptionsByArea[selectedArea];

  useEffect(() => {
    setAssunto('');
  }, [selectedArea]);

  const buildWhatsAppSummaryUrl = () => {
    const areaLabel =
      CONTACT_CONTENT.areaOptions.find((a) => a.value === selectedArea)?.label ??
      selectedArea;
    const parts = [
      `Olá! Entro em contato pelo site da Rudy Endo Advocacia (${areaLabel}).`,
    ];
    if (nome.trim()) parts.push(`Nome: ${nome.trim()}`);
    if (organizacao.trim()) {
      const orgLabel =
        selectedArea === 'condominios' ? 'Condomínio / Administradora' : 'Empresa / Organização';
      parts.push(`${orgLabel}: ${organizacao.trim()}`);
    }
    if (cidadeUf.trim()) parts.push(`Cidade/UF: ${cidadeUf.trim()}`);
    if (assunto) parts.push(`Assunto: ${assunto}`);
    if (urgencia) parts.push(`Prioridade: ${urgencia}`);
    if (mensagem.trim()) parts.push(`Resumo: ${mensagem.trim()}`);
    return getWhatsAppUrl(parts.join('\n'));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    if (honeypot) return;

    if (!nome.trim() || !whatsapp.trim() || !cidadeUf.trim() || !assunto) {
      setErrorMsg('Preencha todos os campos obrigatórios marcados com *.');
      return;
    }

    if (!isValidWhatsApp(whatsapp)) {
      setErrorMsg('Informe um número de WhatsApp válido com DDD.');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Informe um endereço de e-mail válido.');
      return;
    }

    if (!consent) {
      setErrorMsg('É necessário concordar com a Política de Privacidade.');
      return;
    }

    setLoading(true);
    try {
      await submitLeadForm({
        origem: 'institucional-contato',
        pagina: 'institucional',
        area: selectedArea,
        nome: nome.trim(),
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        organizacao: organizacao.trim(),
        cidade_uf: cidadeUf.trim(),
        assunto,
        urgencia,
        mensagem: mensagem.trim(),
        lgpd_consent: true,
        utm_source: utms.utm_source,
        utm_medium: utms.utm_medium,
        utm_campaign: utms.utm_campaign,
      });
      trackGenerateLead(selectedArea, urgencia);
      setSubmitted(true);
    } catch (err) {
      if (err instanceof Error && err.message === 'ENDPOINT_NOT_CONFIGURED') {
        setErrorMsg(
          'O envio direto pelo formulário ainda não está conectado a um servidor. Clique abaixo para enviar este resumo preenchido diretamente pelo WhatsApp.'
        );
      } else {
        setErrorMsg(
          'Não foi possível enviar sua mensagem agora. Você pode encaminhar os dados diretamente pelo WhatsApp.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const orgFieldLabel =
    selectedArea === 'condominios'
      ? 'Condomínio ou Administradora'
      : selectedArea === 'licitacoes'
        ? 'Empresa / Razão Social'
        : 'Empresa ou Condomínio (opcional)';

  const orgPlaceholder =
    selectedArea === 'condominios'
      ? 'Nome do condomínio ou administradora'
      : 'Razão social ou nome fantasia';

  const messagePlaceholder =
    selectedArea === 'condominios'
      ? 'Descreva brevemente a demanda (inadimplência, assembleia, convenção, contrato, conflito interno)'
      : selectedArea === 'licitacoes'
        ? 'Informe o órgão, número do edital/pregão, fase atual ou questão contratual'
        : 'Conte brevemente como o escritório pode ajudar';

  return (
    <section id="contato" className="py-20 lg:py-24 bg-slate-950 text-white">
      <div className="container mx-auto px-5 sm:px-6 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          <div className="lg:w-5/12">
            <p className="eyebrow-label text-[#e06c65] mb-3">
              {CONTACT_CONTENT.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold mb-4 text-white text-balance">
              {CONTACT_CONTENT.title}
            </h2>
            <p className="text-slate-300 mb-10 text-base md:text-[17px] leading-[1.68]">
              {CONTACT_CONTENT.description}
            </p>

            <div className="space-y-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('contato_canal')}
                className="flex items-start gap-4 group rounded-2xl p-4 bg-white/5 border border-white/10 hover:border-[#912018]/60 transition-colors"
              >
                <div className="w-11 h-11 bg-[#912018]/20 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#e06c65]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">WhatsApp</p>
                  <p className="text-base sm:text-lg font-semibold text-white group-hover:underline">
                    {SITE_CONFIG.CONTACT_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.CONTACT_INFO.email}`}
                className="flex items-start gap-4 group rounded-2xl p-4 bg-white/5 border border-white/10 hover:border-[#912018]/60 transition-colors"
              >
                <div className="w-11 h-11 bg-[#912018]/20 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#e06c65]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">E-mail</p>
                  <p className="text-base sm:text-lg font-semibold text-white group-hover:underline break-all">
                    {SITE_CONFIG.CONTACT_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={SITE_CONFIG.CONTACT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group rounded-2xl p-4 bg-white/5 border border-white/10 hover:border-[#912018]/60 transition-colors"
              >
                <div className="w-11 h-11 bg-[#912018]/20 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#e06c65]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Sede em Natal/RN</p>
                  <p className="text-sm sm:text-base font-medium text-white group-hover:underline leading-relaxed">
                    {SITE_CONFIG.CONTACT_INFO.address}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 rounded-2xl p-4 bg-white/5 border border-white/10">
                <div className="w-11 h-11 bg-[#912018]/20 rounded-xl flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#e06c65]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">
                    Horário de atendimento
                  </p>
                  <p className="text-sm sm:text-base font-medium text-slate-200 leading-relaxed">
                    {SITE_CONFIG.CONTACT_INFO.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-7/12">
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl text-slate-900">
              {submitted ? (
                <div className="text-center py-12 px-4">
                  <div className="w-16 h-16 bg-[#912018]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-9 h-9 text-[#912018]" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
                    {CONTACT_CONTENT.thankYou.title}
                  </h3>
                  <p className="text-slate-700 mb-8 max-w-md mx-auto leading-[1.65] text-base md:text-[17px]">
                    {CONTACT_CONTENT.thankYou.text}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href={buildWhatsAppSummaryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick('contato_obrigado')}
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] bg-[#912018] text-white font-semibold rounded-xl hover:bg-[#451F19] transition-colors text-base w-full sm:w-auto"
                    >
                      <span>{CONTACT_CONTENT.thankYou.whatsappLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-sm font-semibold text-slate-600 hover:text-slate-900 underline py-2"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <input
                    type="text"
                    name="_gotcha"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  {/* Practice Area Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-slate-800 mb-2">
                      Área de atendimento *
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Área de atendimento"
                      className="grid sm:grid-cols-3 gap-2"
                    >
                      {CONTACT_CONTENT.areaOptions.map((option) => {
                        const isSelected = selectedArea === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() =>
                              onAreaChange(option.value as ContactArea)
                            }
                            className={`px-3.5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold rounded-xl border text-center transition-colors ${
                              isSelected
                                ? 'bg-[#912018] text-white border-[#912018]'
                                : 'bg-slate-50 text-slate-800 border-slate-300 hover:border-slate-400'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contato-nome"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Nome completo *
                      </label>
                      <input
                        id="contato-nome"
                        name="nome"
                        type="text"
                        required
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        placeholder="Seu nome"
                        className="w-full px-4 py-3 min-h-[46px] bg-slate-50 border border-slate-300 rounded-xl focus:border-[#912018] focus:outline-none text-slate-900 text-base"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contato-whatsapp"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        WhatsApp *
                      </label>
                      <input
                        id="contato-whatsapp"
                        name="whatsapp"
                        type="tel"
                        inputMode="numeric"
                        required
                        value={whatsapp}
                        onChange={(e) =>
                          setWhatsapp(formatWhatsAppMask(e.target.value))
                        }
                        placeholder="(84) 90000-0000"
                        className="w-full px-4 py-3 min-h-[46px] bg-slate-50 border border-slate-300 rounded-xl focus:border-[#912018] focus:outline-none text-slate-900 text-base"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contato-email"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        E-mail
                      </label>
                      <input
                        id="contato-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="voce@organizacao.com.br"
                        className="w-full px-4 py-3 min-h-[46px] bg-slate-50 border border-slate-300 rounded-xl focus:border-[#912018] focus:outline-none text-slate-900 text-base"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contato-cidade"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Cidade/UF *
                      </label>
                      <input
                        id="contato-cidade"
                        name="cidade_uf"
                        type="text"
                        required
                        value={cidadeUf}
                        onChange={(e) => setCidadeUf(e.target.value)}
                        placeholder="Ex: Natal/RN"
                        className="w-full px-4 py-3 min-h-[46px] bg-slate-50 border border-slate-300 rounded-xl focus:border-[#912018] focus:outline-none text-slate-900 text-base"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contato-organizacao"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      {orgFieldLabel}
                    </label>
                    <input
                      id="contato-organizacao"
                      name="organizacao"
                      type="text"
                      value={organizacao}
                      onChange={(e) => setOrganizacao(e.target.value)}
                      placeholder={orgPlaceholder}
                      className="w-full px-4 py-3 min-h-[46px] bg-slate-50 border border-slate-300 rounded-xl focus:border-[#912018] focus:outline-none text-slate-900 text-base"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contato-assunto"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Assunto principal *
                      </label>
                      <select
                        id="contato-assunto"
                        name="assunto"
                        required
                        value={assunto}
                        onChange={(e) => setAssunto(e.target.value)}
                        className="w-full px-4 py-3 min-h-[46px] bg-slate-50 border border-slate-300 rounded-xl focus:border-[#912018] focus:outline-none text-slate-900 text-base"
                      >
                        <option value="" disabled>
                          Selecione o assunto
                        </option>
                        {subjectOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contato-urgencia"
                        className="block text-xs font-semibold text-slate-800 mb-1.5"
                      >
                        Prioridade / Prazo
                      </label>
                      <select
                        id="contato-urgencia"
                        name="urgencia"
                        value={urgencia}
                        onChange={(e) => setUrgencia(e.target.value)}
                        className="w-full px-4 py-3 min-h-[46px] bg-slate-50 border border-slate-300 rounded-xl focus:border-[#912018] focus:outline-none text-slate-900 text-base"
                      >
                        {CONTACT_CONTENT.urgencyOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contato-mensagem"
                      className="block text-xs font-semibold text-slate-800 mb-1.5"
                    >
                      Resumo do caso
                    </label>
                    <textarea
                      id="contato-mensagem"
                      name="mensagem"
                      rows={3}
                      value={mensagem}
                      onChange={(e) => setMensagem(e.target.value)}
                      placeholder={messagePlaceholder}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-xl focus:border-[#912018] focus:outline-none text-slate-900 text-base"
                    />
                  </div>

                  <div className="flex items-start gap-3 pt-1">
                    <input
                      id="contato-consent"
                      name="lgpd_consent"
                      type="checkbox"
                      required
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-slate-400 text-[#912018] focus:ring-[#912018] shrink-0"
                    />
                    <label
                      htmlFor="contato-consent"
                      className="text-xs sm:text-sm text-slate-700 leading-relaxed"
                    >
                      Li e concordo com a{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="underline text-[#912018] hover:text-[#451F19] font-semibold"
                      >
                        Política de Privacidade
                      </button>{' '}
                      *
                    </label>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs sm:text-sm flex items-start gap-2.5"
                    >
                      <AlertCircle
                        className="w-4 h-4 text-[#912018] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p>{errorMsg}</p>
                        <a
                          href={buildWhatsAppSummaryUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackWhatsAppClick('contato_erro')}
                          className="inline-block mt-1.5 font-semibold underline text-[#912018]"
                        >
                          {CONTACT_CONTENT.whatsappFallbackLabel}
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 py-3.5 px-6 min-h-[52px] bg-[#912018] text-white font-semibold rounded-xl hover:bg-[#451F19] transition-colors flex items-center justify-center gap-2.5 shadow-md disabled:opacity-70 text-base"
                    >
                      {loading ? (
                        <>
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Enviando...</span>
                        </>
                      ) : (
                        <>
                          <span>{CONTACT_CONTENT.submitLabel}</span>
                          <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </>
                      )}
                    </button>

                    <a
                      href={buildWhatsAppSummaryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick('contato_resumo_whatsapp')}
                      className="py-3.5 px-5 min-h-[52px] bg-slate-100 text-slate-900 font-semibold rounded-xl border border-slate-300 hover:border-[#912018] hover:text-[#912018] transition-colors inline-flex items-center justify-center text-sm sm:text-base whitespace-nowrap shrink-0"
                    >
                      {CONTACT_CONTENT.whatsappFallbackLabel}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
