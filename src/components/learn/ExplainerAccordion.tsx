import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { ExplainerComparison } from '../../types/nfl';

interface ExplainerAccordionProps {
  items: ExplainerComparison[];
}

export function ExplainerAccordion({ items }: ExplainerAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded = openIds.length === items.length;

  const toggleAll = () => {
    setOpenIds(allExpanded ? [] : items.map((item) => item.id));
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#6B5B57]">
            Quick Decoder
          </p>
          <h2 className="mt-2.5 font-serif italic font-medium text-3xl sm:text-4xl tracking-[-0.02em] text-[#261816]">
            Wait… What Just Happened?
          </h2>
          <p className="mt-2 text-base text-[#6B5B57] max-w-xl">
            The look-alike calls that confuse almost everyone at first — select any pair to compare.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="text-xs font-medium uppercase tracking-[0.14em] text-[#5B1822] hover:text-[#431018] self-start sm:self-end py-2 cursor-pointer transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      <div className="divide-y divide-[#261816]/12 border-y border-[#261816]/12">
        {items.map((item, idx) => {
          const isOpen = openIds.includes(item.id);
          const panelId = `explainer-panel-${item.id}`;
          const buttonId = `explainer-btn-${item.id}`;

          return (
            <div key={item.id}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                    <span className="text-xs font-medium text-[#6B5B57] tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif italic text-xl sm:text-2xl text-[#261816] group-hover:text-[#5B1822] transition-colors duration-150">
                      {item.title}
                    </span>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-full border border-[#261816]/15 flex items-center justify-center shrink-0 text-[#261816] group-hover:border-[#5B1822] group-hover:text-[#5B1822] transition-all duration-200 ${
                      isOpen ? 'bg-[#5B1822] text-[#FAF6F0] border-[#5B1822] group-hover:text-[#FAF6F0]' : ''
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 stroke-[1.75] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </h3>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="pb-7 pl-0 sm:pl-10 pr-2"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 bg-[#FFFDF9] border border-[#261816]/10 rounded-xl p-5 sm:p-7">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5B1822]">
                        {item.leftTerm}
                      </p>
                      <p className="mt-2 text-sm sm:text-[15px] text-[#261816]/90 leading-relaxed">
                        {item.leftSummary}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-[#261816]/10 md:pt-0 md:border-t-0 md:border-l md:pl-8">
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6D7051]">
                        {item.rightTerm}
                      </p>
                      <p className="mt-2 text-sm sm:text-[15px] text-[#261816]/90 leading-relaxed">
                        {item.rightSummary}
                      </p>
                    </div>

                    <div className="md:col-span-2 pt-4 border-t border-[#261816]/10 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3">
                      <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#6B5B57] shrink-0">
                        Quick tell:
                      </span>
                      <p className="text-sm font-medium text-[#261816]">
                        {item.spotTheDifference}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
