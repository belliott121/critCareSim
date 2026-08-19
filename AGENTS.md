# Critical Care Simulator Development Rules

- This application uses regular JavaScript (`.js` and `.jsx`), never TypeScript.
- The simulation engine must be deterministic. LLMs may never modify patient state, determine outcomes, scoring, or success/failure.
- Every clinical state change must originate from authored actions, effects, or declarative simulation rules.
- Keep simulation logic independent from React components and unit-test it directly.
- Clinical cases are data-driven. Do not hard-code case physiology into UI components.
- Add automated unit tests for every major simulation rule.
- Never expose Supabase service-role credentials or OpenAI API keys in client-side code. Sensitive integrations belong in server routes.
- Clearly distinguish authored teaching content, AI synthesis, and external evidence. Cite AI-assisted evidence whenever implemented.
- Prefer readable modules and simple architecture over premature abstractions.
- Before calling a feature complete, run lint, unit tests, appropriate browser tests, and a production build.


<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
