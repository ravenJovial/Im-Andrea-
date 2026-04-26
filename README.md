# 🚀 RAVEN.SYS — Andrea Sarkar's Portfolio

A futuristic AI system interface portfolio themed as the **Digital Identity Lab**.

---

## 📁 Folder Structure

```
raven-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx          ← All components live here
    └── index.css        ← All global styles, animations, cursor
```

---

## ⚡ Setup & Run

**Prerequisites**: Node.js v18+ and npm installed.

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

**Build for production:**
```bash
npm run build
# → Output in /dist folder (deploy to Vercel/Netlify)
```

---

## 🎨 Features

| Feature | Details |
|---------|---------|
| 🖥️ Loader | Boot sequence with terminal lines + progress bar |
| 🎯 Custom Cursor | Glowing cyan dot + ring |
| 🌌 Particle BG | Connected particle network (canvas) |
| 📊 Scroll Progress | "SYS LOAD %" indicator |
| 🔤 Typewriter | Cycling taglines in Hero |
| 🃏 Glitch Text | CSS-based name glitch effect |
| 📦 Mission Cards | Click to expand project dossiers |
| 📈 Skill Bars | Animated on scroll |
| 🕒 Timeline | Animated evolution log |
| 📡 Contact Form | Transmission panel UI |

---

## 🎨 Design Tokens

```css
--neon-cyan:   #00f5ff   /* Primary accent */
--neon-purple: #b400ff   /* Secondary accent */
--neon-blue:   #0066ff   /* Tertiary */
--void:        #020408   /* Background */
```

Fonts: **Orbitron** (display) · **Share Tech Mono** (terminal) · **Rajdhani** (body)

---

## 🚀 Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
# Follow prompts → auto-deploys!
```

Or drag the `/dist` folder to **Netlify Drop**: https://app.netlify.com/drop

---

## ✏️ Customize

- **Projects**: Edit the `PROJECTS` array in `App.jsx`
- **Skills**: Edit the `SKILLS` array
- **Timeline**: Edit the `TIMELINE` array
- **Social links**: Search for `github.com/ravenjovial` and replace
- **Email**: Search for `andreasarkar6@gmail.com` and replace

---

Built with ❤️ by Andrea Sarkar | RAVEN.SYS v2.6.0
