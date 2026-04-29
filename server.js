/**
 * server.js
 * Entry point for the Node.js backend.
 * Currently serves the static portfolio and exposes a REST API
 * that returns project data from JSON. Ready for database integration.
 *
 * Usage:
 *   npm install
 *   node server/server.js        (production)
 *   npx nodemon server/server.js (development, auto-restart)
 */

const express  = require("express");
const cors     = require("cors");
const path     = require("path");
const projects = require("./data/projects.json");

const app  = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Serve the built React / HTML frontend from the project root
app.use(express.static(path.join(__dirname, "..")));

// ── API Routes ──────────────────────────────────────────────────

/**
 * GET /api/projects
 * Returns all projects.
 * Optional query: ?category=Games
 */
app.get("/api/projects", (req, res) => {
  const { category } = req.query;

  if (category && category !== "All") {
    const filtered = projects.filter(
      p =>
        p.category === category ||
        p.tags.some(t => t.toLowerCase() === category.toLowerCase())
    );
    return res.json({ success: true, count: filtered.length, data: filtered });
  }

  res.json({ success: true, count: projects.length, data: projects });
});

/**
 * GET /api/projects/:id
 * Returns a single project by ID.
 */
app.get("/api/projects/:id", (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (!project) {
    return res.status(404).json({ success: false, message: "Project not found" });
  }
  res.json({ success: true, data: project });
});

/**
 * GET /api/future-projects
 * Returns future/planned projects.
 */
app.get("/api/future-projects", (req, res) => {
  const future = require("./data/future-projects.json");
  res.json({ success: true, count: future.length, data: future });
});

/**
 * POST /api/contact  (stub — wire to email service / DB later)
 * Body: { name, email, message }
 */
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "All fields required" });
  }
  // TODO: Connect to email service (SendGrid / Nodemailer) or save to DB
  console.log("📬 Contact form submission:", { name, email, message });
  res.json({ success: true, message: "Message received! I'll get back to you soon." });
});

// ── Catch-all: send index.html for SPA routing ──────────────────
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "index.html"));
});

// ── Start ───────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀  Server running at http://localhost:${PORT}`);
  console.log(`📁  API available at http://localhost:${PORT}/api/projects\n`);
});
