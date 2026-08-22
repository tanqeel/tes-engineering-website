import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { approvedReviews } from "@/content/reviews";
import EngineeringPointerField from "./EngineeringPointerField";
import LeadershipCard from "./LeadershipCard";
import ProjectCard from "./ProjectCard";
import ProjectOutputGallery from "./ProjectOutputGallery";
import ProjectStoryBlocks from "./ProjectStoryBlocks";
import ReviewQuote from "./ReviewQuote";
import SectionIntro from "./SectionIntro";
import WorkflowRail from "./WorkflowRail";

describe("TES experience primitives", () => {
  it("renders approved review, leadership, section, workflow, and project-output primitives", () => {
    const reviewMarkup = renderToStaticMarkup(
      <ReviewQuote review={approvedReviews[0]} includeServices />
    );
    const leadershipMarkup = renderToStaticMarkup(
      <LeadershipCard
        name="Engr. Muhammad Imran"
        role="CEO"
        imageUrl="/manus-storage/muhammad-imran_3d79dd2d.webp"
        imageAlt="Engr. Muhammad Imran, TES CEO"
        roleSummary="Leads TES delivery direction and technical standards."
        visionText="Clear coordination turns complex steelwork into build-ready information."
        profileUrl="https://www.linkedin.com/in/engr-muhammad-imran-92a49921a"
      />
    );
    const sectionMarkup = renderToStaticMarkup(
      <SectionIntro
        eyebrow="Project field"
        title="Selected project outputs"
        description="Only controlled public derivatives are presented."
        action={<a href="/projects">View projects</a>}
      />
    );
    const workflowMarkup = renderToStaticMarkup(<WorkflowRail />);
    const projectMarkup = renderToStaticMarkup(
      <ProjectCard
        priority
        project={{
          slug: "test-frame",
          title: "Test Frame",
          tier: "flagship",
          market: "Australia",
          projectType: "Structural steel project",
          services: ["Steel detailing"],
          serviceSlugs: ["structural-steel-detailing"],
          publicationState: "published",
          featuredRank: 1,
          imageUrl: "/manus-storage/test-frame.webp",
          modelUrl: "/manus-storage/test-frame.glb",
          outputs: [
            {
              id: "test-output",
              type: "project-result-preview",
              title: "Selected output",
              caption: "Controlled derivative",
              altText: "Test frame output",
              serviceTags: ["Steel detailing"],
              displayMode: "image",
              position: 1,
              imageUrl: "/manus-storage/test-frame.webp",
              modelUrl: null,
            },
          ],
          comparisonPairs: [],
        }}
      />
    );
    const galleryMarkup = renderToStaticMarkup(
      <ProjectOutputGallery
        projectTitle="Test Frame"
        outputs={[
          {
            id: "test-output",
            type: "project-result-preview",
            title: "Selected output",
            caption: "Controlled derivative",
            altText: "Test frame output",
            serviceTags: ["Steel detailing"],
            displayMode: "image",
            position: 1,
            imageUrl: "/manus-storage/test-frame.webp",
            modelUrl: null,
          },
        ]}
      />
    );
    const emptyGalleryMarkup = renderToStaticMarkup(
      <ProjectOutputGallery projectTitle="Test Frame" outputs={[]} />
    );
    const pointerMarkup = renderToStaticMarkup(<EngineeringPointerField />);
    const storyMarkup = renderToStaticMarkup(
      <ProjectStoryBlocks
        evidence={{
          challenge: "Approved scope constraint.",
          solution: "Approved technical response.",
          process: "Approved views are sequenced without a schedule claim.",
          deliverables: "Redacted plan · Structural model overview",
          result: "Approved output context.",
        }}
      />
    );

    expect(reviewMarkup).toContain(approvedReviews[0].quote);
    expect(reviewMarkup).toContain(approvedReviews[0].services[0]);
    expect(leadershipMarkup).toContain("Engr. Muhammad Imran");
    expect(leadershipMarkup).toContain("TES leadership vision");
    expect(leadershipMarkup).toContain("Clear coordination");
    expect(leadershipMarkup).toContain("TES CEO");
    expect(leadershipMarkup).toContain("Professional profile");
    expect(leadershipMarkup).toContain("View LinkedIn profile");
    expect(leadershipMarkup).toContain(
      'href="https://www.linkedin.com/in/engr-muhammad-imran-92a49921a"'
    );
    expect(leadershipMarkup).toContain('target="_blank"');
    expect(leadershipMarkup).toContain('rel="noreferrer"');
    expect(sectionMarkup).toContain("Selected project outputs");
    expect(sectionMarkup).toContain('href="/projects"');
    expect(workflowMarkup).toContain("ACTIVE STAGE / 01");
    expect(workflowMarkup).toContain('aria-pressed="true"');
    expect(workflowMarkup).toContain(
      "/manus-storage/tes-service-structural-design_dce4ee17.jpg"
    );
    expect(projectMarkup).toContain('href="/projects/test-frame"');
    expect(projectMarkup).toContain("/manus-storage/test-frame.webp");
    expect(projectMarkup).toContain("Featured project");
    expect(projectMarkup).toContain("Interactive model available");
    expect(galleryMarkup).toContain("Selected output");
    expect(galleryMarkup).toContain('aria-pressed="true"');
    expect(emptyGalleryMarkup).toContain(
      "Public project output is being prepared."
    );
    expect(emptyGalleryMarkup).toContain("Source files are not exposed");
    expect(pointerMarkup).toContain("tes-pointer-field");
    expect(pointerMarkup).toContain('aria-hidden="true"');
    expect(storyMarkup).toContain("CHALLENGE");
    expect(storyMarkup).toContain("SOLUTION");
    expect(storyMarkup).toContain("PROCESS");
    expect(storyMarkup).toContain("DELIVERABLES");
    expect(storyMarkup).toContain("RESULT");
    expect(renderToStaticMarkup(<ProjectStoryBlocks evidence={{}} />)).toBe("");
  });
});
