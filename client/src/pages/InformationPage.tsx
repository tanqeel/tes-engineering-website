import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { useRoute } from "wouter";

const content = {
  privacy: {
    eyebrow: "Privacy and enquiry handling",
    title: "Project details stay on the project side of the boundary.",
    intro:
      "TES uses information supplied through the project-enquiry path to understand and respond to the stated engineering scope.",
    sections: [
      [
        "What the form collects",
        "The enquiry form asks for contact details, project context, requested service, timing, and optional notes. It records consent at submission.",
      ],
      [
        "Free email delivery",
        "After TES saves a valid enquiry, it requests an inbox notification through FormSubmit, a third-party form-to-email service. The first request sends the TES recipient a one-time activation email; delivery cannot begin until the recipient confirms it. Visitors can also choose a pre-filled WhatsApp or email handoff from their own device.",
      ],
      [
        "Message-only public form",
        "The public enquiry form does not accept document uploads or attachments. TES uses the submitted project message only to understand and respond to the stated enquiry, and it is not added to the public project library.",
      ],
      [
        "Public evidence boundary",
        "Project visuals shown elsewhere on this website are reviewed derivatives. Raw PDF, DWG, DXF, IFC, ZIP, source archive, and submitted enquiry files are not served publicly.",
      ],
      [
        "Analytics",
        "No optional visitor analytics script is enabled in this implementation. Any future measurement layer should be documented and kept separate from project-enquiry content.",
      ],
    ],
  },
  accessibility: {
    eyebrow: "Accessibility statement",
    title:
      "Technical information should remain usable across input methods and capabilities.",
    intro:
      "TES aims to keep the public site understandable and operable with keyboard, pointer, touch, and assistive technologies.",
    sections: [
      [
        "Structure and controls",
        "Public pages use semantic headers, navigation, headings, labels, descriptions, buttons, links, and visible focus states. Quote fields preserve explicit labels and validation feedback.",
      ],
      [
        "Visual evidence",
        "Reviewed drawings use alternative text and captions. Interactive project evidence retains static image context so a visual effect is not the only way to understand a project record.",
      ],
      [
        "Motion and 3D",
        "The website avoids essential auto-play sequences. The Tukwila 3D module is click-to-load and retains a static drawing fallback when WebGL is unavailable.",
      ],
      [
        "Need a different format",
        "If a public technical page is difficult to use, provide the project and page context in a secure enquiry so TES can discuss an appropriate next step.",
      ],
    ],
  },
} as const;

export default function InformationPage() {
  const [, params] = useRoute("/:page");
  const page =
    params?.page === "accessibility" ? content.accessibility : content.privacy;
  return (
    <div className="tes-site">
      <SiteHeader />
      <main>
        <section className="border-b border-[var(--tes-line)]">
          <div className="container py-14 lg:py-20">
            <p className="tes-eyebrow">{page.eyebrow}</p>
            <h1 className="tes-display mt-5 max-w-5xl text-5xl font-semibold leading-[0.88] text-[var(--tes-paper)] sm:text-7xl">
              {page.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--tes-ice)]">
              {page.intro}
            </p>
          </div>
        </section>
        <section className="container py-14 lg:py-20">
          <div className="grid gap-px bg-[var(--tes-line)] md:grid-cols-2">
            {page.sections.map(([heading, body], index) => (
              <article className="bg-[var(--tes-ink)] p-7 sm:p-9" key={heading}>
                <span className="text-[0.63rem] font-bold tracking-[0.13em] text-[var(--tes-orange)]">
                  0{index + 1}
                </span>
                <h2 className="mt-8 font-['Space_Grotesk'] text-3xl font-semibold tracking-[-0.05em] text-[var(--tes-paper)]">
                  {heading}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--tes-ice)]">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
