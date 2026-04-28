export default function BottomNav({ active, onChange }) {
  const tabs = [
    { id: "dashboard", label: "Accueil" },
    { id: "transactions", label: "Transactions" },
    { id: "transfer", label: "Transfert" },
    { id: "credit", label: "Crédit" },
    { id: "more", label: "Plus" },
  ];

  return (
    <nav>
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{ color: active === t.id ? "blue" : "gray" }}
        >
          {t.label}
        </button>
      ))}
    </nav>
  );
}
