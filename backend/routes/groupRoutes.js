import express from "express";
import { createGroup, getGroups } from "../controllers/groupController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createGroup);  // <--- protect here
router.get("/", protect, getGroups);

export default router;
