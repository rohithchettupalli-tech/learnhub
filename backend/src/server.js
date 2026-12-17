import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3001);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

const allowedOrigins = (process.env.ALLOWED_ORIGINS || "http://localhost:8080,http://127.0.0.1:8080,http://127.0.0.1:5500,http://localhost:3001,https://rohithchettupalli-tech.github.io")
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error("Origin not allowed by CORS"));
    }
}));
app.use(express.json({ limit: "32kb" }));

const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many AI requests. Please wait a minute and try again." }
});

app.get("/api/health", (req, res) => {
    res.json({
        ok: true,
        service: "techspace-backend",
        providerConfigured: Boolean(GEMINI_API_KEY && GEMINI_API_KEY !== "your_gemini_api_key_here")
    });
});

app.post("/api/ai", limiter, async (req, res) => {
    const mode = String(req.body?.mode || "concept").slice(0, 32);
    const topic = String(req.body?.topic || "Programming").slice(0, 100);
    const prompt = String(req.body?.prompt || "").trim();
    const hintFirst = Boolean(req.body?.hintFirst ?? true);

    if (!prompt || prompt.length > 4000) {
        return res.status(400).json({ error: "Prompt must be between 1 and 4000 characters." });
    }

    if (!GEMINI_API_KEY || GEMINI_API_KEY === "your_gemini_api_key_here") {
        return res.status(503).json({
            error: "GEMINI_API_KEY is not configured in backend/.env. Using static fallback until key is added."
        });
    }

    const sysRule = `You are the Techspace EdTech AI Tutor helping with "${topic}" (mode: ${mode}). ${hintFirst ? "Coach with hints first." : "Provide step-by-step fix guidance."}`;

    try {
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
        const upstream = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: sysRule }] },
                contents: [{ role: "user", parts: [{ text: prompt }] }],
                generationConfig: { temperature: 0.4, maxOutputTokens: 900 }
            })
        });
        const payload = await upstream.json();
        if (!upstream.ok) {
            return res.status(502).json({ error: payload?.error?.message || "Upstream AI provider error" });
        }
        const reply = payload?.candidates?.[0]?.content?.parts?.[0]?.text || "No reply returned.";
        return res.json({ reply });
    } catch (err) {
        return res.status(500).json({ error: "AI proxy request failed: " + err.message });
    }
});

// Serve static Techspace frontend when deployed together
const frontendRoot = path.resolve(__dirname, "../..");
app.use(express.static(frontendRoot));

app.listen(PORT, () => {
    console.log(`Techspace server listening on http://localhost:${PORT}`);
});
