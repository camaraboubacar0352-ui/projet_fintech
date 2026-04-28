import { useState } from "react";
import { ACCOUNTS, fmt } from "../../data/mockData";

export default function Transfer() {
  const [selectedOp, setSelectedOp] = useState(null);
  const [phone, setPhone] = useState("+224 620 00 00 01");
  const [amount, setAmount] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!selectedOp || !amount) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div>
        <h2>Transfert envoyé !</h2>
        <p>{fmt(parseInt(amount) || 0)} envoyés vers {phone}</p>
        <button onClick={() => { setSent(false); setAmount(""); setSelectedOp(null); }}>
          Nouveau transfert
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>Transfert</h2>
      <p>Choisir un opérateur :</p>
      {ACCOUNTS.map(acc => (
        <button key={acc.id} onClick={() => setSelectedOp(acc.id)}>
          {acc.label}
        </button>
      ))}
      <input value={phone} onChange={(e) => setPhone(e.target.value)} />
      <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Montant" />
      <button onClick={handleSend}>Envoyer</button>
    </div>
  );
}
