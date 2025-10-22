import express from "express";
import bodyParser from "body-parser";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Chat Endpoint
app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "Keine Nachricht übergeben." });

  try {
    const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "Du bist der digitale Assistent von MO CarConcept. Antworte freundlich, professionell und hilfsbereit auf Fragen zu Fahrzeugaufbereitung, Keramikversiegelung, Lackkorrektur und Serviceleistungen."
          },
          { role: "user", content: message }
        ],
        max_tokens: 300
      })
    });

    const data = await openaiRes.json();
    const reply = data.choices?.[0]?.message?.content || "Entschuldige, ich habe dich nicht verstanden.";
    res.json({ reply });
  } catch (err) {
    console.error("Fehler beim Chat:", err);
    res.status(500).json({ error: "Fehler beim KI-Dienst" });
  }
});

app.get("/", (req, res) => res.send("MO CarConcept Chatbot läuft ✅"));

app.listen(PORT, () => console.log(`Server läuft auf Port ${PORT}`));
