"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Activity, ArrowLeft, Pause, RotateCcw } from "lucide-react";
import { applyAction } from "@/lib/simulation/engine";
import PatientBay from "./PatientBay";
import VitalMonitor from "./VitalMonitor";
import VentilatorPanel from "./VentilatorPanel";
import ActionDock from "./ActionDock";
import EventTimeline from "./EventTimeline";
import TeachingPanel from "./TeachingPanel";
import ClinicalFindings from "./ClinicalFindings";
import ClinicalModal from "./ClinicalModal";

export default function SimulationShell({ caseDefinition }) {
  const [state, setState] = useState(() => structuredClone(caseDefinition.initialState));
  const [events, setEvents] = useState([{ timestamp: 0, type: "assessment", message: "Initial assessment: undifferentiated shock with severe hypoxemia." }]);
  const [triggeredRules, setTriggeredRules] = useState([]);
  const [availableTopics, setAvailableTopics] = useState([]);
  const [activeTopic, setActiveTopic] = useState(null);
  const [results, setResults] = useState([]);
  const [activeResult, setActiveResult] = useState(null);
  const [showHistoryAndPhysical, setShowHistoryAndPhysical] = useState(true);
  const score = useMemo(() => events.reduce((sum, event) => sum + (event.details?.score || 0), 0), [events]);

  function handleAction(action) {
    const result = applyAction(state, action, caseDefinition, { triggeredRules });
    const scoreDelta = result.scoreChanges.reduce((sum, item) => sum + item.value, 0);
    if (scoreDelta && result.events[0]) result.events[0].details.score = scoreDelta;
    setState(result.newState);
    setEvents((current) => [...current, ...result.events]);
    setTriggeredRules((current) => [...current, ...result.triggeredRules]);
    if (action.result) {
      const resultEntry = { id: `${action.id}-${result.newState.elapsedMinutes}-${results.length}`, timestamp: result.newState.elapsedMinutes, result: action.result };
      setResults((current) => [...current, resultEntry]);
      setActiveResult(resultEntry);
    }
    if (result.teachingTriggers.length) {
      setAvailableTopics((current) => [...new Set([...current, ...result.teachingTriggers])]);
      setActiveTopic(result.teachingTriggers[0]);
    }
  }

  function reset() {
    setState(structuredClone(caseDefinition.initialState)); setEvents([{ timestamp: 0, type: "assessment", message: "Initial assessment: undifferentiated shock with severe hypoxemia." }]); setTriggeredRules([]); setAvailableTopics([]); setActiveTopic(null); setResults([]); setActiveResult(null); setShowHistoryAndPhysical(true);
  }

  const topic = caseDefinition.teachingTopics.find((item) => item.id === activeTopic);
  return <main className="sim-shell"><header className="sim-header"><Link href="/" aria-label="Return home"><ArrowLeft /></Link><div className="brand"><span className="brand-mark"><Activity size={17} /></span><span>Critical Rounds</span></div><div className="case-title"><span>CASE 001</span><strong>{caseDefinition.title}</strong></div><div className="sim-stats"><div><span>CASE TIME</span><strong>{String(state.elapsedMinutes).padStart(2, "0")}:00</strong></div><div><span>SCORE</span><strong>{score >= 0 ? "+" : ""}{score}</strong></div><button onClick={reset} aria-label="Reset case"><RotateCcw /></button></div></header>
    <div className="case-strip"><span className="acuity-dot" />HIGH ACUITY · OBSTRUCTIVE SHOCK <span>{state.demographics.name} · {state.demographics.age}F · 80 kg</span></div>
    <div className="bedside-grid"><PatientBay state={state} /><VitalMonitor state={state} /><VentilatorPanel state={state} /><ActionDock actions={caseDefinition.actions} onAction={handleAction} busy={Boolean(topic)} /><EventTimeline events={events} /><section className="result-panel panel"><div className="panel-heading"><span>Clinical findings</span><span>{results.length} REPORTS</span></div><ClinicalFindings results={results} teachingTopics={caseDefinition.teachingTopics} reachedTopicIds={availableTopics} onOpenResult={setActiveResult} onOpenHistory={() => setShowHistoryAndPhysical(true)} onOpenTopic={setActiveTopic} /><button className="stop-button" onClick={() => setActiveTopic(availableTopics.at(-1) || caseDefinition.teachingTopics[0]?.id)}><Pause size={17} fill="currentColor" /> STOP &amp; DISCUSS</button></section></div>
    <footer className="disclaimer">EDUCATIONAL SIMULATION · NOT FOR PATIENT CARE <span>Deterministic engine · Case v{caseDefinition.version}</span></footer>{showHistoryAndPhysical ? <ClinicalModal historyAndPhysical={caseDefinition.historyAndPhysical} onClose={() => setShowHistoryAndPhysical(false)} /> : null}{activeResult ? <ClinicalModal result={activeResult.result} onClose={() => setActiveResult(null)} /> : null}{topic && <TeachingPanel topic={topic} onClose={() => setActiveTopic(null)} />}</main>;
}
