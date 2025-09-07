// =============================
// OLD/COMMENTED CODE (for reference)
// =============================

// import express from "express";
// import fetch from "node-fetch";
// import cors from "cors";
// import 'dotenv/config';

// console.log(process.env.API_KEY); // test if it's working

// const app = express();
// app.use(cors());
// app.use(express.json());

// const API_KEY = "";

// app.post("/ask", async (req, res) => {
//   try {
//     const response = await fetch("https://api.perplexity.ai/chat/completions", {
//       method: "POST",
//       headers: {
//         "Authorization": `Bearer ${API_KEY}`,
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(req.body),
//     });

//     const data = await response.json();
//     res.json(data);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Something went wrong" });
//   }
// });

// app.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });

// import express from "express";

// const app = express();

// app.get("/", (req, res) => {
//   res.send("Server is running!");
// });

// app.listen(3000, () => {
//   console.log("Server running on http://localhost:3000");
// });

// =============================
// DEPLOYMENT-READY SERVER.JS
// =============================

import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import multer from "multer";
import Tesseract from "tesseract.js";
import fetch from "node-fetch";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// ES Modules replacement for __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads folder exists
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

// Initialize Express app
const app = express();
app.use(cors());
app.use(express.json());

// Configure multer to store uploaded images
const upload = multer({ dest: "uploads/" });

// Health check
app.get("/", (req, res) => {
  res.send("✅ Server is running!");
});

// Analyze image route
app.post("/analyze-image", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded." });
  }

  const filePath = path.join(__dirname, req.file.path);

  try {
    // Step 1: Extract text from image
    const { data: { text } } = await Tesseract.recognize(filePath, "eng");

    // Step 2: Call Perplexity API
    const response = await fetch("https://api.perplexity.ai/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "sonar",
        messages: [{ role: "user", content: `Analyze this extracted text:\n\n${text}` }],
      }),
    });

    const rawText = await response.text();

    if (!response.ok) {
      fs.unlinkSync(filePath);
      return res.status(response.status).json({ error: "Perplexity API failed", details: rawText });
    }

    let perplexityData;
    try {
      perplexityData = JSON.parse(rawText);
    } catch {
      fs.unlinkSync(filePath);
      return res.status(500).json({ error: "Invalid JSON from Perplexity API", raw: rawText });
    }

    const assistantMessage = perplexityData.choices?.[0]?.message?.content || "No analysis available";

    // Delete uploaded file after processing
    fs.unlinkSync(filePath);

    // Return AI analysis
    res.json({ analysis: assistantMessage });

  } catch (err) {
    console.error(err);
    fs.unlinkSync(filePath);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});

// Start server (Render will assign PORT in production)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
