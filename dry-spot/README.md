# Dry Spot – chaat shop web app

Two versions of the same app: one in plain HTML/CSS/JS, one in React.

## 1. html-css-js (no install needed)
- `index.html` – page structure
- `style.css` – all styling (logo-matched green theme, dark mode, animations)
- `script.js` – menu, cart, bill, payment, QR code, photo upload
- `logo.png` – your Dry Spot logo

Open `index.html` in a browser. The UPI QR code needs internet (it loads a small
QR library from cdnjs). Fonts also load from Google Fonts.

## 2. react-app (React + Vite)
```
cd react-app
npm install
npm run dev        # opens http://localhost:5173
npm run build      # production files in dist/
```
Structure:
- `src/App.jsx` – shared state (cart, bill, payment, photos)
- `src/components/` – Header, Hero, Menu, ItemModal, CartDrawer, Billing, Sections
- `src/data/menu.js` – the menu (names, prices, descriptions)
- `src/lib/art.js` – the drawn dish pictures
- `src/lib/useLocal.js` – small hook that saves state in the browser
- `src/styles.css` – same styling as the HTML version

## Change the menu or prices
Edit the `MENU` list: `script.js` (HTML version) or `src/data/menu.js` (React).

## Use real food photos
Put image files in an `images` folder next to `index.html` (React: `public/images`)
and add `photo:'images/dry-mushroom.jpg'` to a dish in the `MENU` list.
You can also tap a dish on the page and choose "Use my photo" (saved in that browser only).

## Fill in your shop details
Search for `[Your address]`, `[Your phone number]` and `[Your opening hours]`
and replace them. Payments: the page records Cash/UPI/Card and shows a UPI QR with
the bill amount; it does not verify that money arrived.
