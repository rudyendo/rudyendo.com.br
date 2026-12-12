import React from 'react';
import { HOW_WE_WORK_CONTENT } from '../src/content';

export const HowWeWork: React.FC = () => {
  return (
    <section id="como-atuamos" className="py-20 lg:py-24 bg-slate-50 border-t border-slate-200/80">
      <div className="container mx-auto px-5 sm:px-6 max-w-6xl">
        <div className="max-w-3xl mb-14">
          <p className="eyebrow-label text-[#912018] mb-3">
            {HOW_WE_WORK_CONTENT.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-4 text-balance">
            {HOW_WE_WORK_CONTENT.title}
          </h2>
          <p className="text-base md:text-[17px] text-slate-700 leading-[1.68]">
            {HOW_WE_WORK_CONTENT.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {HOW_WE_WORK_CONTENT.steps.map((step) => (
            <article
              key={step.number}
              className="bg-white border border-slate-200 rounded-2xl p-7"
            >
              <span className="inline-block num-display text-2xl text-[#912018] mb-3">
                {step.number}.
              </span>
              <h3 className="text-[18px] sm:text-[19px] font-semibold text-slate-900 mb-3 leading-snug">
                {step.title}
              </h3>
              <p className="text-slate-700 leading-[1.65] text-base">
                {step.description}
              </p>
            </article>
          ))}
        </div>

        <div className="pt-12 border-t border-slate-200">
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-8">
            {HOW_WE_WORK_CONTENT.modelsTitle}
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {HOW_WE_WORK_CONTENT.models.map((model, idx) => (
              <div
                key={idx}
                className="pt-5 border-t border-slate-300"
              >
                <h4 className="text-lg font-semibold text-slate-900 mb-2.5">
                  {model.title}
                </h4>
                <p className="text-slate-700 leading-[1.65] text-base">
                  {model.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-12 border-t border-slate-200">
          <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-8">
            {HOW_WE_WORK_CONTENT.coverageTitle}
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {HOW_WE_WORK_CONTENT.coverageItems.map((item, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-7">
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
