import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import { config } from "./config.js";

export interface JwtPayload {
  sub: number;
  email: string;
}

export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, config.jwtSecret, { expiresIn: config.tokenMaxAgeSeconds });
}

export function setAuthCookie(res: Response, token: string): void {
  res.cookie(config.cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: config.cookieSecure,
    maxAge: config.tokenMaxAgeSeconds * 1000,
  });
}

export function clearAuthCookie(res: Response): void {
  res.clearCookie(config.cookieName);
}

export interface AuthedRequest extends Request {
  user?: JwtPayload;
}

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const token = req.cookies?.[config.cookieName];

  if (!token) {
    return res.status(401).json({ message: "Non authentifié (cookie absent)." });
  }

  try {
    const payload = jwt.verify(token, config.jwtSecret) as unknown as JwtPayload;
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ message: "Token invalide ou expiré." });
  }
}
