import { TRANSACTIONS } from "../../data/mockData";

export default function AccountDetail({ account, onBack }) {
  const txs = TRANSACTIONS.filter(tx => tx.op === account.id);

  return (
    <div>
      <h2>{account.label}</h2>
      <p>Solde: {account.balance.toLocaleString("fr-FR")} {account.currency}</p>
      <h3>Transactions ({txs.length})</h3>
      {txs.map(tx => <p key={tx.id}>{tx.label} - {tx.amount}</p>)}
      <button onClick={onBack}>Retour</button>
    </div>
  );
}
