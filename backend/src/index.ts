import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import { config } from "./config.js";
import { userStore } from "./store.js";
import {
  signToken,
  requireAuth,
  setAuthCookie,
  clearAuthCookie,
  type AuthedRequest,
} from "./auth.js";

const app = express();

app.use(
  cors({
    origin: config.clientOrigin,
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

function isValidEmail(email: unknown): email is string {
  return typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPassword(password: unknown): password is string {
  return typeof password === "string" && password.length >= 6;
}

app.get("/api/public", (_req, res) => {
  res.json({
    message: "Ceci est une ressource publique, accessible par tout le monde.",
    time: new Date().toISOString(),
  });
});

app.post("/api/register", async (req, res) => {
  const { email, password } = req.body ?? {};

  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Email invalide." });
  }
  if (!isValidPassword(password)) {
    return res.status(400).json({ message: "Le mot de passe doit faire au moins 6 caractères." });
  }
  if (userStore.findByEmail(email)) {
    return res.status(409).json({ message: "Un compte existe déjà avec cet email." });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = userStore.create(email, passwordHash);
  const token = signToken({ sub: user.id, email: user.email });

  setAuthCookie(res, token);
  res.status(201).json({ user: { id: user.id, email: user.email } });
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body ?? {};

  if (!isValidEmail(email) || !isValidPassword(password)) {
    return res.status(400).json({ message: "Identifiants invalides." });
  }

  const user = userStore.findByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: "Email ou mot de passe incorrect." });
  }

  const token = signToken({ sub: user.id, email: user.email });
  setAuthCookie(res, token);
  res.json({ user: { id: user.id, email: user.email } });
});

app.post("/api/logout", (_req, res) => {
  clearAuthCookie(res);
  res.json({ message: "Déconnecté." });
});

app.get("/api/me", requireAuth, (req: AuthedRequest, res) => {
  res.json({
    message: "Ressource protégée : vous êtes bien authentifié.",
    user: req.user,
  });
});

app.listen(config.port, () => {
  console.log(`Backend démarré sur http://localhost:${config.port}`);
  console.log(`CORS autorisé pour l'origine : ${config.clientOrigin}`);
});
