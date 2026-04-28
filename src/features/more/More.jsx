import { USER } from "../../data/mockData";

export default function More({ onLogout }) {
  return (
    <div>
      <h2>Menu</h2>
      <p>{USER.name} ({USER.phone})</p>
      <ul>
        <li>Dashboard</li>
        <li>Transactions</li>
        <li>Transfert</li>
        <li>Crédit / Score</li>
        <li>Paramètres</li>
        <li>Sécurité</li>
        <li>Aide & Support</li>
      </ul>
      <button onClick={onLogout}>Déconnexion</button>
    </div>
  );
}
