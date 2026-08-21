export type HeroMedia = {
  id: string;
  type: "image" | "video";
  title: string;
  detail: string;
  src: string;
  poster?: string;
};

const videoSrc = "/manus-storage/tes-model-to-deliverable-loop_a17a4300.mp4";
const videoPoster =
  "/manus-storage/tes-model-to-deliverable-poster_5665f15b.jpg";

export const heroMedia: readonly HeroMedia[] = [
  {
    id: "workflow-visual",
    type: "video",
    title: "From Model to Deliverable",
    detail:
      "A connected view of the TES workflow from model context to deliverable.",
    src: videoSrc,
    poster: videoPoster,
  },
  {
    id: "paul-mezzanine-overview",
    type: "image",
    title: "Paul Mezzanine Structural Model",
    detail: "3D modeling and detailing context",
    src: "/manus-storage/paul-mezzanine-model-overview_13e4d41a.webp",
  },
  {
    id: "tukwila-structural-frame",
    type: "image",
    title: "Tukwila Structural Frame",
    detail: "Structural detailing and shop-drawing context",
    src: "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp",
  },
  {
    id: "paul-mezzanine-detail",
    type: "image",
    title: "Paul Mezzanine Framing Detail",
    detail: "Model, member, and connection context",
    src: "/manus-storage/paul-mezzanine-model-detail_d25f15d4.webp",
  },
] as const;

export function normalizeHeroMediaIndex(index: number) {
  return ((index % heroMedia.length) + heroMedia.length) % heroMedia.length;
}

export { videoPoster, videoSrc };
