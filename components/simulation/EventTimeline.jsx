export default function EventTimeline({ events }) {
  return <section className="timeline panel"><div className="panel-heading"><span>Event timeline</span><span>{events.length} EVENTS</span></div><div className="timeline-list" aria-live="polite">{[...events].reverse().map((event, index) => <div className={`timeline-event ${event.type}`} key={`${event.timestamp}-${event.message}-${index}`}><time>T+{String(event.timestamp).padStart(2, "0")}</time><span /><p>{event.message}</p></div>)}</div></section>;
}

