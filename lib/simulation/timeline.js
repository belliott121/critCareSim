export function createEvent({ minute, type, message, actionId = null, ruleId = null, details = {} }) {
  return { timestamp: minute, type, message, actionId, ruleId, details };
}

