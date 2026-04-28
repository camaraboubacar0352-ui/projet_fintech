import { useState } from "react";
import { registerUser } from "./authService";

export default function RegisterScreen({ onGoLogin }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    try {
      registerUser(form);
      alert("Compte créé !");
      onGoLogin();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Inscription</h2>

      <input name="name" placeholder="Nom" onChange={handleChange} />
      <input name="phone" placeholder="Téléphone" onChange={handleChange} />
      <input name="password" type="password" placeholder="Mot de passe" onChange={handleChange} />

      <button onClick={handleSubmit}>Créer un compte</button>

      <p onClick={onGoLogin} style={{ cursor: "pointer", color: "blue" }}>
        Déjà un compte ? Connexion
      </p>
    </div>
  );
}