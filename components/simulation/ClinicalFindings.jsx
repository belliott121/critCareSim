import { ClipboardList, FileText, Pause } from "lucide-react";

export default function ClinicalFindings({ results, teachingTopics, reachedTopicIds, onOpenResult, onOpenHistory, onOpenTopic }) {
  return <div className="findings-history">
    <button className="history-summary-button" type="button" onClick={onOpenHistory}>
      <ClipboardList size={15} />
      <span><strong>History &amp; physical</strong><small>Review initial presentation</small></span>
    </button>
    <div className="learning-stop-strip" aria-label="Learning stop points">
      {teachingTopics.map((topic, index) => <button className={reachedTopicIds.includes(topic.id) ? "reached" : ""} key={topic.id} type="button" onClick={() => onOpenTopic(topic.id)} title={topic.title}>
        <Pause size={10} fill="currentColor" />
        <span>Stop {String(index + 1).padStart(2, "0")}</span>
        <strong>{topic.title}</strong>
      </button>)}
    </div>
    {results.length ? <div className="findings-list" aria-label="Previous clinical findings">
      {[...results].reverse().map((entry) => <button key={entry.id} type="button" onClick={() => onOpenResult(entry)}>
        <FileText size={14} />
        <span><strong>{entry.result.title}</strong><small>T+{String(entry.timestamp).padStart(2, "0")} · Open report</small></span>
      </button>)}
    </div> : <p className="empty-result">Completed diagnostic reports will remain available here.</p>}
  </div>;
}
