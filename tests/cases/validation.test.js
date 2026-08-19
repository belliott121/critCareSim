import { describe, expect, it } from "vitest";
import { massivePeCase } from "@/data/seed-cases/massivePe";
import { validateCase } from "@/lib/simulation/validators";

describe("case validation", () => {
  it("accepts the Massive PE seed case", () => {
    expect(validateCase(massivePeCase)).toEqual({ valid: true, errors: [] });
  });

  it("rejects duplicate action IDs", () => {
    const invalid = structuredClone(massivePeCase);
    invalid.actions.push(structuredClone(invalid.actions[0]));
    expect(validateCase(invalid).errors).toContain("Duplicate action IDs found.");
  });

  it("requires authored history and physical examination data", () => {
    const invalid = structuredClone(massivePeCase);
    delete invalid.historyAndPhysical.physicalExamination;
    expect(validateCase(invalid).errors).toContain("Physical examination is required.");
  });

  it("requires accessible alternative text for result media", () => {
    const invalid = structuredClone(massivePeCase);
    delete invalid.actions.find((action) => action.id === "pocus").result.imageAlt;
    expect(validateCase(invalid).errors).toContain("Action result with media requires imageAlt: pocus");
  });
});
