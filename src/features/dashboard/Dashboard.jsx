// Dashboard.jsx

import AccountCard from "./AccountCard";
import TransactionItem from "./TransactionItem";
import ScoreCard from "./ScoreCard";
import { ACCOUNTS, TRANSACTIONS } from "../../data/mockData";

export default function Dashboard() {
  const total = ACCOUNTS.reduce((s, a) => s + a.balance, 0);

  return (
    <div className="p-4 space-y-5">

      {/* Header */}
      <div>
        <h1 className="text-xl font-bold">
          Bonjour 👋
        </h1>
        <p className="text-sm text-gray-500">
          Vue globale de vos comptes
        </p>
      </div>

      {/* Score */}
      <ScoreCard />

      {/* Accounts */}
      <div className="grid grid-cols-2 gap-3">
        {ACCOUNTS.map(acc => (
          <AccountCard key={acc.id} acc={acc} />
        ))}
      </div>

      {/* Total */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 rounded-2xl shadow">
        <p className="text-xs opacity-80">
          Solde total consolidé
        </p>
        <h2 className="text-2xl font-bold">
          {total.toLocaleString()} GNF
        </h2>
      </div>

      {/* Transactions */}
      <div>
        <div className="flex justify-between mb-2">
          <h2 className="font-semibold">
            Dernières transactions
          </h2>
          <span className="text-primary text-sm cursor-pointer">
            Voir tout
          </span>
        </div>

        <div className="space-y-2">
          {TRANSACTIONS.slice(0, 4).map(tx => (
            <TransactionItem key={tx.id} tx={tx} />
          ))}
        </div>
      </div>
    </div>
  );
}