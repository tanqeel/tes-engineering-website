import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import OutputComparator from "./OutputComparator";
import ProjectSequence from "./ProjectSequence";
import VideoModule from "./VideoModule";

describe("engineering interaction primitives", () => {
  it("renders a labelled, keyboard-operable approved output comparator", () => {
    const markup = renderToStaticMarkup(
      <OutputComparator
        left={{
          title: "Redacted plan",
          imageUrl: "/safe-plan.webp",
          altText: "Redacted plan",
        }}
        right={{
          title: "Structural model",
          imageUrl: "/safe-model.webp",
          altText: "Structural model",
        }}
      />
    );
    expect(markup).toContain('type="range"');
    expect(markup).toContain("Compare Redacted plan with Structural model");
    expect(markup).toContain("/safe-plan.webp");
    expect(markup).toContain("/safe-model.webp");
  });

  it("renders a static-step fallback sequence without claiming a construction schedule", () => {
    const sequenceMarkup = renderToStaticMarkup(
      <ProjectSequence
        projectTitle="Paul Mezzanine"
        steps={[
          {
            id: "one",
            title: "Plan",
            description: "Approved plan",
            imageUrl: "/plan.webp",
            altText: "Plan",
          },
          {
            id: "two",
            title: "Model",
            description: "Approved model",
            imageUrl: "/model.webp",
            altText: "Model",
          },
          {
            id: "three",
            title: "Detail",
            description: "Approved detail",
            imageUrl: "/detail.webp",
            altText: "Detail",
          },
        ]}
      />
    );
    const stagedMarkup = renderToStaticMarkup(
      <ProjectSequence
        projectTitle="Paul Mezzanine"
        sequenceMode="verified-staged-4d"
        steps={[
          {
            id: "one",
            title: "Approved stage",
            description: "Approved staged model context",
            imageUrl: "/stage.webp",
            altText: "Approved stage",
          },
        ]}
      />
    );
    expect(sequenceMarkup).toContain("Static project sequence");
    expect(sequenceMarkup).toContain("does not claim a construction schedule");
    expect(sequenceMarkup).toContain("STEP 01 / 03");
    expect(sequenceMarkup).toContain("Previous sequence step");
    expect(sequenceMarkup).toContain("Next sequence step");
    expect(stagedMarkup).toContain("Verified staged project sequence");
    expect(stagedMarkup).toContain("approved staged sequence");
  });

  it("explains that the representative workflow visual is muted and does not require audio", () => {
    const markup = renderToStaticMarkup(
      <VideoModule
        title="From Model to Deliverable"
        caption="A representative TES workflow visual."
        videoSrc="/representative-workflow.mp4"
        posterSrc="/representative-workflow.jpg"
        mediaDisclosure="ai-assisted-representative"
      />
    );
    expect(markup).toContain("Muted representative TES workflow visual");
    expect(markup).toContain("No audio is played or required");
    expect(markup).toContain(
      "AI-ASSISTED REPRESENTATIVE VISUAL · NOT PROJECT-SPECIFIC EVIDENCE"
    );
    expect(markup).toContain('muted=""');
  });
});
