# Nexora Supply

A modern, dark forest-green e-commerce storefront built with React, TypeScript, Vite, and Tailwind CSS.

## Deployment on Hostinger

1. Build the production static bundle:
   ```bash
   npm install
   npm run build
   ```
2. Upload **everything inside `dist/`** (including hidden `.htaccess`, `index.html`, `assets/`, and `src/`) directly to your domain's `public_html/` directory via Hostinger File Manager or FTP.
3. Make sure your Hostinger domain has SSL enabled in **hPanel → Security → SSL**. Optionally uncomment the HTTPS redirect lines in `public/.htaccess` before building.
4. Direct visits and refreshes work immediately with no Node.js server required. Note: deploy at the domain root (or subdomain root) so `/src/assets/images/...` paths resolve cleanly.

## Client Customization

Edit **`src/config/storeConfig.ts`** to customize:
- **Brand details**: name, tagline, description
- **Currency & shipping**: default currency (`PKR`), free shipping threshold, flat shipping fee
- **Business contact details**: email, phone, address, operating hours (left blank by default until verified)
- **Social links**: add only live profile URLs (`https://...`); icons appear automatically once added
- **Payment options**: toggle Cash on Delivery and configure a hosted online payment provider redirect URL (`onlinePaymentEndpoint`)
- **Backend endpoints**:
  - `endpoints.contactForm` — POST endpoint accepting `{ name, email, subject, message }`
  - `endpoints.newsletterSubscribe` — POST endpoint accepting `{ email, consent }`
  - `endpoints.orderSubmit` — POST endpoint accepting `{ customer, shipping, paymentMethod, items, totals }`

Until live endpoints are set, forms and checkout operate honestly in demonstration mode and never simulate successful delivery or payment. Raw payment card numbers are never collected in client-side code.

## Updating the Catalog

Edit **`src/data/catalog.ts`** to replace sample product pricing, SKUs, stock availability, specifications, included items, and policy/FAQ copy with verified supplier data prior to launch.
