import { HeartPulse, Wind } from "lucide-react";

function Vital({ label, value, unit, tone, icon }) {
  return <div className={`vital ${tone}`}><div className="vital-label">{icon}{label}<span>{unit}</span></div><strong>{value}</strong><div className="trace" aria-hidden="true"><span /></div></div>;
}

export default function VitalMonitor({ state }) {
  const { hemodynamics: h, respiratory: r } = state;
  return <section className="monitor panel"><div className="panel-heading"><span>Bedside monitor</span><span className="live-dot">LIVE</span></div><Vital label="HR" value={h.hr} unit="bpm" tone="green" icon={<HeartPulse size={13} />} /><Vital label="SpO₂" value={r.spo2} unit="%" tone="cyan" icon={<Wind size={13} />} /><Vital label="NIBP" value={`${h.sbp}/${h.dbp}`} unit={`MAP ${h.map}`} tone="red" /><Vital label="RR" value={r.rr} unit="/min" tone="amber" /></section>;
}

