export type LeadershipProfile = {
  name: string;
  role: string;
  imageUrl: string;
  imageAlt: string;
  roleSummary: string;
  visionText: string;
  profileUrl: string;
};

export const leadershipProfiles: LeadershipProfile[] = [
  {
    name: "Engr. Muhammad Imran",
    role: "CEO",
    imageUrl: "/manus-storage/muhammad-imran_3d79dd2d.webp",
    imageAlt: "Engr. Muhammad Imran, CEO of Top Engineering Solutions",
    roleSummary:
      "Leads TES delivery direction, technical standards, client relationships, and growth across structural-steel services.",
    visionText:
      "A dependable engineering partner where clear coordination turns complex steelwork into build-ready information.",
    profileUrl: "https://www.linkedin.com/in/engr-muhammad-imran-92a49921a",
  },
  {
    name: "Engr. Aqeel Arif",
    role: "Director",
    imageUrl: "/manus-storage/aqeel-arif_d3023106.webp",
    imageAlt: "Engr. Aqeel Arif, Director of Top Engineering Solutions",
    roleSummary:
      "Guides project coordination, operational follow-through, and responsive communication across the TES delivery process.",
    visionText:
      "Practical engineering support that helps every project team move from scope to clear, confident next steps.",
    profileUrl: "https://www.linkedin.com/in/aqeel-arif-07148a28a",
  },
];
