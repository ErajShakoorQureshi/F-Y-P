import User from "../models/User.js";
import Notification from "../models/Notification.js";

export const getAllAdmins = async (req, res) => {
  try {
    const admins = await User.find({ role: "admin" }).select("-password");
    res.status(200).json(admins);
  } catch (error) {
    console.error("Error fetching admins:", error);
    res.status(500).json({ message: "Server error while fetching admins" });
  }
};


export const getAdminById = async (req, res) => {
  try {
    const admin = await User.findOne({ _id: req.params.id, role: "admin" }).select("-password");
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    res.status(200).json(admin);
  } catch (error) {
    console.error("Error fetching admin by ID:", error);
    res.status(500).json({ message: "Server error while fetching admin" });
  }
};


export const updateAdminById = async (req, res) => {
  console.log(req)
  try {
    const { fullName, email, role } = req.body;

    const updatedAdmin = await User.findOneAndUpdate(
      { _id: req.params.id, role: "admin" },
      { fullName, email, role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!updatedAdmin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.status(200).json({
      message: "Admin updated successfully",
      admin: updatedAdmin,
    });
  } catch (error) {
    console.error("Error updating admin:", error);
    res.status(500).json({ message: "Server error while updating admin" });
  }
};


export const deleteAdminById = async (req, res) => {
  try {
    const deletedAdmin = await User.findOneAndDelete({ _id: req.params.id, role: "admin" });
    if (!deletedAdmin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    res.status(200).json({ message: "Admin deleted successfully" });
  } catch (error) {
    console.error("Error deleting admin:", error);
    res.status(500).json({ message: "Server error while deleting admin" });
  }
};


export const deleteAllAdmins = async (req, res) => {
  try {
    const result = await User.deleteMany({ role: "admin" });
    res.status(200).json({
      message: `All admins deleted successfully (${result.deletedCount} removed)`,
    });
  } catch (error) {
    console.error("Error deleting all admins:", error);
    res.status(500).json({ message: "Server error while deleting all admins" });
  }
};

export const getAllNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ createdFor: "superadmin" })
      .sort({ createdAt: -1 });

    res.json({ notifications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const markNotificationAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findById(id);
    if (!notification) return res.status(404).json({ message: "Notification not found" });

    notification.read = true;
    await notification.save();

    res.json({ message: "Marked as read", notification });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteNotificationById = async (req, res) => {
  try {
    const { id } = req.params;
    const notification = await Notification.findByIdAndDelete(id);

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    res.status(200).json({
      message: "Notification deleted successfully",
      deletedId: id,
    });
  } catch (error) {
    console.error("Error deleting notification:", error);
    res.status(500).json({ message: "Server error while deleting notification" });
  }
};


export const deleteAllNotifications = async (req, res) => {
  try {
    const result = await Notification.deleteMany({});
    res.status(200).json({
      message: `All notifications deleted successfully (${result.deletedCount} removed)`,
    });
  } catch (error) {
    console.error("Error deleting all notifications:", error);
    res.status(500).json({ message: "Server error while deleting all notifications" });
  }
};

export const verifyOrUnverifyAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["verified", "unverified"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const admin = await User.findByIdAndUpdate(
      id,
      { status },           
      { new: true }        
    );

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json({
      message: `Admin has been ${
        status === "verified" ? "verified ✅" : "unverified ⚠️"
      } successfully.`,
      admin: {
        id: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        status: admin.status,
        role: admin.role,
      },
    });

  } catch (error) {
    console.error("VERIFY ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};