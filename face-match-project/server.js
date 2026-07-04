import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();

app.use(cors());
app.use(express.json({ limit: "100mb" })); // large images handle
app.use(express.static("public"));

/**
 * ✅ Local MongoDB (Compass) default:
 * mongodb://127.0.0.1:27017/face_match_db
 *
 * Agar Atlas use karna ho to MONGO_URI env me set kar den.
 */
const MONGO_URI =
  process.env.MONGO_URI || "mongodb+srv://digital8world1_db_user:S8uPWnbhiMc98lfN@cluster0.desdxyk.mongodb.net/?appName=Cluster0";

// Mongo connect
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((e) => console.log("❌ MongoDB error:", e.message));

mongoose.connection.on("error", (e) =>
  console.log("❌ MongoDB runtime error:", e.message)
);

// Schema
const RecordSchema = new mongoose.Schema(
  {
    imageBase64: { type: String, required: true },
    name: { type: String, default: "" },
    age: { type: Number, default: null },
    cnic: { type: String, default: "" },
    description: { type: String, default: "" },
    descriptor: { type: [Number], required: true }, // face descriptor (128 length)
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const Record = mongoose.model("Record", RecordSchema);

// ---------------- Similarity helpers ----------------
function cosineSimilarity(a, b) {
  let dot = 0,
    na = 0,
    nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

// similarity (0..1) -> percent
function similarityToPercent(sim) {
  // threshold tune (LOW)
  const LOW = 0.45; // below this => 0%
  if (sim <= LOW) return 0;

  const pct = ((sim - LOW) / (1 - LOW)) * 100;
  return Math.max(0, Math.min(100, Math.round(pct)));
}

// ---------------- API Routes ----------------

// ✅ Get all records (for list on frontend)
app.get("/api/records", async (req, res) => {
  try {
    const records = await Record.find({}, { descriptor: 0 }).sort({
      createdAt: -1,
    });
    res.json({ ok: true, count: records.length, records });
  } catch (e) {
    res.status(500).json({ ok: false, message: e.message });
  }
});

// ✅ Enroll/Save record
app.post("/api/enroll", async (req, res) => {
  try {
    const { imageBase64, name, age, cnic, description, descriptor } = req.body;

    if (!imageBase64)
      return res
        .status(400)
        .json({ ok: false, message: "imageBase64 missing" });

    if (!Array.isArray(descriptor) || descriptor.length < 64)
      return res
        .status(400)
        .json({ ok: false, message: "descriptor missing/invalid" });

    const doc = await Record.create({
      imageBase64,
      name: (name || "").trim(),
      age: age === null || age === undefined || age === "" ? null : Number(age),
      cnic: (cnic || "").trim(),
      description: (description || "").trim(),
      descriptor: descriptor.map(Number),
    });

    res.json({ ok: true, id: doc._id });
  } catch (e) {
    res.status(500).json({ ok: false, message: e.message });
  }
});

// ✅ Match record
app.post("/api/match", async (req, res) => {
  try {
    const { descriptor } = req.body;

    if (!Array.isArray(descriptor) || descriptor.length < 64)
      return res
        .status(400)
        .json({ ok: false, message: "descriptor missing/invalid" });

    const all = await Record.find({});
    if (all.length === 0) return res.json({ ok: true, best: null, top: [] });

    const scored = all.map((r) => {
      const sim = cosineSimilarity(descriptor, r.descriptor);
      const percent = similarityToPercent(sim);

      return {
        id: r._id,
        name: r.name,
        age: r.age,
        cnic: r.cnic,
        description: r.description,
        imageBase64: r.imageBase64,
        percent,
        similarity: sim,
      };
    });

    // best similarity first
    scored.sort((a, b) => b.similarity - a.similarity);

    const top = scored.slice(0, 5);
    const best = top[0] && top[0].percent > 0 ? top[0] : null;

    res.json({ ok: true, best, top });
  } catch (e) {
    res.status(500).json({ ok: false, message: e.message });
  }
});

// ✅ Clear all records
app.delete("/api/records", async (req, res) => {
  try {
    await Record.deleteMany({});
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, message: e.message });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ ok: true, mongo: mongoose.connection.readyState });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));