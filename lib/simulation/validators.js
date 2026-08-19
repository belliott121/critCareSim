import { getAtPath } from "./patientState.js";

export function validateCase(caseDefinition) {
  const errors = [];
  if (!caseDefinition.id) errors.push("Case ID is required.");
  if (!caseDefinition.title) errors.push("Case title is required.");
  if (!caseDefinition.initialState) errors.push("Initial patient state is required.");
  if (!caseDefinition.historyAndPhysical?.chiefComplaint) errors.push("History and physical chief complaint is required.");
  if (!caseDefinition.historyAndPhysical?.historyOfPresentIllness) errors.push("History of present illness is required.");
  if (!caseDefinition.historyAndPhysical?.physicalExamination?.length) errors.push("Physical examination is required.");

  for (const [label, items] of [["action", caseDefinition.actions], ["rule", caseDefinition.rules], ["teaching topic", caseDefinition.teachingTopics]]) {
    const ids = (items || []).map((item) => item.id);
    if (new Set(ids).size !== ids.length) errors.push(`Duplicate ${label} IDs found.`);
  }
  const topics = new Set((caseDefinition.teachingTopics || []).map((topic) => topic.id));
  for (const action of caseDefinition.actions || []) {
    if (action.result && (!action.result.title || !action.result.text)) errors.push(`Action result requires title and text: ${action.id}`);
    if (action.result?.src && !action.result.imageAlt) errors.push(`Action result with media requires imageAlt: ${action.id}`);
  }
  for (const rule of caseDefinition.rules || []) {
    if (rule.teachingTrigger && !topics.has(rule.teachingTrigger)) errors.push(`Unknown teaching topic: ${rule.teachingTrigger}`);
    for (const condition of [...(rule.conditions?.all || []), ...(rule.conditions?.any || [])]) {
      if (getAtPath(caseDefinition.initialState, condition.path) === undefined) errors.push(`Unknown state path: ${condition.path}`);
    }
  }
  return { valid: errors.length === 0, errors };
}
