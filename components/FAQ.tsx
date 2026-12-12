import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_CONTENT, FaqCategory } from '../src/content';

export const FAQ: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('Todas');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const filteredItems =
    selectedCategory === 'Todas'
      ? FAQ_CONTENT.items
      : FAQ_CONTENT.items.filter((item) => item.category === selectedCategory);

  const handleCategoryChange = (category: FaqCategory) => {
    setSelectedCategory(category);
    setOpenIndex(0);
  };

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="duvidas" className="py-20 lg:py-24 bg-slate-50">
      <div className="container mx-auto px-5 sm:px-6 max-w-4xl">
        <div className="text-center mb-10">
          <p className="eyebrow-label text-[#912018] mb-3">
            {FAQ_CONTENT.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 mb-4 text-balance">
            {FAQ_CONTENT.title}
          </h2>
          <div className="w-16 h-1 bg-[#912018] mx-auto" />
        </div>

        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="Filtrar dúvidas por área"
            className="inline-flex flex-wrap justify-center gap-1 p-1.5 bg-slate-200/70 rounded-xl border border-slate-200"
          >
            {FAQ_CONTENT.categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 min-h-[40px] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-white text-[#912018] shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          {filteredItems.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={`${item.category}-${item.question}`}
                className="border border-slate-200 rounded-2xl bg-white overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors min-h-[56px]"
                  >
                    <div>
                      <span className="block text-xs font-medium text-[#912018] mb-1">
                        {item.category}
                      </span>
                      <span className="font-sans text-[17px] sm:text-[18px] font-semibold text-slate-900 leading-snug">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#912018] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 pt-3 text-slate-700 leading-[1.68] text-base border-t border-slate-200/80"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
