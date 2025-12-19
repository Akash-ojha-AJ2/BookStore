import express from "express";
import cors from "cors";
import "dotenv/config";
import job from "./lib/cron.js";

import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import { connectDB } from "./lib/db.js";

const app = express();
const PORT = process.env.PORT || 4000;

job.start();

// ✅ ONLY ONE BODY PARSER WITH LIMIT
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use(cors());

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  connectDB();
});
