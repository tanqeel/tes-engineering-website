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
    id: "structural-design-context",
    type: "image",
    title: "Structural design context",
    detail: "Structural frame study",
    src: "/manus-storage/tes-service-structural-design_dce4ee17.jpg",
  },
  {
    id: "model-coordination-context",
    type: "image",
    title: "Model coordination context",
    detail: "Coordinated steel model study",
    src: "/manus-storage/tes-service-3d-modeling_474ac772.jpg",
  },
  {
    id: "connection-detail-context",
    type: "image",
    title: "Connection detail context",
    detail: "Member and connection study",
    src: "/manus-storage/tes-service-shop-drawings_c7ae4c1c.jpg",
  },
  {
    id: "fabrication-readiness-context",
    type: "image",
    title: "Fabrication readiness context",
    detail: "Prepared steel assembly study",
    src: "/manus-storage/tes-service-fabrication-cnc_3da0356b.jpg",
  },
] as const;

export function normalizeHeroMediaIndex(index: number) {
  return ((index % heroMedia.length) + heroMedia.length) % heroMedia.length;
}

export { videoPoster, videoSrc };
