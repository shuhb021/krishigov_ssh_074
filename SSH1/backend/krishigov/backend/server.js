const express = require("express");
const cors = require("cors");
const path = require("path");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve all frontend files from the krishigov root folder
app.use(express.static(path.join(__dirname, "..")));

// Health check API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", db: "Supabase", message: "KrishiGov server running ✅" });
});

// Catch-all: always return index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../index.html"));
});

// Bind 0.0.0.0 → accessible on local network too
app.listen(PORT, "0.0.0.0", () => {
  const interfaces = os.networkInterfaces();
  let localIP = "localhost";
  Object.values(interfaces).forEach(iface => {
    iface.forEach(i => {
      if (i.family === "IPv4" && !i.internal) localIP = i.address;
    });
  });
  console.log("\n====================================");
  console.log("  KrishiGov Portal Running ✅");
  console.log("====================================");
  console.log(`  Local:    http://localhost:${PORT}`);
  console.log(`  Network:  http://${localIP}:${PORT}`);
  console.log("  Database: Supabase (no local DB needed)");
  console.log("====================================\n");
});
