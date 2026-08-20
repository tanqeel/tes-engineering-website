export type PublicProjectEvidence = {
  id: number;
  role: "hero" | "gallery" | "comparison" | "process" | "supporting" | null;
  position: number | null;
  storageUrl: string;
  altText: string;
  caption: string;
  width: number | null;
  height: number | null;
  intendedPageUse: string;
};

/** Select a truthful public comparison pair: structural context plus fabrication detail. */
export function selectDrawingFabricationPair(
  evidence: PublicProjectEvidence[]
) {
  const structural =
    evidence.find(asset => asset.role === "hero") ||
    evidence.find(asset => asset.role === "gallery");
  const fabrication = evidence.find(asset => asset.role === "process");
  return [structural, fabrication].filter(
    (asset): asset is PublicProjectEvidence => Boolean(asset)
  );
}
