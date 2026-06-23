<div align="center">

# 🎓 EduNav

### India's Smartest College Discovery Platform

*Search · Compare · Predict · Decide*

---

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=white)

</div>

---

## ✨ What is EduNav?

EduNav is a **production-grade college discovery MVP** built entirely with vanilla HTML, CSS, and JavaScript — no frameworks, no bundlers, no dependencies. Just open and go.

It helps students across India **search, explore, compare, and predict** their way to the right college — inspired by platforms like Careers360 and CollegeDunia, but built leaner and faster.

---

## 🚀 Features

| Feature | Description |
|---|---|
| 🔍 **College Search** | Live search with filters for stream, location, fees & rating |
| 📄 **College Detail** | Tabbed pages — Overview, Courses, Placements, Reviews |
| ⚖️ **Compare Colleges** | Side-by-side comparison of up to 3 colleges with winner highlights |
| 🎯 **Admission Predictor** | Rank-based predictions for JEE, NEET, CAT, CLAT, GATE |

---

## 🗂️ Project Structure

```
edunav/
│
├── 📄 index.html              # App shell — nav, page containers, drawer, toast
│
├── 🎨 css/
│   ├── base.css               # CSS variables, reset, utility classes
│   ├── nav.css                # Navbar + mobile slide-in menu
│   ├── components.css         # Cards, filters, chips, toast, pagination
│   ├── home.css               # Hero section, search bar, quick actions
│   ├── colleges.css           # Listing layout + sort bar
│   ├── detail.css             # Detail hero, tabs, placements, reviews
│   ├── compare.css            # Compare slots + comparison table
│   ├── predictor.css          # Form, result cards, chance indicators
│   └── responsive.css         # Breakpoints & mobile overrides
│
└── ⚙️ js/
    ├── data.js                # 20 colleges + predictor dataset
    ├── state.js               # Shared app state (compare list, pagination)
    ├── router.js              # SPA page switcher
    ├── home.js                # Home page renderer
    ├── colleges.js            # College cards + pagination renderer
    ├── detail.js              # Detail page + tab switcher
    ├── compare.js             # Compare logic + table builder
    ├── predictor.js           # Rank → college matching algorithm
    ├── filters.js             # Filter/sort logic + mobile drawer
    └── main.js                # App boot
```

---

## 🖥️ Running Locally

No setup needed — just open the file:

```bash
# Option 1 — just double-click index.html in your file manager

# Option 2 — serve with Node
npx serve .

# Option 3 — serve with Python
python3 -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.

---

## ☁️ Deploying to Render

> Deploy in under 2 minutes — completely free.

**Step 1** — Push this project to a GitHub repository

```bash
git init
git add .
git commit -m "Initial commit — EduNav"
git remote add origin https://github.com/YOUR_USERNAME/edunav.git
git push -u origin main
```

**Step 2** — Create a Static Site on Render

1. Go to [render.com](https://render.com) and sign in
2. Click **New → Static Site**
3. Connect your GitHub repo
4. Configure:

| Setting | Value |
|---|---|
| **Build Command** | *(leave blank)* |
| **Publish Directory** | `.` |

5. Click **Deploy Site** ✅

Your site will be live at `https://edunav.onrender.com` (or similar) within seconds.

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Markup | HTML5 (semantic, accessible) |
| Styling | CSS3 with custom properties |
| Logic | Vanilla JavaScript ES6+ |
| Fonts | Google Fonts — Inter + Fraunces |
| Hosting | Render (Static Site) |
| Dependencies | **Zero** |

---

## 📐 Architecture Notes

EduNav uses a **Single Page Application pattern** without any framework:

- All pages exist in the DOM simultaneously, hidden with `display: none`
- `router.js` toggles the active page and calls the relevant renderer
- Each page module (`colleges.js`, `detail.js`, etc.) owns its own HTML generation
- Global state lives in `state.js` and is mutated directly — simple and fast
- CSS is split by concern, not by component, keeping each file focused and scannable

---

<div align="center">

Built with ❤️ · Zero dependencies · Instant deploy

</div>
