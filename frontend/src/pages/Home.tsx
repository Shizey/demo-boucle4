import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../hooks/useAuth";

export function Home() {
  const { isAuthenticated, user } = useAuth();
  const [message, setMessage] = useState<string>("Chargement…");

  useEffect(() => {
    api
      .getPublic()
      .then((data) => setMessage(data.message))
      .catch((err) => setMessage(`Erreur : ${err.message}`));
  }, []);

  return (
    <div className="card">
      <h1>Page d'accueil</h1>
      <p>Cette page est <strong>publique</strong> : tout le monde peut la voir.</p>

      <div className="info-box">
        <strong>Réponse du backend (/api/public) :</strong>
        <p>{message}</p>
      </div>

      {isAuthenticated ? (
        <p>Vous êtes connecté en tant que <strong>{user?.email}</strong>.</p>
      ) : (
        <p>Vous n'êtes pas connecté. Inscrivez-vous ou connectez-vous pour accéder au dashboard.</p>
      )}
    </div>
  );
}
