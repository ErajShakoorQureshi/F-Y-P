import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import adminRoutes from "./routes/adminRoutes.js";
import superAdminRoutes from "./routes/superAdminRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";
import imageEnhancerRoutes from './routes/imageEnhancerRoutes.js';
import GapGANRoutes from "./routes/GapGANRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use("/api/admin", adminRoutes);
app.use("/api/superadmin", superAdminRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/activity", activityRoutes);
app.use('/api/enhancer', imageEnhancerRoutes);
app.use('/api/gap-gan', GapGANRoutes);

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
