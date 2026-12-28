# Shabbir portfolio (React + Vite)

## Windows par chalana

Node 20.19 ya us se naya chahiye (Node 24 theek hai).

1. Is folder ko File Explorer mein kholein, upar address bar mein `cmd` likh kar Enter dabayein.
2. Pehli dafa sirf ek baar: `npm install`
3. Phir har dafa: `npm run dev`

Browser khud khul jayega (http://localhost:5173). File save karte hi page badal jata hai. Band karne ke liye Ctrl + C.

PowerShell agar kahe ke "running scripts is disabled", to `cmd` istemal karein ya `npm.cmd run dev` likhein.

## Internet par lagane ke liye

`npm run build` se `dist` folder banta hai. Wahi folder hosting par upload karein. Dekhne ke liye `npm run preview`.
`dist/index.html` double click se nahi khulti, is liye preview istemal karein.

## Kahan kya hai

- `src/data/content.js`: site ka sara text, projects, experience, skills, services aur links
- `src/data/technologies.js`: tools ke naam aur logos
- `src/components/`: har section ka apna component
- `src/motion/engine.js`: scroll ka engine (Lenis ke sath); har animation scroll se judi hai
- `src/styles.css`: rang, fonts aur layout (rang shuru mein `:root` mein hain)
- `public/images/character.webp`: hero wala character

Project ka asli screenshot: tasveer `public/images/` mein rakhein aur `content.js` mein us project ki `picture: 'images/file-ka-naam.png'` likh dein.

Fonts: Bebas Neue aur Inter (SIL Open Font License). Logos: Simple Icons.
