import express from "express";
import { getCounts, fetchCategoryCounts } from "./counter.js";
import cron from "node-cron";

const router = express.Router();

// Refresh data every 5 seconds
cron.schedule("*/5 * * * * *", async () => {
  console.log("Updating category counts...");
  await fetchCategoryCounts();
});

// Endpoint to get category counts
router.get("/counts", (req, res) => {
  res.json(getCounts());
});

export default router;
