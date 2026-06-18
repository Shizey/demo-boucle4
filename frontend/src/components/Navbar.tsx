import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <div className="navbar-links">
        <Link to="/">Accueil (public)</Link>
        <Link to="/dashboard">Dashboard (protégé)</Link>
      </div>

      <div className="navbar-auth">
        {isAuthenticated ? (
          <>
            <span className="navbar-user">{user?.email}</span>
            <button onClick={handleLogout}>Se déconnecter</button>
          </>
        ) : (
          <>
            <Link to="/login">Connexion</Link>
            <Link to="/register">Inscription</Link>
          </>
        )}
      </div>
    </nav>
  );
}
