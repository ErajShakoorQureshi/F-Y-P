import express from "express";
import { registerAdmin, loginAdmin , getAdminById, updateAdminName } from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";
import { trackActivity } from "../middleware/activityTracker.js";

const router = express.Router();
router.get("/dashboard", protect, trackActivity, (req, res) => {
  res.json({ message: `Welcome, ${req.user.fullName}` });
});
router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.get("/:id", getAdminById);

router.put("/:id", updateAdminName);
export default router;
