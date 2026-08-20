import { describe, expect, it } from "vitest";
import { resolveTesAnalyticsEvent } from "./AnalyticsEvents";

describe("TES analytics event classification", () => {
  it("classifies only meaningful public conversion interactions", () => {
    expect(resolveTesAnalyticsEvent("/contact")).toBe("quote_cta_click");
    expect(resolveTesAnalyticsEvent("/projects/paul-mezzanine")).toBe(
      "project_explore_click"
    );
    expect(
      resolveTesAnalyticsEvent("/services/structural-steel-detailing")
    ).toBe("service_explore_click");
    expect(
      resolveTesAnalyticsEvent("mailto:topengineeringsolutions25@gamil.com")
    ).toBe("contact_email_click");
    expect(resolveTesAnalyticsEvent("tel:+923005357598")).toBe(
      "contact_phone_click"
    );
    expect(resolveTesAnalyticsEvent("/about")).toBeNull();
  });
});
