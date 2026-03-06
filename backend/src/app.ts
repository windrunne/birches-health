import cors from "cors";
import express from "express";
import helmet from "helmet";
import { intakeRouter } from "./routes/intake.route.js";

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? "http://localhost:5173"
  })
);
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_request, response) => {
  response.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/intake", intakeRouter);
