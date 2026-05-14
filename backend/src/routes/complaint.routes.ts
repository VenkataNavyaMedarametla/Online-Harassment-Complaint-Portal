import { Router } from "express";
import { db } from "../db/db";
import { complaints } from "../db/schema";
import { eq } from "drizzle-orm";
import multer from "multer";

const router = Router();

/* FILE UPLOAD CONFIG */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + file.originalname;
    cb(null, unique);
  }
});
const upload = multer({ storage });

/* SUBMIT COMPLAINT */
router.post("/", upload.single("upload"), async (req, res) => {
  const body = req.body as any;

  const trackingId = "SV-" + Date.now();

  const file = (req as any).file;
  const proofFile = file ? file.filename : null;

  await db.insert(complaints).values({
    trackingId,
    userId: body.userId ? Number(body.userId) : null,
    userName: body.userName,
    email: body.email,
    accusedName: body.accusedName,
    location: body.location,
    contact: body.contact,
    description: body.description,
    proofFile,
    mode: body.mode,  // user / guest
    status: "Pending"
  });

  res.json({ trackingId });
});

/* GET ALL (ADMIN) */
router.get("/", async (req, res) => {
  const data = await db.select().from(complaints);
  res.json(data);
});

/* UPDATE STATUS */
router.put("/:id/status", async (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  await db.update(complaints).set({ status }).where(eq(complaints.id, id));
  res.json({ message: "Status updated" });
});

/* TRACK */
router.get("/track/:trackingId", async (req, res) => {
  const { trackingId } = req.params;

  const result = await db
    .select()
    .from(complaints)
    .where(eq(complaints.trackingId, trackingId));

  if (result.length === 0) return res.status(404).json({ error: "Not found" });

  res.json(result[0]);
});

export default router;
