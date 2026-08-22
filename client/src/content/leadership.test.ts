import { describe, expect, it } from "vitest";
import { leadershipProfiles } from "./leadership";

describe("leadershipProfiles", () => {
  it("keeps the two supplied leadership profiles factual and linkable", () => {
    expect(leadershipProfiles).toHaveLength(2);
    expect(leadershipProfiles.map(profile => profile.role)).toEqual([
      "CEO",
      "Director",
    ]);
    expect(leadershipProfiles[0].specialisms).toContain("Advance Steel");
    expect(leadershipProfiles[1].professionalLine).toContain(
      "Registered Civil Engineer"
    );
    expect(
      leadershipProfiles.every(profile =>
        profile.profileUrl.startsWith("https://www.linkedin.com/in/")
      )
    ).toBe(true);
  });
});
