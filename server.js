const express = require("express");
const fetch = require("node-fetch"); // fetch pour Node.js

const app = express();
const PORT = 3000;

app.get("/api/matches", async (req, res) => {
  try {
    const url = "https://1x-bet.mobi/LiveFeed/GetSportsShortZip?sports=40&lng=fr&gr=54&country=96";
    const response = await fetch(url, {
      headers: {
        "Accept-Encoding": "gzip, deflate, br",
        "Accept": "application/json"
      }
    });

    const data = await response.json();
    res.json(data); // 🔥 renvoyer les données au navigateur
  } catch (err) {
    res.status(500).json({ error: "Impossible de récupérer les matchs" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});