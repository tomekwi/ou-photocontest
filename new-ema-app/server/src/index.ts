import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";
import { addUser, isUser, listPhotos, addPhoto, addVote, addComment, getPhoto as getPhotoById } from "./storage";
import type { Photo } from "./storage";

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

app.use(cors());
app.use(express.json({ limit: "15mb" })); // support base64 data URIs

// Health
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Register user
app.post("/api/users", (req, res) => {
  const { userid } = req.body || {};
  if (!userid || typeof userid !== "string") return res.status(400).json({ status: "error", message: "userid required" });
  addUser(userid.trim());
  return res.json({ status: "success" });
});

// List photos (no user check for read)
app.get("/api/photos", (_req, res) => {
  return res.json({ status: "success", data: listPhotos() });
});

// Get one photo
app.get("/api/photos/:id", (req, res) => {
  const p = getPhotoById(req.params.id);
  if (!p) return res.status(404).json({ status: "error", message: "not found" });
  return res.json({ status: "success", data: p });
});

// Create photo
app.post("/api/photos", (req, res) => {
  const { userid, uri, locationLabel, lat, lon } = req.body || {};
  if (!userid || !isUser(userid)) return res.status(403).json({ status: "error", message: "user not registered" });
  if (typeof uri !== "string" || !uri.startsWith("data:image")) return res.status(400).json({ status: "error", message: "uri must be data:image/*;base64,..." });
  const photo: Photo = {
    id: nanoid(10),
    user: userid,
    uri,
    locationLabel: locationLabel || "",
    lat: typeof lat === "number" ? lat : undefined,
    lon: typeof lon === "number" ? lon : undefined,
    votes: 0,
    comments: [],
    createdAt: new Date().toISOString(),
  };
  addPhoto(photo);
  return res.json({ status: "success", data: photo });
});

// Vote
app.post("/api/photos/vote/:id", (req, res) => {
  const { userid } = req.body || {};
  if (!userid || !isUser(userid)) return res.status(403).json({ status: "error", message: "user not registered" });
  const ok = addVote(req.params.id);
  if (!ok) return res.status(404).json({ status: "error", message: "not found" });
  return res.json({ status: "success" });
});

// Comment
app.post("/api/photos/comment/:id", (req, res) => {
  const { userid, comment } = req.body || {};
  if (!userid || !isUser(userid)) return res.status(403).json({ status: "error", message: "user not registered" });
  if (typeof comment !== "string" || !comment.trim()) return res.status(400).json({ status: "error", message: "comment required" });
  const ok = addComment(req.params.id, comment.trim());
  if (!ok) return res.status(404).json({ status: "error", message: "not found" });
  return res.json({ status: "success" });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
