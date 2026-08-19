import Link from "next/link";
import { Activity, ArrowRight, HeartPulse, Pause, Stethoscope } from "lucide-react";
import { massivePeCase } from "@/data/seed-cases/massivePe";
import { acuteRespiratoryFailureArdsCase } from "@/data/seed-cases/lectureOne";

export default function HomePage() {
  return (
    <main className="landing-shell">
      <nav className="landing-nav"><div className="brand"><span className="brand-mark"><Activity size={18} /></span><span>Critical Rounds</span></div><span className="eyebrow">Faculty simulation preview</span></nav>
      <section className="hero">
        <div>
          <p className="kicker">ICU clinical reasoning, made visible</p>
          <h1>Make the call.<br /><span>Watch physiology answer.</span></h1>
          <p className="hero-copy">A deterministic bedside simulator for high-stakes decisions, physiologic consequences, and faculty-led discussion.</p>
          <Link href={`/simulation/${acuteRespiratoryFailureArdsCase.id}`} className="primary-link">Enter active case <ArrowRight size={18} /></Link>
        </div>
        <div className="loop-card" aria-label="Educational loop">
          <div><Stethoscope /><span>Assess</span></div><i>01</i>
          <div><HeartPulse /><span>Intervene</span></div><i>02</i>
          <div><Activity /><span>Observe</span></div><i>03</i>
          <div><Pause /><span>Discuss</span></div><i>04</i>
        </div>
      </section>
      <section className="case-preview">
        <div><span className="case-number">CASE 001</span><h2>{acuteRespiratoryFailureArdsCase.title}</h2><p>{acuteRespiratoryFailureArdsCase.subtitle}</p></div>
        <div className="case-meta"><span>{acuteRespiratoryFailureArdsCase.difficulty}</span><span>~{acuteRespiratoryFailureArdsCase.estimatedMinutes} min</span><span>Acute care</span></div>
      </section>
    </main>
  );
}

