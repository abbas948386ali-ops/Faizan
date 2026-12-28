import { useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { storeConfig } from '../config/storeConfig';
import { useStore } from '../context/StoreContext';

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const { navigate } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error' | 'unconfigured'>('idle');
  const [feedback, setFeedback] = useState('');

  const hasContactDetails = Boolean(
    storeConfig.contact.email ||
      storeConfig.contact.phone ||
      storeConfig.contact.address ||
      storeConfig.contact.hours
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: ContactErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Please enter a valid email address.';
    if (subject.trim().length < 2) next.subject = 'Please add a subject.';
    if (message.trim().length < 10) next.message = 'Message must be at least 10 characters.';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    if (!storeConfig.endpoints.contactForm) {
      setStatus('unconfigured');
      setFeedback(
        'Contact form backend is not connected yet. Configure storeConfig.endpoints.contactForm with a live server endpoint or email relay to deliver inquiries. Your message was not sent.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');
    try {
      const response = await fetch(storeConfig.endpoints.contactForm, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!response.ok) throw new Error('Request failed');
      setStatus('success');
      setFeedback('Your message has been sent. We will reply through your provided email.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Unable to send message right now. Please try again later.');
    }
  };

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
          <span className="text-[#F5F7F3]">Contact</span>
        </nav>

        <div className="mb-12 max-w-2xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F7F3] sm:text-4xl lg:text-5xl">
            Contact{' '}
            <span className="font-editorial italic font-semibold text-[#C4F54A]">
              Nexora Supply
            </span>
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#B7C5BC]">
            Questions about products, order preparation, or wholesale inquiries? Send a message using the form below.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[22px] border border-[#30483A] bg-[#0C251C] p-6 sm:p-9 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="ct-name" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                  Name *
                </label>
                <input
                  id="ct-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1 text-xs text-[#C9BD83]">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="ct-email" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                  Email *
                </label>
                <input
                  id="ct-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="mt-1 text-xs text-[#C9BD83]">{errors.email}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ct-subject" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                  Subject *
                </label>
                <input
                  id="ct-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && <p className="mt-1 text-xs text-[#C9BD83]">{errors.subject}</p>}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ct-message" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                  Message *
                </label>
                <textarea
                  id="ct-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-[#30483A] bg-[#071C16] p-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <p className="mt-1 text-xs text-[#C9BD83]">{errors.message}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="mt-6 inline-flex h-13 cursor-pointer items-center gap-2.5 rounded-full bg-[#C4F54A] px-8 text-sm font-semibold text-[#04120E] transition-all hover:bg-[#D8FF73] disabled:opacity-60 lime-glow"
            >
              <Send className="h-4 w-4" />
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>

            {feedback && (
              <div
                role="status"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-xs leading-relaxed ${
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

          {/* Configurable Contact Details */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-[22px] border border-[#30483A] bg-[#0C251C] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#F5F7F3]">Business Contact Details</h2>

              {hasContactDetails ? (
                <ul className="mt-5 space-y-4 text-sm text-[#B7C5BC]">
                  {storeConfig.contact.email && (
                    <li className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F54A]" />
                      <span>{storeConfig.contact.email}</span>
                    </li>
                  )}
                  {storeConfig.contact.phone && (
                    <li className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F54A]" />
                      <span>{storeConfig.contact.phone}</span>
                    </li>
                  )}
                  {storeConfig.contact.address && (
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F54A]" />
                      <span>{storeConfig.contact.address}</span>
                    </li>
                  )}
                  {storeConfig.contact.hours && (
                    <li className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C4F54A]" />
                      <span>{storeConfig.contact.hours}</span>
                    </li>
                  )}
                </ul>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-[#82978B]">
                  Business email, telephone, physical address, and operating hours are intentionally left blank until configured by the store owner inside{' '}
                  <code className="rounded bg-[#071C16] px-1.5 py-0.5 text-xs text-[#C4F54A]">
                    src/config/storeConfig.ts
                  </code>
                  .
                </p>
              )}
            </div>

            <div className="rounded-[22px] border border-[#30483A] bg-[#0C251C] p-6 sm:p-8">
              <h2 className="text-base font-bold text-[#F5F7F3]">Helpful Links</h2>
              <div className="mt-4 flex flex-col items-start gap-2.5 text-sm text-[#B7C5BC]">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'shipping' })}
                  className="cursor-pointer hover:text-[#C4F54A]"
                >
                  Shipping Information
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'returns' })}
                  className="cursor-pointer hover:text-[#C4F54A]"
                >
                  Returns Policy
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'warranty' })}
                  className="cursor-pointer hover:text-[#C4F54A]"
                >
                  Warranty Information
                </button>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'support', topic: 'faqs' })}
                  className="cursor-pointer hover:text-[#C4F54A]"
                >
                  Frequently Asked Questions
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
