import ActivityLog from "../models/ActivityLog.js";
import User from "../models/User.js";


export const getAllActivityLogs = async (req, res) => {
  try {
    const logs = await ActivityLog.find()
      .populate("adminId", "fullName email role") 
      .sort({ createdAt: -1 }); 

    res.json({ count: logs.length, logs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getLogsByAdmin = async (req, res) => {
  try {
    const { adminId } = req.params;

    const logs = await ActivityLog.find({ adminId })
      .populate("adminId", "fullName email role")
      .sort({ createdAt: -1 });

    if (logs.length === 0)
      return res.status(404).json({ message: "No activity found for this admin" });

    res.json({ count: logs.length, logs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
