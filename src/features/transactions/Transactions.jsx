import { useState } from "react";
import { TRANSACTIONS } from "../../data/mockData";
import TxRow from "./TxRow";

export default function Transactions({ onBack }) {
  const [opFilter, setOpFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = TRANSACTIONS.filter(tx =>
    (opFilter === "all" || tx.op === opFilter) &&
    (typeFilter === "all" || tx.type === typeFilter)
  );

  return (
    <div>
      <h2>Transactions</h2>
      <button onClick={onBack}>Retour</button>
      {filtered.length === 0 ? (
        <p>Aucune transaction</p>
      ) : (
        filtered.map(tx => <TxRow key={tx.id} tx={tx} />)
      )}
    </div>
  );
}
