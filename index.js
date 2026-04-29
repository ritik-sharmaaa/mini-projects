/**
 * config/index.js
 * Centralised server configuration.
 * Values are read from environment variables with safe defaults.
 * Create a .env file in the project root to override any of these.
 *
 * Example .env:
 *   PORT=3001
 *   NODE_ENV=development
 *   MONGO_URI=mongodb://localhost:27017/portfolio
 *   CONTACT_EMAIL=ritik.sharma@example.com
 */

require("dotenv").config();

const config = {
  // Server
  port:    process.env.PORT     || 3001,
  env:     process.env.NODE_ENV || "development",

  // Database (uncomment & configure when adding MongoDB)
  // mongoUri: process.env.MONGO_URI || "mongodb://localhost:27017/portfolio",

  // Contact form
  contactEmail: process.env.CONTACT_EMAIL || "ritik.sharma@example.com",

  // CORS — add your deployed frontend URL here in production
  allowedOrigins: [
    "http://localhost:3000",
    "http://localhost:5173", // Vite dev server
  ],
};

module.exports = config;
