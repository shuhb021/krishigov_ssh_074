const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Serve Frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Server running ✅ — Database handled by Supabase" });
});

// Start Server
app.listen(5000, () => {
  console.log("Server running → http://localhost:5000/krishigov-portal.html");
  console.log("Database → Supabase (no local DB needed) ✅");
});
