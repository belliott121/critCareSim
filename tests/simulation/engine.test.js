import { describe, expect, it } from "vitest";
import { massivePeCase } from "@/data/seed-cases/massivePe";
import { applyAction } from "@/lib/simulation/engine";
import { getAction } from "@/lib/simulation/actions";

const initialState = () => structuredClone(massivePeCase.initialState);

describe("Massive PE deterministic pathways", () => {
  it("causes collapse when severe RV failure is intubated without pressor support", () => {
    const result = applyAction(initialState(), getAction(massivePeCase, "intubation"), massivePeCase);
    expect(result.newState.hemodynamics.sbp).toBe(51);
    expect(result.newState.status).toBe("peri_arrest");
    expect(result.triggeredRules).toContain("rv_failure_intubation_collapse");
    expect(result.teachingTriggers).toContain("rv_failure_positive_pressure");
  });

  it("makes the post-intubation pressure drop less severe after norepinephrine", () => {
    const pressor = applyAction(initialState(), getAction(massivePeCase, "norepinephrine"), massivePeCase);
    const intubated = applyAction(pressor.newState, getAction(massivePeCase, "intubation"), massivePeCase, { triggeredRules: pressor.triggeredRules });
    expect(intubated.newState.hemodynamics.sbp).toBe(92);
    expect(intubated.newState.hemodynamics.sbp).toBeGreaterThan(51);
    expect(intubated.triggeredRules).toContain("optimized_intubation");
    expect(intubated.triggeredRules).not.toContain("rv_failure_intubation_collapse");
  });

  it("worsens RV dilation and blood pressure after excessive fluid", () => {
    const result = applyAction(initialState(), getAction(massivePeCase, "fluid_1000"), massivePeCase);
    expect(result.newState.clinical.rvDilation).toBe("very_severe");
    expect(result.newState.hemodynamics.sbp).toBe(74);
    expect(result.triggeredRules).toContain("rv_failure_excessive_fluid");
    expect(result.teachingTriggers).toContain("rv_failure_excessive_fluid");
  });

  it("never mutates the input patient state", () => {
    const state = initialState();
    const snapshot = structuredClone(state);
    applyAction(state, getAction(massivePeCase, "norepinephrine"), massivePeCase);
    expect(state).toEqual(snapshot);
  });
});

