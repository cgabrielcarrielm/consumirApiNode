import React, { useEffect, useState } from "react";
import { loginRequest, protectedRequest } from "./api";

const TOKEN_KEY = "jwt_token";

function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const data = await loginRequest({ email, password });
      localStorage.setItem(TOKEN_KEY, data.token);
      onLogin(data.token, data.user);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="auth-layout">
      <section className="login-card" aria-label="Formulario de inicio de sesion">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">JWT</div>
          <div>
            <h1>Sistema Seguro</h1>
            <p>Autenticacion con token JWT</p>
          </div>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder=""
            autoComplete="email"
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder=""
            autoComplete="current-password"
            required
          />

          {error && <p className="error-message" role="alert">{error}</p>}

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Validando..." : "Iniciar Sesion"}
          </button>
        </form>
      </section>
    </main>
  );
}

function ProtectedScreen({ token, currentUser, onLogout }) {
  const [protectedData, setProtectedData] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const displayedEmail = currentUser?.email || protectedData?.user?.email || "Sesion activa";

  const loadProtectedData = async () => {
    setError("");
    setIsLoading(true);

    try {
      const data = await protectedRequest(token);
      setProtectedData(data);
    } catch (requestError) {
      setError(requestError.message);
      if (requestError.message.toLowerCase().includes("token")) {
        localStorage.removeItem(TOKEN_KEY);
        onLogout();
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProtectedData();
  }, []);

  return (
    <main className="protected-layout">
      <header className="topbar">
        <div className="brand compact">
          <div className="brand-mark" aria-hidden="true">JWT</div>
          <div>
            <h1>Panel Protegido</h1>
            <p>{displayedEmail}</p>
          </div>
        </div>

        <button className="secondary-button" type="button" onClick={onLogout}>
          Cerrar Sesion
        </button>
      </header>

      <section className="protected-content">
        <div className="status-panel">
          <span className="status-dot" aria-hidden="true"></span>
          <div>
            <h2>Endpoint protegido</h2>
            <p>{protectedData?.message || "Validando token..."}</p>
          </div>
        </div>

        {error && <p className="error-message" role="alert">{error}</p>}

        <button className="refresh-button" type="button" onClick={loadProtectedData} disabled={isLoading}>
          {isLoading ? "Consultando..." : "Consumir /protected"}
        </button>

        {protectedData && (
          <pre className="response-box">{JSON.stringify(protectedData, null, 2)}</pre>
        )}
      </section>
    </main>
  );
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (newToken, user) => {
    setToken(newToken);
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setCurrentUser(null);
  };

  if (token) {
    return (
      <ProtectedScreen
        token={token}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
    );
  }

  return <LoginScreen onLogin={handleLogin} />;
}
