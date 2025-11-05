HeritagePulse India - Vite + React Scaffold
===========================================
What's included:
- React app (Vite) scaffold (src/)
- Uses MUI for UI, framer-motion for small animations.
- 25 places with Wikimedia image URLs (no local images required).
- LocalStorage-based login/signup (demo).
- Rubric page with SDP review items.

To run locally:
1. Install Node.js (>=18 recommended)
2. cd HeritagePulse_Project
3. npm install
4. npm run dev
5. Open http://localhost:5173

Notes:
- Images are referenced from Wikimedia Commons; if you want local images, replace URLs in src/data/places.js and put files into public/images/.
- For deployment: build with `npm run build` and host on Vercel/Netlify/GitHub Pages.
