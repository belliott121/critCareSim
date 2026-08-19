import { getAtPath } from "./patientState.js";

const operators = {
  equals: (actual, expected) => actual === expected,
  not_equals: (actual, expected) => actual !== expected,
  greater_than: (actual, expected) => actual > expected,
  greater_than_or_equal: (actual, expected) => actual >= expected,
  less_than: (actual, expected) => actual < expected,
  less_than_or_equal: (actual, expected) => actual <= expected,
  contains: (actual, expected) => Array.isArray(actual) && actual.includes(expected),
  not_contains: (actual, expected) => Array.isArray(actual) && !actual.includes(expected),
};

export function evaluateCondition(state, condition) {
  const compare = operators[condition.operator];
  if (!compare) throw new Error(`Unsupported condition operator: ${condition.operator}`);
  return compare(getAtPath(state, condition.path), condition.value);
}

export function evaluateConditions(state, conditions = {}) {
  const allPass = (conditions.all || []).every((item) => evaluateCondition(state, item));
  const anyItems = conditions.any || [];
  const anyPass = anyItems.length === 0 || anyItems.some((item) => evaluateCondition(state, item));
  return allPass && anyPass;
}

