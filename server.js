<<<<<<< HEAD
require("dotenv").config();
const express = require("express");
const cors    = require("cors");
const path    = require("path");

const app  = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post("/generate", async (req, res) => {
  const input = (req.body.input || "").trim();

  if (!input) {
    return res.status(400).json({ error: "No input provided." });
  }

  const API_KEY = process.env.GROQ_API_KEY;

  if (!API_KEY) {
    return res.status(500).json({ error: "GROQ_API_KEY not set in .env file." });
  }

  const prompt = `You are a productivity assistant. The user has described their tasks for the day.
Convert their input into a structured task list.

User input: "${input}"

Respond ONLY with a valid JSON array — no markdown, no backticks, no explanation whatsoever.
Just the raw JSON array.

Each object in the array must have exactly these fields:
- "title":    string  — Clean actionable task name, 3-8 words
- "priority": string  — One of: "high", "medium", "low"
- "duration": number  — Estimated minutes. Be realistic:
    studying = 60-120, gym = 60, calls = 15-30, groceries = 45,
    reading = 30, coding = 60-120, meetings = 30-60, emails = 20
- "category": string  — One of: "study", "fitness", "work", "personal", "errands", "health", "social"
- "note":     string  — One short motivational tip or reason for this priority (max 12 words)

Priority rules:
  - high:   deadlines, exams, urgent deliverables
  - medium: important but flexible, health, exercise
  - low:    nice-to-have, social, entertainment

Example output:
[
  {"title":"Study DSA algorithms","priority":"high","duration":90,"category":"study","note":"Daily practice compounds into real skill over time."},
  {"title":"Morning gym session","priority":"medium","duration":60,"category":"fitness","note":"Physical activity boosts focus and reduces stress."}
]`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type":  "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model:      "llama-3.3-70b-versatile",
        max_tokens: 1500,
        messages: [
          { role: "user", content: prompt }
        ]
      })
    });

    const data = await response.json();

    console.log("API RESPONSE:", JSON.stringify(data, null, 2));

    if (!response.ok) {
      console.error("Groq API error:", data);
      return res.status(502).json({ error: data.error?.message || "Upstream API error" });
    }

    const rawText = data.choices?.[0]?.message?.content || "";

    const cleaned = rawText.replace(/```json|```/gi, "").trim();

    let tasks;
    try {
      tasks = JSON.parse(cleaned);
    } catch (parseErr) {
      console.error("JSON parse failed. Raw text was:\n", rawText);
      return res.status(502).json({ error: "AI returned invalid JSON. Try rephrasing your input." });
    }

    if (!Array.isArray(tasks)) {
      return res.status(502).json({ error: "AI returned unexpected format." });
    }

    const sanitized = tasks.map(t => ({
      title:    String(t.title    || "Untitled task"),
      priority: ["high","medium","low"].includes(t.priority) ? t.priority : "medium",
      duration: Number.isFinite(t.duration) && t.duration > 0 ? t.duration : 30,
      category: String(t.category || "personal"),
      note:     String(t.note     || "")
    }));

    res.json(sanitized);

  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════╗
  ║   SmartDo Server running!             ║
  ║   http://localhost:${PORT}               ║
  ║                                       ║
  ║   Open http://localhost:${PORT}          ║
  ║   in your browser to use the app.     ║
  ╚═══════════════════════════════════════╝
  `);
=======
require("dotenv").config();
const express = require("express");
const cors    = require("cors");
const path    = require("path");

const app  = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post("/generate", async (req, res) => {
  const input = (req.body.input || "").trim();

  if (!input) {
    return res.status(400).json({ error: "No input provided." });
  }

  const API_KEY = process.env.GROQ_API_KEY;

  if (!API_KEY) {
    return res.status(500).json({ error: "GROQ_API_KEY not set in .env file." });
  }

  const prompt = `You are a productivity assistant. The user has described their tasks for the day.
Convert their input into a structured task list.

User input: "${input}"

Respond ONLY with a valid JSON array — no markdown, no backticks, no explanation whatsoever.
Just the raw JSON array.

Each object in the array must have exactly these fields:
- "title":    string  — Clean actionable task name, 3-8 words
- "priority": string  — One of: "high", "medium", "low"
- "duration": number  — Estimated minutes. Be realistic:
    studying = 60-120, gym = 60, calls = 15-30, groceries = 45,
    reading = 30, coding = 60-120, meetings = 30-60, emails = 20
- "category": string  — One of: "study", "fitness", "work", "personal", "errands", "health", "social"
- "note":     string  — One short motivational tip or reason for this priority (max 12 words)

Priority rules:
  - high:   deadlines, exams, urgent deliverables
  - medium: important but flexible, health, exercise
  - low:    nice-to-have, social, entertainment

Example output:
[
  {"title":"Study DSA algorithms","priority":"high","duration":90,"category":"study","note":"Daily practice compounds into real skill over time."},
  {"title":"Morning gym session","priority":"medium","duration":60,"category":"fitness","note":"Physical activity boosts focus and reduces stress."}
]`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type":  "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model:      "llama-3.3-70b-versatile",
        max_tokens: 1500,
        messages: [
          { role: "user", content: prompt }
        ]
      })
    });

    const data = await response.json();

    console.log("API RESPONSE:", JSON.stringify(data, null, 2));

    if (!response.ok) {
      console.error("Groq API error:", data);
      return res.status(502).json({ error: data.error?.message || "Upstream API error" });
    }

    const rawText = data.choices?.[0]?.message?.content || "";

    const cleaned = rawText.replace(/```json|```/gi, "").trim();

    let tasks;
    try {
      tasks = JSON.parse(cleaned);
    } catch (parseErr) {
      console.error("JSON parse failed. Raw text was:\n", rawText);
      return res.status(502).json({ error: "AI returned invalid JSON. Try rephrasing your input." });
    }

    if (!Array.isArray(tasks)) {
      return res.status(502).json({ error: "AI returned unexpected format." });
    }

    const sanitized = tasks.map(t => ({
      title:    String(t.title    || "Untitled task"),
      priority: ["high","medium","low"].includes(t.priority) ? t.priority : "medium",
      duration: Number.isFinite(t.duration) && t.duration > 0 ? t.duration : 30,
      category: String(t.category || "personal"),
      note:     String(t.note     || "")
    }));

    res.json(sanitized);

  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════╗
  ║   SmartDo Server running!             ║
  ║   http://localhost:${PORT}               ║
  ║                                       ║
  ║   Open http://localhost:${PORT}          ║
  ║   in your browser to use the app.     ║
  ╚═══════════════════════════════════════╝
  `);
>>>>>>> b8b7e1eb96bbde217f1354ddda304951a89e697e
});