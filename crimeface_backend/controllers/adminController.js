import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Notification from "../models/Notification.js";

export const registerAdmin = async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;

    if (!fullName || !email || !password || !confirmPassword)
      return res.status(400).json({ message: "All fields are required" });

    if (password !== confirmPassword)
      return res.status(400).json({ message: "Passwords do not match" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered" });

    const admin = await User.create({
      fullName,
      email,
      password,
      role: "admin",
      status: "unverified",
    });

    await Notification.create({
      title: "New Admin Verification Request",
      message: `${admin.fullName} (${admin.email}) wants to be verified.`,
      type: "admin_request",
      createdFor: "superadmin",
    });

    res.status(201).json({
      message:
        "Admin registered successfully. Your account is pending verification by the SuperAdmin. Once verified, you will be able to access CrimeFace features.",
      admin: {
        id: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        status: admin.status,
        role: admin.role,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Email and password are required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    let isAuthenticated = false;

    if (user.role === "superadmin") {
      if (password === user.password) {
        isAuthenticated = true;
      } else {
        try {
          isAuthenticated = await bcrypt.compare(password, user.password);
        } catch {
          isAuthenticated = false;
        }
      }
    } else {
      isAuthenticated = await bcrypt.compare(password, user.password);


      if (user.status !== "verified") {
        return res.status(403).json({
          message:
            "Account not verified. Please wait for SuperAdmin verification.",
        });
      }
    }

    if (!isAuthenticated)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getAdminById = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await User.findById(id).select("-password");
    if (!admin || (admin.role !== "admin" && admin.role !== "superadmin")) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json({
      message: "Admin fetched successfully",
      admin,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateAdminName = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName } = req.body;

    if (!fullName)
      return res.status(400).json({ message: "Full name is required" });

    const admin = await User.findById(id);
    if (!admin || (admin.role !== "admin" && admin.role !== "superadmin")) {
      return res.status(404).json({ message: "Admin not found" });
    }

    admin.fullName = fullName;
    await admin.save();

    res.json({
      message: "Admin name updated successfully",
      admin: {
        id: admin._id,
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
        status: admin.status,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
