import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getAllActivityLogs, getLogsByAdmin } from "../controllers/activityController.js";

const router = express.Router();
const verifySuperAdmin = (req, res, next) => {
  if (req.user.role !== "superadmin") {
    return res.status(403).json({ message: "Access denied. SuperAdmin only." });
  }
  next();
};


router.get("/all", protect, verifySuperAdmin, getAllActivityLogs);
router.get("/admin/:adminId", protect, verifySuperAdmin, getLogsByAdmin);

export default router;
