import express from "express";
import { openDb } from "./db.js";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

router.get("/view-results", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/results.html"));
});

router.post("/results", async (req, res) => {
  const db = await openDb();
  const { results } = req.body;

  // Recreate the table fresh on every upload (only keep latest race)
  await db.exec(`
    DROP TABLE IF EXISTS results;
  `);

  await db.exec(`
    CREATE TABLE results (
      bib TEXT PRIMARY KEY,
      time TEXT
    );
  `);

  const stmt = await db.prepare("INSERT OR REPLACE INTO results (bib, time) VALUES (?, ?)");
  for (const runner of results) {
    await stmt.run(runner.bib, runner.time);
  }
  await stmt.finalize();

  res.json({ success: true });
});



router.get("/view-results", (req, res) => {
  res.sendFile("results.html", { root: "public" });
});

router.get("/results", async (req, res) => {
  const db = await openDb();
  const results = await db.all("SELECT * FROM results");
  res.json(results);
});

export default router;
