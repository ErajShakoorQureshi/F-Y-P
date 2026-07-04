import express from "express";
import {
  getAllAdmins,
  getAdminById,
  updateAdminById,
  deleteAdminById,
  deleteAllAdmins,
  verifyOrUnverifyAdmin,
   markNotificationAsRead,
   getAllNotifications,
   deleteNotificationById,
  deleteAllNotifications,
} from "../controllers/superAdminController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
const verifySuperAdmin = (req, res, next) => {
  if (req.user.role !== "superadmin") {
    return res.status(403).json({ message: "Access denied: Superadmin only" });
  }
  next();
};


router.get("/all-admins", protect, verifySuperAdmin, getAllAdmins);
router.get("/admins/:id", protect, verifySuperAdmin, getAdminById);
router.put("/update-admins/:id", protect, verifySuperAdmin, updateAdminById);
router.delete("/delete-admins/:id", protect, verifySuperAdmin, deleteAdminById);
router.delete("/delete-all-admins", protect, verifySuperAdmin, deleteAllAdmins);
router.get("/notifications", protect, getAllNotifications);
router.put("/notifications/:id/read", protect,verifySuperAdmin, markNotificationAsRead);
router.delete("/notifications/:id", protect, deleteNotificationById);
router.delete("/notifications", protect, deleteAllNotifications);
router.put("/verify-admin/:id", protect,verifySuperAdmin, verifyOrUnverifyAdmin);

export default router;
