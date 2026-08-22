import { describe, expect, it } from "vitest";
import { leadershipProfiles } from "./leadership";

describe("leadershipProfiles", () => {
  it("keeps the two TES leadership narratives role-based and linkable", () => {
    expect(leadershipProfiles).toHaveLength(2);
    expect(leadershipProfiles.map(profile => profile.role)).toEqual([
      "CEO",
      "Director",
    ]);
    expect(leadershipProfiles[0].roleSummary).toContain("TES delivery");
    expect(leadershipProfiles[1].visionText).toContain("project team");
    expect(
      leadershipProfiles.every(profile =>
        profile.profileUrl.startsWith("https://www.linkedin.com/in/")
      )
    ).toBe(true);
  });
});
