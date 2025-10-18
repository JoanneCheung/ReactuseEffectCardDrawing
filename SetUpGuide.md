# Card Drawing App - Setup Guide

## Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

## Option 1: Create React App (Recommended for Beginners)

### Step 1: Create a new React project
```bash
npx create-react-app card-drawing-app
cd card-drawing-app
```

### Step 2: Install Tailwind CSS (for styling)
```bash
npm install -D tailwindcss postcss autoprefixer
```

### Step 3: Initialize Tailwind configuration
```bash
npx tailwindcss init -p
```

### Step 3: Configure Tailwind
Edit `tailwind.config.js`:
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Step 4: Add Tailwind directives
Replace the content of `src/index.css` with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 5: Replace App.js
Replace the content of `src/App.js` with the Card Drawing App code from the artifact.

### Step 6: Run the app
```bash
npm start
```

The app will open at `http://localhost:3000`

---

## Option 2: Vite (Faster, Modern Alternative)

### Step 1: Create a new Vite project
```bash
npm create vite@latest card-drawing-app -- --template react
cd card-drawing-app
npm install
```

### Step 2: Install Tailwind CSS
```bash
npm install -D tailwindcss postcss autoprefixer
```

### Step 3: Initialize Tailwind configuration
```bash
npx tailwindcss init -p
```

### Step 3: Configure Tailwind
Edit `tailwind.config.js`:
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Step 4: Add Tailwind directives
Replace the content of `src/index.css` with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 5: Replace App.jsx
Replace the content of `src/App.jsx` with the Card Drawing App code from the artifact.

### Step 6: Run the app
```bash
npm run dev
```

The app will open at `http://localhost:5173`

---

## Project Structure

After setup, your project should look like this:

```
card-drawing-app/
├── node_modules/
├── public/
├── src/
│   ├── App.js (or App.jsx)
│   ├── index.css
│   └── index.js (or main.jsx)
├── package.json
├── tailwind.config.js
└── README.md
```

---

## Troubleshooting

### Issue: "Module not found" errors
**Solution:** Make sure all dependencies are installed:
```bash
npm install
```

### Issue: Tailwind styles not appearing
**Solution:** 
1. Check that `@tailwind` directives are in `index.css`
2. Restart the development server
3. Clear browser cache

### Issue: Cards not loading
**Solution:** 
- Check browser console for errors
- Verify internet connection (app uses external API)
- API endpoint: https://deckofcardsapi.com/

### Issue: CORS errors
**Solution:** The Deck of Cards API supports CORS, but if you encounter issues:
- Make sure you're running the app through the dev server (not opening HTML directly)
- Check that no browser extensions are blocking requests

---

## Features to Test

1. **Initial Load:** Deck should be created automatically
2. **Start Drawing:** Click button to draw cards automatically (1 per second)
3. **Stop Drawing:** Click button again to stop
4. **Shuffle:** Click shuffle to reset deck (clears all cards)
5. **Empty Deck:** Let deck run out to see alert message
6. **Button States:** Shuffle disabled while drawing, both disabled while shuffling

---

## Next Steps

Once the app is running successfully:
1. Review the code and understand how `useState`, `useEffect`, and `useRef` work
2. Experiment with the auto-draw speed (change the 1000ms interval)
3. Add custom styling to make it your own
4. Consider adding features like card counting or scoring

---

## Need Help?

- React Documentation: https://react.dev/
- Deck of Cards API: https://deckofcardsapi.com/
- Tailwind CSS: https://tailwindcss.com/docs