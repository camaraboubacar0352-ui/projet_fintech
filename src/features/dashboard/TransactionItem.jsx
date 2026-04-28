// TransactionItem.jsx

export default function TransactionItem({ tx }) {
  const isCredit = tx.type === "credit";

  return (
    <div className="flex justify-between items-center bg-white p-3 rounded-xl shadow border">

      <div>
        <p className="text-sm font-semibold">{tx.label}</p>
        <p className="text-xs text-gray-400">
          {tx.date} · {tx.time}
        </p>
      </div>

      <span
        className={`text-sm font-bold ${
          isCredit ? "text-green-500" : "text-red-500"
        }`}
      >
        {tx.amount > 0 ? "+" : ""}
        {tx.amount.toLocaleString()}
      </span>
    </div>
  );
}