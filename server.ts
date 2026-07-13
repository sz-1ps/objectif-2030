import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { Problem } from "./src/types";

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(process.cwd(), "problems_store.json");

// Pre-seeded problems for the 12 regions of Morocco
const SEED_PROBLEMS: Problem[] = [
  {
    id: "seed-1",
    age: 22,
    regionId: "casablanca-settat",
    regionName: "Casablanca-Settat",
    description: "Amélioration nécessaire du réseau de bus et du tramway dans la périphérie de Casablanca pour réduire le temps de trajet des étudiants et travailleurs.",
    likes: 54,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-2",
    age: 35,
    regionId: "fes-meknes",
    regionName: "Fès-Meknès",
    description: "Préservation des fontaines historiques et restauration de certaines façades anciennes de la Médina de Fès qui menacent de tomber en ruine.",
    likes: 42,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-3",
    age: 27,
    regionId: "tanger-tetouan-al-hoceima",
    regionName: "Tanger-Tétouan-Al Hoceïma",
    description: "Mise en place de plus de bacs de tri sélectif et campagnes de sensibilisation au recyclage sur les plages de Tanger et de Martil durant la saison estivale.",
    likes: 29,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-4",
    age: 40,
    regionId: "marrakech-safi",
    regionName: "Marrakech-Safi",
    description: "Installation d'éclairage public à énergie solaire dans les ruelles excentrées de la Médina de Marrakech pour améliorer la sécurité nocturne.",
    likes: 68,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-5",
    age: 24,
    regionId: "rabat-sale-kenitra",
    regionName: "Rabat-Salé-Kénitra",
    description: "Création d'espaces de coworking publics et de hubs technologiques abordables pour encourager les jeunes diplômés et auto-entrepreneurs de Salé.",
    likes: 81,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-6",
    age: 48,
    regionId: "souss-massa",
    regionName: "Souss-Massa",
    description: "Optimisation de l'irrigation dans les zones agricoles d'Agadir et de Chtouka, avec un besoin urgent d'accélérer l'usage des eaux dessalées.",
    likes: 19,
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-7",
    age: 21,
    regionId: "oriental",
    regionName: "L'Oriental",
    description: "Création d'incubateurs de projets technologiques et de centres de formation gratuits aux métiers du numérique pour les jeunes chercheurs d'emploi à Oujda.",
    likes: 31,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-8",
    age: 53,
    regionId: "draa-tafilalet",
    regionName: "Drâa-Tafilalet",
    description: "Difficulté d'accès aux médecins spécialistes dans les oasis isolées près de Tinghir et d'Errachidia. Nécessité d'organiser des caravanes médicales mobiles mensuelles.",
    likes: 72,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-9",
    age: 31,
    regionId: "dakhla-oued-ed-dahab",
    regionName: "Dakhla-Oued Ed-Dahab",
    description: "Besoin de structurer et d'équiper des coopératives de transformation des produits de la mer à Dakhla pour maximiser les retombées économiques locales.",
    likes: 47,
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-10",
    age: 45,
    regionId: "guelmim-oued-noun",
    regionName: "Guelmim-Oued Noun",
    description: "Rénovation et valorisation du site thermal traditionnel d'Abaynou pour en faire un pôle d'écotourisme et créer des emplois durables dans la région.",
    likes: 15,
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-11",
    age: 33,
    regionId: "laayoune-sakia-el-hamra",
    regionName: "Laâyoune-Sakia El Hamra",
    description: "Mise en place de systèmes d'arrosage innovants utilisant exclusivement des eaux usées retraitées pour reverdir les espaces de loisirs publics à Laâyoune.",
    likes: 25,
    createdAt: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "seed-12",
    age: 29,
    regionId: "beni-mellal-khenifra",
    regionName: "Béni Mellal-Khénifra",
    description: "Modernisation des infrastructures d'accueil et balisage sécurisé autour du site touristique d'Ouzoud pour allier forte affluence et sauvegarde écologique.",
    likes: 38,
    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString()
  }
];

// Helper to load problems
function loadProblems(): Problem[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      return JSON.parse(content);
    }
  } catch (error) {
    console.error("Error loading database file. Using seed/in-memory data instead.", error);
  }
  return SEED_PROBLEMS;
}

// Helper to save problems
function saveProblems(problems: Problem[]) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(problems, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing database file.", error);
  }
}

// Initialize memory state
let problemsState: Problem[] = loadProblems();
if (!fs.existsSync(DATA_FILE)) {
  saveProblems(problemsState);
}

app.use(express.json());

// API: Proxy for the official map of Morocco to bypass browser iframe hotlinking blocks
app.get("/api/map-image", (req, res) => {
  const imageUrl = "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/R%C3%A9gions_du_Maroc_2015.svg/600px-R%C3%A9gions_du_Maroc_2015.svg.png";
  
  res.setHeader("Cache-Control", "public, max-age=86400"); // Cache for 1 day
  
  const https = require("https");
  const request = https.get(imageUrl, (response: any) => {
    if (response.statusCode === 200) {
      res.setHeader("Content-Type", response.headers["content-type"] || "image/png");
      response.pipe(res);
    } else {
      res.status(500).send("Error fetching map image");
    }
  });

  request.on("error", (err: any) => {
    console.error("Error proxying map image:", err);
    res.status(500).send("Error proxying map image");
  });
});

// API: Get all problems
app.get("/api/problems", (req, res) => {
  res.json(problemsState);
});

// API: Submit a new problem
app.post("/api/problems", (req, res) => {
  const { age, regionId, regionName, description } = req.body;
  if (!age || !regionId || !regionName || !description) {
    res.status(400).json({ error: "Tous les champs sont requis." });
    return;
  }

  const newProblem: Problem = {
    id: "prob-" + Math.random().toString(36).substr(2, 9),
    age: Number(age),
    regionId,
    regionName,
    description: description.trim(),
    likes: 0,
    createdAt: new Date().toISOString()
  };

  problemsState.unshift(newProblem); // Add to beginning
  saveProblems(problemsState);
  res.status(201).json(newProblem);
});

// API: Like a problem (legacy support)
app.post("/api/problems/:id/like", (req, res) => {
  const { id } = req.params;
  const index = problemsState.findIndex(p => p.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Signalement non trouvé." });
    return;
  }

  problemsState[index].likes += 1;
  saveProblems(problemsState);
  res.json(problemsState[index]);
});

// API: Toggle like (increase or decrease)
app.post("/api/problems/:id/toggle-like", (req, res) => {
  const { id } = req.params;
  const { action } = req.body; // 'like' or 'unlike'
  const index = problemsState.findIndex(p => p.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Signalement non trouvé." });
    return;
  }

  if (action === "unlike") {
    problemsState[index].likes = Math.max(0, problemsState[index].likes - 1);
  } else {
    problemsState[index].likes += 1;
  }
  saveProblems(problemsState);
  res.json(problemsState[index]);
});

// API: Delete a problem
app.delete("/api/problems/:id", (req, res) => {
  const { id } = req.params;
  const index = problemsState.findIndex(p => p.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Signalement non trouvé." });
    return;
  }

  problemsState.splice(index, 1);
  saveProblems(problemsState);
  res.json({ success: true });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Couleurs Vivantes Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
