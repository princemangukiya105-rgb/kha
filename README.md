# Shubh Live Khakhra Studio — E-Commerce Demo Website

An interactive, responsive e-commerce demonstration website crafted for **Shubh Live Khakhra Studio** (`@shubhlivekhakhrastudio`), blending traditional Gujarati artisanal food aesthetics with a modern React storefront.

> **Important Demo Notice:** This project is a client demonstration storefront. All product names, descriptions, INR prices, delivery rates, testimonials, contact placeholders, and checkout payment steps are illustrative demo content pending client confirmation.

---

## Tech Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM**
- **Lucide React** icons
- **Framer Motion** subtle drawer/modal & hero transitions
- **React Context + LocalStorage** (`CartContext` & `WishlistContext`)

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Create a production build
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the default Vite settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. `vercel.json` is already included so client-side routes (`/shop`, `/product/...`, `/checkout`, etc.) resolve cleanly.

---

## Central Configuration & Demo Content to Replace

- **`src/data/siteConfig.ts`**: Brand name, announcement bar, WhatsApp Business phone number (`whatsappNumberPlaceholder`), contact placeholders, shipping threshold/rates, and sample testimonials.
- **`src/data/categories.ts`**: Category names, descriptions, and category images.
- **`src/data/products.ts`**: Product names, descriptions, pack weights (`200g`, `400g`, `500g`), INR pricing, ingredients, and storage instructions.
- **`src/components/SiteLogo.tsx`**: Replace the temporary SVG emblem with the final brand logo once approved.
- **`public/images/`**: Replace placeholder/demo photography with official studio photos.
