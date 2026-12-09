import express from "express";
import { askGemini } from "../controller/aiController.js";
import aiRateLimiter from "../middleware/aiRtaeLimiter.js";
import ai from "../config/gemini.js";
const router=express.Router();
router.post(
    "/ask",
    aiRateLimiter,
    askGemini
);
export default router;