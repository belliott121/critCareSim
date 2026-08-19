# Architecture

Critical Rounds is a Next.js App Router application. Server-rendered pages load authored case data and pass it to focused client components. React displays state and dispatches learner actions; it does not contain physiology.

The standalone modules in `lib/simulation` form the deterministic core. `applyAction(state, action, caseDefinition)` clones state, applies declarative effects, advances virtual time, evaluates rules, and returns state plus structured events, scoring changes, fired rules, and teaching triggers. Seed cases in `data/seed-cases` contain the initial state, available actions, rules, findings, and authored teaching content.

The first milestone is local and in-memory by design. A later server-side persistence layer will load versioned case JSON from Supabase and append trusted session events. Supabase service-role and OpenAI credentials must remain server-only. Evidence retrieval is optional and must never sit on the physiology path.

Data flow: case definition → simulator client → deterministic engine → new state/events → UI. Future persistence receives validated engine events through server routes; future conference clients observe authoritative session state through Supabase Realtime.

