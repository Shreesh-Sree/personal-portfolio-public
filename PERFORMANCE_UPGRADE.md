# Performance & Feature Upgrades

## 🚀 1. Progressive Web App (PWA) Support

We have enabled PWA support using `@ducanh2912/next-pwa`.

- **What this means**: Your site can now be installed as an app on mobile and desktop.
- **Offline Support**: It caches assets/pages for offline viewing.
- **Manifest**: A `manifest.json` has been added to `public/`. You may want to update the icons in `public/` to match the specific sizes (192x192, 512x512) for the best result, currently they point to `icos.png`.

## 🖼️ 2. Swiper & Carousel Component

We installed `swiper` and created a ready-to-use component.
**Usage:**

```tsx
import { Carousel } from "@/components/ui/Carousel";

export function ProjectGallery() {
  const slides = [
    <div key="1" className="bg-red-500 h-64">
      Slide 1
    </div>,
    <div key="2" className="bg-blue-500 h-64">
      Slide 2
    </div>,
  ];

  return <Carousel items={slides} />;
}
```

## ⚡ 3. Build Optimizations

- **Webpack/Turbopack**: Next.js 15+ uses Turbopack by default for dev, and Webpack for build. Your `next.config.ts` is already optimized with:
  - `compress: true` (Gzip/Brotli)
  - `optimizeCss: true`
  - `optimizePackageImports` (Tree-shaking for huge libs like lucide, gsap, framer-motion)
  - `bundleAnalyzer` (Run `npm run analyze` to visualize)

## 📦 4. Other Libraries

- **Photoswipe**: Installed (`npm install photoswipe`). ready to be imported if you need a lightbox.
- **GSAP & Lenis**: Already present and configured in `SmoothScroll.tsx`.

## ⏭️ Next Steps

- Run `npm run build` to generate the service worker (`sw.js`).
- Test the PWA installability in Chrome DevTools -> Application -> Manifest.
