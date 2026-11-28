import { useState } from "react";

function Compteur() {
  const [nb, setNb] = useState(0);

  return (
    <div className="card">
      <p>
        Valeur :{" "}
        <strong style={{ color: nb === 10 ? "var(--danger)" : "inherit" }}>
          {nb}
        </strong>
      </p>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button
          className="btn"
          onClick={() => setNb((n) => n - 1)}
          disabled={nb === 0}
        >
          −
        </button>
        <button
          className="btn btn-primary"
          onClick={() => setNb((n) => n + 1)}
          disabled={nb === 10}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default Compteur;
