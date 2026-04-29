# Ritik Sharma — Developer Portfolio

Personal portfolio website showcasing learning projects built during my web development journey.

---

## 🗂 Folder Structure

```
portfolio/
│
├── index.html                  ← Main website (React + HTML + CSS + JS in one file)
│
├── src/                        ← Source files (for future Vite/CRA migration)
│   ├── components/             ← Reusable React components (Navbar, ProjectCard, etc.)
│   ├── data/
│   │   └── projects.js         ← Single source of truth for project data
│   ├── hooks/                  ← Custom React hooks
│   └── styles/                 ← Modular CSS files
│
├── server/                     ← Node.js + Express backend
│   ├── server.js               ← App entry point
│   ├── routes/
│   │   └── projects.js         ← /api/projects endpoints
│   ├── config/
│   │   └── index.js            ← Environment config
│   └── data/
│       ├── projects.json       ← Project data (mirrors frontend)
│       └── future-projects.json
│
├── public/                     ← Static assets (images, favicon, etc.)
├── package.json
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start

### Option 1 — Open directly (no server needed)
Just open `index.html` in any browser. Everything runs client-side.

### Option 2 — Run with Node.js backend

```bash
# 1. Install dependencies
npm install

# 2. Start development server (auto-restart on changes)
npm run dev

# 3. Open in browser
# http://localhost:3001
```

---

## ➕ How to Add a New Project

This is designed to be a one-step process. **Only edit one place:**

### Frontend (index.html)

Find the `projects` array near the top of the `<script type="text/babel">` block and add a new object:

```js
{
  id: 7,                         // Unique number (increment from last)
  title: "My New Project",
  description: "What this project does and what I learned building it.",
  category: "Mini Apps",         // "Mini Apps" | "Games" | "React" | "JavaScript"
  tags: ["React", "API"],        // Tech stack tags shown on the card
  gradient: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",  // Card background
  initials: "NP",                // 2-letter abbreviation shown on thumbnail
  liveDemo:   "https://your-demo-link.com",
  sourceCode: "https://github.com/yourusername/project",
  featured: false,               // true = highlighted in "Featured" filter
}
```

That's it. The card appears automatically. No HTML, no CSS, no component changes needed.

### Backend (optional — if using the API)

Add the same object to `server/data/projects.json`.

---

## 🎨 Customisation

### Change your name / bio
Search for `Ritik Sharma` in `index.html` and replace with your name.  
Update the `about-text` section paragraphs with your own story.

### Update contact email
Search for `ritik.sharma@example.com` in `index.html` and replace.

### Change colour accent
In the CSS `:root` block, update:
```css
--clr-accent: #c2542a;   /* Change this to any colour you like */
```

### Add a new filter category
In the `filterCategories` array, add your new category name:
```js
const filterCategories = ["All", "Mini Apps", "Games", "JavaScript", "React", "YourCategory"];
```
Then use that exact string as the `category` field in your project objects.

---

## 🔮 Future Upgrades (Roadmap)

- [ ] Migrate to **Vite + React** (split into component files)
- [ ] Connect backend to **MongoDB** for dynamic project management
- [ ] Add **contact form** with email sending via Nodemailer
- [ ] Add **dark mode** toggle
- [ ] Add **project detail pages** with case study writeups
- [ ] Deploy to **Vercel** (frontend) + **Railway** (backend)

---

## 🛠 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | HTML5, CSS3, JavaScript, React 18 |
| Backend   | Node.js, Express                  |
| Fonts     | Sora (display), DM Sans (body)    |
| Icons     | Inline SVG                        |
| Data      | JSON files (DB-ready structure)   |

---

## 📄 License

MIT — free to use, modify, and learn from.
