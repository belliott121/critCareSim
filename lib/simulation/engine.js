import { cloneState } from "./patientState.js";
import { applyEffects } from "./effects.js";
import { createEvent } from "./timeline.js";
import { evaluateRules } from "./triggers.js";

/** Applies one learner action without mutating its inputs. */
export function applyAction(patientState, action, caseDefinition, session = {}) {
  if (!action) throw new Error("A valid action is required.");
  const newState = cloneState(patientState);
  applyEffects(newState, action.effects);
  newState.elapsedMinutes += action.timeCostMinutes || 0;

  const actionEvent = createEvent({
    minute: newState.elapsedMinutes,
    type: "intervention",
    actionId: action.id,
    message: action.eventMessage || `${action.name} completed.`,
    details: action.result || {},
  });
  const ruleResult = evaluateRules(newState, caseDefinition, session.triggeredRules || []);

  return {
    newState,
    events: [actionEvent, ...ruleResult.events],
    triggeredRules: ruleResult.triggeredRules,
    scoreChanges: [...(action.scoreChanges || []), ...ruleResult.scoreChanges],
    teachingTriggers: ruleResult.teachingTriggers,
  };
}

