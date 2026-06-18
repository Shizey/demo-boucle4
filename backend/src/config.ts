export const config = {
  port: Number(process.env.PORT ?? 4000),
  jwtSecret: process.env.JWT_SECRET ?? "dev-secret-boucle4-ne-pas-utiliser-en-prod",
  clientOrigin: process.env.CLIENT_ORIGIN ?? "http://localhost:5173",
  tokenMaxAgeSeconds: 60 * 60,
  cookieName: "token",
  cookieSecure: process.env.NODE_ENV === "production",
};
