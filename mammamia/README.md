# L'argile - Luxury Brick Catalog & 3D Stacking Simulator

An ultra-premium, interactive 3D landing page and structural physics simulation game built with **React**, **Three.js**, **Tailwind CSS v4**, and **Motion**.

## 📁 Project Structure

The codebase is organized into modular files to keep code clean and maintainable:

- `src/components/ThreeGame.tsx`: The isolated, fully typed 3D physics stacking game powered by raw **Three.js**. Handles real-time grid positioning, collision checks, block drop speeds, mass center calculations, and explosion state triggers.
- `src/App.tsx`: The main page showcasing **L'ARGILE PREMIÈRE**, containing premium scroll-responsive visual layouts, specifications panels, secure checkout forms, and game state listeners.
- `src/index.css`: Custom premium Google Fonts imports (`Playfair Display`, `Inter`, `JetBrains Mono`) and custom theme extension properties in Tailwind CSS v4.
- `src/main.tsx` & `index.html`: The standard client SPA mounting targets.
- `package.json` & `vite.config.ts`: Configuration files optimized for blistering-fast builds.

## 🚀 Deploying to Vercel

This is a standard client-side Single Page Application (SPA) powered by Vite. To deploy it to **Vercel** with zero configuration:

1. **GitHub Import**: Push this repository to GitHub and link it to Vercel.
2. **Framework Preset**: Vercel will automatically detect **Vite** as the framework preset.
3. **Build Settings**:
   - **Build Command**: `npm run build` (produces highly optimized production files inside `dist/`)
   - **Output Directory**: `dist`
4. **Environment Variables**: Add your `GEMINI_API_KEY` or any other environment variables in Vercel's settings if you expand server-side features in the future.
