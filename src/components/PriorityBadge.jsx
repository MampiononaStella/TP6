const LABELS = { basse: "Basse", normale: "Normale", haute: "Haute"};

function PriorityBadge({ level = "normale"}){
    return <span className={`badge badge-${level}`}>{LABELS[level]}</span>;
}
export default PriorityBadge;