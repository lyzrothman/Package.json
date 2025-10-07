import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

// quick check
app.get("/api/health", (req, res) => res.json({ ok: true }));

// TEMP stub so we can test wiring (returns a 1x1 pixel)
app.post("/api/generate", (req, res) => {
  const pixel = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=";
  res.json({ image_base64: pixel });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Bridge up on " + port));
