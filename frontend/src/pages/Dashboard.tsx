import { useEffect, useState } from "react";
import { api } from "../api";
import { useAuth } from "../hooks/useAuth";

export function Dashboard() {
  const { user } = useAuth();
  const [serverMessage, setServerMessage] = useState<string>("Chargement…");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getMe()
      .then((data) => setServerMessage(data.message))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="card">
      <h1>Dashboard</h1>
      <p>
        Bienvenue <strong>{user?.email}</strong> ! Cette page est <strong>protégée</strong> :
        elle nécessite un JWT valide.
      </p>

      <div className="info-box">
        <strong>Réponse de la route protégée (/api/me) :</strong>
        {error ? <p className="error">{error}</p> : <p>{serverMessage}</p>}
      </div>
    </div>
  );
}
