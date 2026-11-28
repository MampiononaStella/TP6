function Footer({ remaining, doneCount, onClearDone }) {
  let texte;
  if (remaining === 0) {
    texte = "Aucune tâche restante";
  } else if (remaining === 1) {
    texte = "1 tâche restante";
  } else {
    texte = `${remaining} tâches restantes`;
  }

  return (
    <footer className="header">
      <p className="subtitle">{texte}</p>
      {doneCount > 0 && (
        <button className="btn btn-danger" onClick={onClearDone}>
          Supprimer les terminées
        </button>
      )}
    </footer>
  );
}

export default Footer;
