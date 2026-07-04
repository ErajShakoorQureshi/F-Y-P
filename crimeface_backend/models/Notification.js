import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ["admin_request", "system", "info"], default: "info" },
    read: { type: Boolean, default: false },
    createdFor: { type: String, enum: ["superadmin", "admin"], default: "superadmin" },
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
