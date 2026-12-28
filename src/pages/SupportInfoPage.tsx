import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SUPPORT_PAGE_CONTENT } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import type { SupportPageSlug } from '../types/store';

interface SupportInfoPageProps {
  topic: SupportPageSlug;
}

const TOPIC_TABS: { id: SupportPageSlug; label: string }[] = [
  { id: 'shipping', label: 'Shipping' },
  { id: 'returns', label: 'Returns' },
  { id: 'warranty', label: 'Warranty' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms' },
];

export function SupportInfoPage({ topic }: SupportInfoPageProps) {
  const { navigate } = useStore();
  const [openFaq, setOpenFaq] = useState<number>(0);
  const content = SUPPORT_PAGE_CONTENT[topic];

  return (
    <div className="py-12 md:py-20">
      <div className="container-nexora max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#82978B]">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="cursor-pointer hover:text-[#C4F54A]"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-[#F5F7F3]">{content.title}</span>
        </nav>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F7F3] sm:text-4xl">
          {content.title}
        </h1>
        <p className="mt-3 text-base text-[#B7C5BC]">{content.subtitle}</p>

        {/* Interactive Topic Switcher */}
        <div className="mt-8 flex flex-wrap gap-2">
          {TOPIC_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate({ page: 'support', topic: tab.id })}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                tab.id === topic
                  ? 'bg-[#C4F54A] text-[#04120E]'
                  : 'border border-[#30483A] bg-[#0C251C] text-[#B7C5BC] hover:border-[#C4F54A] hover:text-[#F5F7F3]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body Content */}
        <div className="mt-10 rounded-[22px] border border-[#30483A] bg-[#0C251C] p-6 sm:p-10">
          {topic === 'faqs' ? (
            <div className="divide-y divide-[#30483A]/70">
              {FAQ_ITEMS.map((item, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      aria-expanded={open}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#F5F7F3] hover:text-[#C4F54A]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#82978B] transition-transform ${
                          open ? 'rotate-180 text-[#C4F54A]' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <p className="pb-5 text-sm leading-relaxed text-[#B7C5BC]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-8">
              {content.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-lg font-bold text-[#F5F7F3]">{section.heading}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#B7C5BC]">{section.body}</p>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
