/**
 * Nexora Supply — Client Storefront Configuration
 *
 * Hostinger / Production Customization Guide:
 * Update the values below before launching for a live client.
 * Never store private API secrets, payment secret keys, or SMTP passwords here.
 * Point endpoints to your own server-side API (e.g. PHP endpoint on Hostinger,
 * Node/Express route, Formspree, or payment gateway checkout session endpoint).
 */

export interface SocialLinkConfig {
  label: string;
  url: string;
  platform: 'instagram' | 'x' | 'youtube' | 'linkedin' | 'facebook';
}

export const storeConfig = {
  brandName: 'Nexora Supply',
  tagline: 'Elevate Your Everyday.',
  description: 'Premium technology and lifestyle accessories for your everyday digital world.',

  currency: {
    code: 'PKR',
    symbol: 'PKR',
    locale: 'en-PK',
    decimals: 0,
  },

  shipping: {
    freeThreshold: 15000,
    standardFee: 450,
    regionNote: 'Shipping rates and delivery windows are configurable sample settings.',
  },

  payments: {
    /** Set to true to offer Cash on Delivery in checkout */
    cashOnDeliveryEnabled: true,
    /**
     * Leave empty until you connect a live payment provider (e.g. Stripe, Safepay,
     * PayFast, or JazzCash merchant API via your backend).
     * Never collect or store raw card details in client-side code.
     */
    onlinePaymentProviderName: '',
    onlinePaymentEndpoint: '',
  },

  /**
   * Leave empty strings until real business contact details are ready.
   * The Contact page gracefully prompts configuration instead of displaying fake data.
   */
  contact: {
    email: '',
    phone: '',
    address: '',
    hours: '',
  },

  /**
   * Leave empty until real backend endpoints are deployed.
   * When empty, forms stay honest and never simulate successful delivery.
   */
  endpoints: {
    contactForm: '',
    newsletterSubscribe: '',
    orderSubmit: '',
  },

  /**
   * Add only verified live profile URLs. Icons render only when URL is non-empty.
   */
  socialLinks: [] as SocialLinkConfig[],
};
