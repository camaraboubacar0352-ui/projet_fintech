export const USER = {
  name: "Kadiatou Bah",
  phone: "+224 620 00 00 01",
  initials: "KB",
};

export const ACCOUNTS = [
  {
    id: "orange",
    label: "Orange Money",
    color: "#FF6B00",
    bg: "#FFF3E8",
    short: "OM",
    balance: 1250000,
    currency: "GNF",
    status: "Actif",
    number: "+224 620 00 00 01",
    updated: "15 Jan 2024 10:30",
    type: "Mobile Money",
  },
  {
    id: "mtn",
    label: "MTN MoMo",
    color: "#FFCC00",
    bg: "#FFFBE6",
    short: "MT",
    balance: 980000,
    currency: "GNF",
    status: "Actif",
    number: "+224 660 00 00 01",
    updated: "15 Jan 2024 10:30",
    type: "Mobile Money",
  },
];

export const TRANSACTIONS = [
  { id: 1, date: "15 Jan 2024", time: "09:45", label: "Achat marchandises", op: "orange", type: "debit", amount: -80000 },
  // ... (garde tous les autres)
];

export const SCORE_DETAILS = [
  { label: "Solde moyen", score: 40, max: 40, color: "#22c55e" },
  { label: "Activité des transactions", score: 20, max: 25, color: "#3b82f6" },
  { label: "Ratio dépenses / revenus", score: 7, max: 15, color: "#f59e0b" },
  { label: "Ancienneté des comptes", score: 5, max: 10, color: "#8b5cf6" },
];

export const fmt = (n) => Math.abs(n).toLocaleString("fr-FR") + " GNF";
export const fmtSigned = (n) => (n > 0 ? "+" : "") + n.toLocaleString("fr-FR") + " GNF";