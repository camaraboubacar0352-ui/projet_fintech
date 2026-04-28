import { SCORE_DETAILS } from "../../data/mockData";

export default function Credit() {
  const score = 72;

  return (
    <div>
      <h2>Score de solvabilité</h2>
      <p>Votre comportement financier est bon ! Continuez ainsi.</p>
      <h3>Détail du score</h3>
      {SCORE_DETAILS.map(d => (
        <p key={d.label}>{d.label}: {d.score}/{d.max}</p>
      ))}
    </div>
  );
}
