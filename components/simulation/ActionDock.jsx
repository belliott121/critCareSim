const categories = ["pocus", "tests", "hemodynamics", "respiratory", "treatment"];
const labels = { pocus: "POCUS", tests: "Diagnostics", hemodynamics: "Circulation", respiratory: "Airway & O₂", treatment: "Definitive care" };

export default function ActionDock({ actions, onAction, busy }) {
  return <section className="action-dock panel"><div className="panel-heading"><span>Clinical actions</span><span>SELECT INTERVENTION</span></div><div className="action-groups">{categories.map((category) => <div className="action-group" key={category}><p>{labels[category]}</p><div>{actions.filter((action) => action.category === category).map((action) => <button key={action.id} disabled={busy} onClick={() => onAction(action)}>{action.shortName || action.name}<small>{action.timeCostMinutes}m</small></button>)}</div></div>)}</div></section>;
}

