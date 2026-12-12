# React UI Studio — direct imports

Run `npm install` then `npm run dev`. Navbar opens separate category pages. Each page directly imports and renders its two screens. No preview wrappers, code tabs or headings. Existing design components and images are unchanged.

## Add a screen step by step
1. Create `src/components/heroes/design3.tsx` and `design3.css`.
2. Import the CSS inside design3.tsx and export the component as default.
3. Open `src/pages/HeroSections.tsx` and add `import Design3 from "../components/heroes/design3";`.
4. Add `<Design3 />` after `<Design2 />`.
5. Repeat for cards, login, registration or animations.

Login and registration are frontend demos only.
