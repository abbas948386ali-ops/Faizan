import { useState } from 'react';
import { AlertCircle, ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { storeConfig } from '../config/storeConfig';
import { PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';

type PaymentMethod = 'cod' | 'online';

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  region?: string;
  postalCode?: string;
}

export function CheckoutPage() {
  const { cart, subtotal, shippingFee, total, navigate } = useStore();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [region, setRegion] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    storeConfig.payments.cashOnDeliveryEnabled ? 'cod' : 'online'
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionNotice, setSubmissionNotice] = useState<{
    type: 'demo' | 'error';
    message: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (phone.trim().length < 7) next.phone = 'Please enter a valid contact number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      next.email = 'Please enter a valid email address.';
    if (address.trim().length < 6) next.address = 'Please enter your complete street address.';
    if (city.trim().length < 2) next.city = 'City is required.';
    if (region.trim().length < 2) next.region = 'Province or region is required.';
    if (postalCode.trim().length < 3) next.postalCode = 'Postal code is required.';
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionNotice(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const liveEndpoint =
      paymentMethod === 'online'
        ? storeConfig.payments.onlinePaymentEndpoint
        : storeConfig.endpoints.orderSubmit;

    if (!liveEndpoint) {
      setSubmissionNotice({
        type: 'demo',
        message:
          paymentMethod === 'online'
            ? 'Demonstration mode active: no online payment provider is connected yet. Connect storeConfig.payments.onlinePaymentEndpoint to a hosted checkout gateway (never collect raw card numbers in client code).'
            : 'Demonstration mode active: your checkout details passed validation, but no live order backend is configured. Set storeConfig.endpoints.orderSubmit to persist real orders. No order has been placed or charged.',
      });
      return;
    }

    try {
      const response = await fetch(liveEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { fullName, phone, email },
          shipping: { address, city, region, postalCode, notes },
          paymentMethod,
          items: cart,
          totals: { subtotal, shippingFee, total, currency: storeConfig.currency.code },
        }),
      });
      if (!response.ok) throw new Error('Order endpoint returned error');
      const data = await response.json();
      if (data?.checkoutUrl && typeof data.checkoutUrl === 'string') {
        window.location.href = data.checkoutUrl;
        return;
      }
      setSubmissionNotice({
        type: 'demo',
        message:
          'Request sent to configured endpoint. Ensure your backend returns a verified confirmation or hosted payment URL.',
      });
    } catch {
      setSubmissionNotice({
        type: 'error',
        message: 'Could not reach the configured checkout endpoint. Please try again later.',
      });
    }
  };

  if (cart.length === 0) {
    return (
      <div className="py-16">
        <div className="container-nexora max-w-xl text-center">
          <h1 className="text-3xl font-bold text-[#F5F7F3]">No items in checkout</h1>
          <p className="mt-3 text-sm text-[#82978B]">
            Add products to your cart before proceeding to checkout.
          </p>
          <button
            type="button"
            onClick={() => navigate({ page: 'shop' })}
            className="mt-6 h-12 cursor-pointer rounded-full bg-[#C4F54A] px-7 text-sm font-semibold text-[#04120E]"
          >
            Return to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container-nexora">
        <button
          type="button"
          onClick={() => navigate({ page: 'cart' })}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm text-[#B7C5BC] hover:text-[#C4F54A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Cart</span>
        </button>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#F5F7F3] sm:text-4xl">
          Checkout
        </h1>

        {/* Honest Demo Mode Banner */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#C9BD83]/45 bg-[#C9BD83]/10 px-5 py-4 text-sm text-[#F5F7F3]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C9BD83]" />
          <p className="leading-relaxed text-[#E7E3CC]">
            Checkout runs in <strong>demonstration mode</strong> until a live order backend or hosted payment gateway is configured in{' '}
            <code className="rounded bg-[#071C16] px-1.5 py-0.5 text-xs text-[#C4F54A]">
              src/config/storeConfig.ts
            </code>
            . Raw payment card details are intentionally never collected here.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Left Form */}
          <div className="space-y-8 lg:col-span-7">
            {/* Contact */}
            <section className="rounded-[22px] border border-[#30483A] bg-[#0C251C] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#F5F7F3]">Contact Information</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="co-name" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                    Full Name *
                  </label>
                  <input
                    id="co-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-[#C9BD83]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="co-phone" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                    Phone Number *
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <p className="mt-1 text-xs text-[#C9BD83]">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="co-email" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                    Email Address *
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <p className="mt-1 text-xs text-[#C9BD83]">{errors.email}</p>}
                </div>
              </div>
            </section>

            {/* Shipping Address */}
            <section className="rounded-[22px] border border-[#30483A] bg-[#0C251C] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#F5F7F3]">Shipping Address</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="co-address" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                    Street Address *
                  </label>
                  <input
                    id="co-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                    aria-invalid={Boolean(errors.address)}
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-[#C9BD83]">{errors.address}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="co-city" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                    City *
                  </label>
                  <input
                    id="co-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                    aria-invalid={Boolean(errors.city)}
                  />
                  {errors.city && <p className="mt-1 text-xs text-[#C9BD83]">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="co-region" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                    Province / Region *
                  </label>
                  <input
                    id="co-region"
                    type="text"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                    aria-invalid={Boolean(errors.region)}
                  />
                  {errors.region && <p className="mt-1 text-xs text-[#C9BD83]">{errors.region}</p>}
                </div>

                <div>
                  <label htmlFor="co-postal" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                    Postal Code *
                  </label>
                  <input
                    id="co-postal"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#30483A] bg-[#071C16] px-4 text-sm text-[#F5F7F3] focus:border-[#C4F54A] focus:outline-none"
                    aria-invalid={Boolean(errors.postalCode)}
                  />
                  {errors.postalCode && (
                    <p className="mt-1 text-xs text-[#C9BD83]">{errors.postalCode}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="co-notes" className="mb-1.5 block text-xs font-medium text-[#B7C5BC]">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    id="co-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Delivery instructions or preferences"
                    className="w-full rounded-xl border border-[#30483A] bg-[#071C16] p-4 text-sm text-[#F5F7F3] placeholder:text-[#82978B] focus:border-[#C4F54A] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Payment Method */}
            <section className="rounded-[22px] border border-[#30483A] bg-[#0C251C] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#F5F7F3]">Payment Method</h2>
              <div className="mt-4 space-y-3">
                {storeConfig.payments.cashOnDeliveryEnabled && (
                  <label
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#C4F54A] bg-[#132D23]'
                        : 'border-[#30483A] bg-[#071C16]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 accent-[#C4F54A]"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#F5F7F3]">Cash on Delivery</p>
                      <p className="mt-0.5 text-xs text-[#82978B]">
                        Configurable option to settle payment in cash when your order arrives.
                      </p>
                    </div>
                  </label>
                )}

                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                    paymentMethod === 'online'
                      ? 'border-[#C4F54A] bg-[#132D23]'
                      : 'border-[#30483A] bg-[#071C16]'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="online"
                    checked={paymentMethod === 'online'}
                    onChange={() => setPaymentMethod('online')}
                    className="mt-1 accent-[#C4F54A]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F5F7F3]">
                      {storeConfig.payments.onlinePaymentProviderName || 'Online Payment Provider (Integration Ready)'}
                    </p>
                    <p className="mt-0.5 text-xs text-[#82978B]">
                      {storeConfig.payments.onlinePaymentEndpoint
                        ? 'You will be redirected to the hosted secure payment page.'
                        : 'Connect a verified hosted payment gateway via backend session creation. No card inputs are collected directly.'}
                    </p>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-24 rounded-[22px] border border-[#30483A] bg-[#0C251C] p-6 sm:p-7">
              <h2 className="text-lg font-bold text-[#F5F7F3]">Order Summary</h2>

              <ul className="mt-5 divide-y divide-[#30483A]/60 text-sm">
                {cart.map((item) => {
                  const product = PRODUCTS.find((p) => p.id === item.productId);
                  if (!product) return null;
                  return (
                    <li key={`${item.productId}-${item.variantId}`} className="flex justify-between gap-4 py-3">
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[#F5F7F3]">
                          {product.name} × {item.quantity}
                        </p>
                        <p className="text-xs text-[#82978B]">{item.variantLabel}</p>
                      </div>
                      <span className="tabular-nums shrink-0 text-[#F5F7F3]">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 space-y-2.5 border-t border-[#30483A]/70 pt-4 text-sm">
                <div className="flex justify-between text-[#B7C5BC]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#F5F7F3]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#B7C5BC]">
                  <span>Shipping</span>
                  <span className="tabular-nums text-[#F5F7F3]">
                    {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#30483A]/70 pt-3 text-base font-bold">
                  <span className="text-[#F5F7F3]">Final Total</span>
                  <span className="tabular-nums text-[#C4F54A]">{formatPrice(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C4F54A] text-sm font-semibold text-[#04120E] transition-all hover:bg-[#D8FF73] lime-glow"
              >
                <Lock className="h-4 w-4" />
                <span>
                  {storeConfig.endpoints.orderSubmit ||
                  (paymentMethod === 'online' && storeConfig.payments.onlinePaymentEndpoint)
                    ? 'Continue to Order'
                    : 'Validate Checkout (Demo Mode)'}
                </span>
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#82978B]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C4F54A]" />
                <span>No payment is processed in demonstration mode.</span>
              </p>

              {submissionNotice && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-xs leading-relaxed ${
                    submissionNotice.type === 'demo'
                      ? 'border-[#C9BD83]/45 bg-[#C9BD83]/10 text-[#F5F7F3]'
                      : 'border-red-400/40 bg-red-950/40 text-red-100'
                  }`}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C9BD83]" />
                  <span>{submissionNotice.message}</span>
                </div>
              )}
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
