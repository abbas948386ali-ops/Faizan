import { storeConfig } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { navigate } = useStore();
  const currentYear = new Date().getFullYear();
  const validSocialLinks = storeConfig.socialLinks.filter((s) => s.url.trim().startsWith('http'));

  return (
    <footer className="border-t border-[#30483A]/70 bg-[#04120E] pt-16 pb-10">
      <div className="container-nexora">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4">
            <BrandLogo onClick={() => navigate({ page: 'home' })} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#82978B]">
              {storeConfig.description}
            </p>
            {validSocialLinks.length > 0 && (
              <div className="mt-5 flex items-center gap-3">
                {validSocialLinks.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-9 items-center rounded-full border border-[#30483A] px-3 text-xs font-medium text-[#B7C5BC] transition-colors hover:border-[#C4F54A] hover:text-[#C4F54A]"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Shop */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F7F3]">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#82978B]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  All Products
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop', filterNew: true })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop', category: 'audio' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  Audio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop', category: 'smartwatches' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  Smartwatches
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop', category: 'gaming' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  Gaming
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Support */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F7F3]">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#82978B]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'shipping' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  Shipping Information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'returns' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  Returns Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'warranty' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  Warranty Information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'faqs' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F7F3]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#82978B]">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'about' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'privacy' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'terms' })}
                  className="cursor-pointer transition-colors hover:text-[#C4F54A]"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-[#30483A]/60 pt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#82978B]">
          <p>© {currentYear} {storeConfig.brandName}. All rights reserved.</p>
          <p>{storeConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
