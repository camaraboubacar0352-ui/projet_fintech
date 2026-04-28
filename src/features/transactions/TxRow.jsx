import { fmtSigned } from "../../data/mockData";

export default function TxRow({ tx }) {
  const isCredit = tx.type === "credit";
  return (
    <div style={{ color: isCredit ? "green" : "red" }}>
      <p>{tx.label}</p>
      <small>{tx.date} · {tx.time}</small>
      <strong>{fmtSigned(tx.amount)}</strong>
    </div>
  );
}
