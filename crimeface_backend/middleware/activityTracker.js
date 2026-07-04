import ActivityLog from "../models/ActivityLog.js";

export const trackActivity = async (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    await ActivityLog.create({
      adminId: req.user._id,
      route: req.originalUrl,
      method: req.method,
      action: `Accessed ${req.originalUrl}`,
    });
  }
  next();
};
