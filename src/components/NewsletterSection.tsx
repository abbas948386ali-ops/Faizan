import { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { storeConfig } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';

export function NewsletterSection() {
  const { navigate } = useStore();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!emailValid) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setStatus('error');
      setFeedback('Please confirm privacy consent before subscribing.');
      return;
    }

    if (!storeConfig.endpoints.newsletterSubscribe) {
      setStatus('unconfigured');
      setFeedback(
        'Newsletter endpoint is not connected yet. Set storeConfig.endpoints.newsletterSubscribe to your live mailing list API to activate signups.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(storeConfig.endpoints.newsletterSubscribe, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, consent: true }),
      });

      if (!response.ok) {
        throw new Error('Subscription request failed');
      }
      setStatus('success');
      setFeedback('Thank you for subscribing to Nexora Supply updates.');
      setEmail('');
      setConsent(false);
    } catch {
      setStatus('error');
      setFeedback('Unable to reach the subscription service. Please try again later.');
    }
  };

  return (
    <section className="py-12 md:py-20">
      <div className="container-nexora">
        <div
          className="relative overflow-hidden rounded-[22px] border border-[#30483A] px-6 py-12 sm:px-10 md:px-14 md:py-16"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(196, 245, 74, 0.14), transparent 50%), linear-gradient(135deg, #0C251C 0%, #132D23 55%, #071C16 100%)',
          }}
        >
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C4F54A]">
                Newsletter
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#F5F7F3] sm:text-4xl">
                Stay Ahead of the{' '}
                <span className="font-editorial italic font-semibold text-[#C4F54A]">Curve.</span>
              </h2>
              <p className="mt-3 max-w-md text-base leading-relaxed text-[#B7C5BC]">
                Get updates on new arrivals, exclusive collections, and special offers.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="lg:col-span-6" noValidate>
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  className="h-13 flex-1 rounded-full border border-[#30483A] bg-[#071C16]/90 px-5 text-sm text-[#F5F7F3] placeholder:text-[#82978B] focus:border-[#C4F54A] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex h-13 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C4F54A] px-7 text-sm font-semibold text-[#04120E] transition-all hover:bg-[#D8FF73] disabled:opacity-60 lime-glow whitespace-nowrap"
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Subscribe'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#82978B]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (status === 'error') setStatus('idle');
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#30483A] accent-[#C4F54A]"
                />
                <span>
                  I agree to receive product updates and have reviewed the{' '}
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'support', topic: 'privacy' })}
                    className="cursor-pointer underline text-[#B7C5BC] hover:text-[#C4F54A]"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </label>

              {feedback && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                    status === 'success'
                      ? 'border-[#C4F54A]/40 bg-[#C4F54A]/10 text-[#F5F7F3]'
                      : status === 'unconfigured'
                      ? 'border-[#C9BD83]/45 bg-[#C9BD83]/10 text-[#F5F7F3]'
                      : 'border-red-400/40 bg-red-950/40 text-red-100'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F54A]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C9BD83]" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
