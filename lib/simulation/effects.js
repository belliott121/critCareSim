import { getAtPath, setAtPath } from "./patientState.js";

export function applyEffect(state, effect) {
  const current = getAtPath(state, effect.path);
  const operations = {
    set: () => effect.value,
    add: () => current + effect.value,
    subtract: () => current - effect.value,
    append: () => (current.includes(effect.value) ? current : [...current, effect.value]),
    remove: () => current.filter((item) => item !== effect.value),
  };
  const apply = operations[effect.operation];
  if (!apply) throw new Error(`Unsupported effect operation: ${effect.operation}`);
  setAtPath(state, effect.path, apply());
}

export function applyEffects(state, effects = []) {
  effects.forEach((effect) => applyEffect(state, effect));
  recalculateDerivedState(state);
}

export function recalculateDerivedState(state) {
  const h = state.hemodynamics;
  if (h?.sbp != null && h?.dbp != null) h.map = Math.round((h.sbp + 2 * h.dbp) / 3);
  const v = state.ventilator;
  if (v?.active) {
    v.minuteVentilation = Number(((v.tidalVolume * v.respiratoryRate) / 1000).toFixed(1));
    if (v.plateauPressure != null && v.peep != null) v.drivingPressure = v.plateauPressure - v.peep;
  }
}

