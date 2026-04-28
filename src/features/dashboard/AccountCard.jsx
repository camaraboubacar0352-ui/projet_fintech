// AccountCard.jsx

export default function AccountCard({ acc }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow border flex flex-col gap-2">

      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
          style={{ background: acc.color }}
        >
          {acc.short}
        </div>

        <span className="text-sm font-semibold">{acc.label}</span>
      </div>

      <div className="text-xl font-bold">
        {acc.balance.toLocaleString()}
      </div>

      <span className="text-xs text-gray-400">GNF</span>

      <div className="flex items-center gap-1">
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        <span className="text-xs text-green-500 font-semibold">
          Actif
        </span>
      </div>
    </div>
  );
}