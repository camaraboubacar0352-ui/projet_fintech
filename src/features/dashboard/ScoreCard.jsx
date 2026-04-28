// ScoreCard.jsx

export default function ScoreCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow border text-center">

      <div className="flex justify-center mb-3">
        <div className="w-24 h-24 rounded-full border-8 border-green-500 flex items-center justify-center">
          <span className="text-2xl font-bold text-green-600">
            72
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-500">
        Score de solvabilité
      </p>

      <div className="mt-3 text-green-600 text-sm font-semibold bg-green-100 py-2 px-3 rounded-full inline-block">
        ✔ Bon profil financier
      </div>
    </div>
  );
}