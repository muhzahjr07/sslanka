# Smart Solutions Lanka — IT Solutions Portal & Hardware Store

Official web portal and hardware e-commerce storefront for **Smart Solutions Lanka (Pvt) Ltd.** (Colombo, Sri Lanka), featuring real localized LKR inventory, AI/catalog hardware recommendations, Enterprise AMC & IT Services, and direct WhatsApp order fulfillment.

**Live Site:** [muhzahjr07.github.io/sslanka](https://muhzahjr07.github.io/sslanka/)

## Key Features

- **44 Verified Sri Lankan Hardware SKUs** across Laptops, Networking, Storage & Memory, Monitors & Displays, Peripherals, and Power & Accessories—complete with real product photography and LKR pricing.
- **Interactive Product Detail Modal & Variant Selection** with warranty/delivery badges, quantity controls, and persistent `localStorage` shopping cart.
- **Smart Hardware Advisor** supporting Gemini API (`GEMINI_API_KEY`) with a zero-key local catalog recommender fallback tailored to LKR budgets and workloads.
- **Enterprise IT Services & AMC Tiers** showcasing Managed ITOps, networking/security, cloud/server operations, data recovery, and SLA plans.
- **WhatsApp Order & Inquiry Checkout** generating formatted order dockets and service inquiries straight to the Colombo sales desk.
- **Automated GitHub Pages Deployment** via `.github/workflows/deploy-pages.yml`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
