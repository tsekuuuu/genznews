// server.js
import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = "./database.json";

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// 🧠 Helper functions
function readDB() {
  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
}
function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// 📖 Get all data
app.get("/api/data", (req, res) => {
  const db = readDB();
  res.json(db);
});

// ➕ Add news
app.post("/api/news", (req, res) => {
  const db = readDB();
  const newItem = { id: Date.now(), ...req.body };
  db.news.push(newItem);
  writeDB(db);
  res.json({ success: true, news: newItem });
});

// 🗑 Delete news
app.delete("/api/news/:id", (req, res) => {
  const db = readDB();
  db.news = db.news.filter((n) => n.id != req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// 🗳 Add survey
app.post("/api/survey", (req, res) => {
  const db = readDB();
  db.survey.push({ id: Date.now(), ...req.body });
  writeDB(db);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
