import { Router } from "express";
import fs from "fs";
import path from "path";

const router = Router();
const schemesFile = path.join(__dirname, "../data/schemes.json");

// GET all schemes
router.get("/", (req, res) => {
  try {
    const data = fs.readFileSync(schemesFile, "utf-8");
    const schemes = JSON.parse(data);
    res.json(schemes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load schemes" });
  }
});

export default router;
