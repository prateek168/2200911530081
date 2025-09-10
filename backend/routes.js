import express from "express";
import crypto from "crypto";

const router = express.Router();
let urls = {};


router.post("/", (req, res) => {
  const { url, validity = 30 } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortCode = crypto.randomBytes(3).toString("hex");
  const expiryTime = new Date(Date.now() + validity * 60 * 1000);

  urls[shortCode] = { originalUrl: url, expiryTime };

  return res.json({
    shortCode,
    shortLink: `http://localhost:3000/shorturls/${shortCode}`,
    expiry: expiryTime,
  });
});

router.get("/:code", (req, res) => {
  const { code } = req.params;
  const data = urls[code];

  if (!data) return res.status(404).json({ error: "URL not found" });

  if (new Date() > data.expiryTime) {
    delete urls[code];
    return res.status(410).json({ error: "URL expired" });
  }

  return res.redirect(data.originalUrl);
});

export default router;
