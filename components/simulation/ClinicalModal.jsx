"use client";

import { useState } from "react";
import { FileText, Stethoscope, X } from "lucide-react";

function ResultContent({ result }) {
  const [showReport, setShowReport] = useState(false);
  const hasImage = Boolean(result.src);

  return <>
    {hasImage ? <div className="clinical-modal-image">
      {/* Case authors may supply local or remote media URLs, so this cannot use a static Next Image host list. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={result.src} alt={result.imageAlt || `${result.title} study`} />
      {result.imageLabel ? <span>{result.imageLabel}</span> : null}
    </div> : null}
    {hasImage && !showReport ? <button className="modal-report-button" type="button" onClick={() => setShowReport(true)}><FileText size={16} /> Show report</button> : <section className="clinical-report"><span>Final report</span><p>{result.text}</p></section>}
  </>;
}

function HistoryAndPhysical({ historyAndPhysical }) {
  return <div className="hp-content">
    <section className="hp-lead"><span>Chief complaint</span><p>{historyAndPhysical.chiefComplaint}</p></section>
    <section><span>History of present illness</span><p>{historyAndPhysical.historyOfPresentIllness}</p></section>
    <div className="hp-grid">
      <section><span>Past medical history</span><ul>{historyAndPhysical.pastMedicalHistory.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section><span>Medications</span><ul>{historyAndPhysical.medications.map((item) => <li key={item}>{item}</li>)}</ul></section>
      <section><span>Allergies</span><p>{historyAndPhysical.allergies}</p></section>
      <section><span>Social history</span><p>{historyAndPhysical.socialHistory}</p></section>
    </div>
    <section><span>Physical examination</span><dl>{historyAndPhysical.physicalExamination.map((item) => <div key={item.system}><dt>{item.system}</dt><dd>{item.findings}</dd></div>)}</dl></section>
  </div>;
}

export default function ClinicalModal({ result, historyAndPhysical, onClose }) {
  const isHistory = Boolean(historyAndPhysical);
  const title = isHistory ? "History & physical" : result.title;

  return <div className="clinical-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="clinical-modal" role="dialog" aria-modal="true" aria-labelledby="clinical-modal-title">
      <header><div className="clinical-modal-icon">{isHistory ? <Stethoscope /> : <FileText />}</div><div><span>{isHistory ? "Initial patient assessment" : "New clinical finding"}</span><h2 id="clinical-modal-title">{title}</h2></div><button type="button" onClick={onClose} aria-label={`Close ${title}`}><X /></button></header>
      <div className="clinical-modal-body">{isHistory ? <HistoryAndPhysical historyAndPhysical={historyAndPhysical} /> : <ResultContent key={`${result.title}-${result.src || "report"}`} result={result} />}</div>
      <footer><button type="button" onClick={onClose}>Return to bedside</button></footer>
    </section>
  </div>;
}
