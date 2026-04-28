import { useState } from "react";
import { loginUser } from "./authService";

export default function LoginScreen({ onLogin, onGoRegister }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    try {
      const user = loginUser({ phone, password });
      onLogin(user);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Connexion</h2>

      <input
        placeholder="Téléphone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Se connecter</button>

      <p onClick={onGoRegister} style={{ cursor: "pointer", color: "blue" }}>
        Pas de compte ? Inscription
      </p>
    </div>
  );
}