import { ArrowRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ImageWithFallback } from '../components/ImageWithFallback';

const PILLARS = [
  {
    icon: Layers,
    title: 'Brand Mission',
    body: 'Nexora Supply focuses on uncluttered electronics, audio hardware, and daily carry accessories engineered to integrate quietly into modern desks and routines.',
  },
  {
    icon: Compass,
    title: 'Selection Philosophy',
    body: 'Every item enters the catalog for tactile build quality, restrained matte finishes, and practical everyday utility rather than short-lived novelty.',
  },
  {
    icon: ShieldCheck,
    title: 'Customer Commitment',
    body: 'We prioritize straightforward product information, honest checkout disclosures, and clear support policies configured directly for real-world fulfillment.',
  },
];

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="py-12 md:py-20">
      <div className="container-nexora">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#82978B]">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="cursor-pointer hover:text-[#C4F54A]"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-[#F5F7F3]">About</span>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C4F54A]">
              About Nexora Supply
            </p>
            <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-[#F5F7F3] sm:text-5xl">
              Thoughtful technology for{' '}
              <span className="font-editorial italic font-semibold text-[#C4F54A]">
                everyday life.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B7C5BC]">
              Nexora Supply curates modern electronics, smart wearables, gaming gear, and workspace accessories under a single visual language defined by calm materials and functional clarity.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#82978B]">
              Instead of overwhelming catalogs filled with visual noise, we emphasize fewer, cohesive essentials designed to pair seamlessly across work, travel, and home environments.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate({ page: 'shop' })}
                className="inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-[#C4F54A] px-8 text-sm font-semibold text-[#04120E] transition-all hover:bg-[#D8FF73] lime-glow"
              >
                <span>Explore the Shop</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate({ page: 'contact' })}
                className="inline-flex h-13 cursor-pointer items-center rounded-full border border-[#30483A] px-7 text-sm font-semibold text-[#F5F7F3] transition-colors hover:border-[#C4F54A] hover:text-[#C4F54A]"
              >
                Contact Us
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] overflow-hidden rounded-[20px] border border-[#30483A] bg-[#0C251C] col-span-2">
                <ImageWithFallback
                  src={STUDIO_IMAGES.heroHeadphones}
                  alt="Nexora Supply matte black studio wireless headphones"
                  className="h-full w-full"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-[18px] border border-[#30483A] bg-[#0C251C]">
                <ImageWithFallback
                  src={STUDIO_IMAGES.accessories}
                  alt="Nexora Supply magnetic power bank and charging stand"
                  className="h-full w-full"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-[18px] border border-[#30483A] bg-[#0C251C]">
                <ImageWithFallback
                  src={STUDIO_IMAGES.smartwatch}
                  alt="Nexora Supply dark titanium smartwatch"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mission / Philosophy / Commitment */}
        <section className="mt-20 grid gap-6 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-[20px] border border-[#30483A]/80 bg-[#0C251C] p-7"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#30483A] bg-[#132D23] text-[#C4F54A]">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-[#F5F7F3]">{title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#B7C5BC]">{body}</p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
