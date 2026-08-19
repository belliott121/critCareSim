import { evaluateConditions } from "./conditions.js";
import { applyEffects } from "./effects.js";
import { createEvent } from "./timeline.js";

export function evaluateRules(state, caseDefinition, previouslyTriggered = []) {
  const events = [];
  const triggeredRules = [];
  const teachingTriggers = [];
  const scoreChanges = [];
  const rules = [...(caseDefinition.rules || []), ...(caseDefinition.timeRules || [])];

  for (const rule of rules) {
    const isTimeReady = rule.triggerAtMinute == null || state.elapsedMinutes >= rule.triggerAtMinute;
    const canRepeat = rule.repeatable === true;
    if (!isTimeReady || (!canRepeat && previouslyTriggered.includes(rule.id))) continue;
    if (!evaluateConditions(state, rule.conditions)) continue;

    applyEffects(state, rule.effects);
    triggeredRules.push(rule.id);
    if (rule.teachingTrigger) teachingTriggers.push(rule.teachingTrigger);
    if (rule.scoreChanges) scoreChanges.push(...rule.scoreChanges);
    for (const event of rule.events || []) {
      events.push(createEvent({ minute: state.elapsedMinutes, ruleId: rule.id, ...event }));
    }
  }

  return { events, triggeredRules, teachingTriggers, scoreChanges };
}

