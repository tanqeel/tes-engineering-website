import { describe, expect, it } from "vitest";
import { serviceDetails } from "./ServicePage";

describe("client-facing service guidance", () => {
  it("keeps all twelve services and gives each one practical guidance", () => {
    const details = Object.values(serviceDetails);

    expect(details).toHaveLength(12);
    expect(new Set(details.map(detail => detail.name)).size).toBe(12);
    expect(new Set(details.map(detail => detail.summary)).size).toBe(12);

    details.forEach(detail => {
      expect(detail.bestFor.length).toBeGreaterThan(45);
      expect(detail.inputs.length).toBeGreaterThan(45);
      expect(detail.scopeNote.length).toBeGreaterThan(35);
    });
  });
});
