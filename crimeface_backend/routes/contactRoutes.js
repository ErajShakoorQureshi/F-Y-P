import express from "express";
import {
  sendContactMessage,
  getAllContacts,
  getContactById,
  deleteAllContacts,
  deleteContactById,
} from "../controllers/contactController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/send-message", sendContactMessage);
router.get("/get-all", protect, getAllContacts);
router.get("/get-contact/:id", protect, getContactById);
router.delete("/delete-all", protect, deleteAllContacts);
router.delete("/delete-contact/:id", protect, deleteContactById);

export default router;
