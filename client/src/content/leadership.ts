export type LeadershipProfile = {
  name: string;
  role: string;
  imageUrl: string;
  imageAlt: string;
  professionalLine: string;
  focusText: string;
  specialisms: string[];
  profileUrl: string;
};

export const leadershipProfiles: LeadershipProfile[] = [
  {
    name: "Engr. Muhammad Imran",
    role: "CEO",
    imageUrl: "/manus-storage/muhammad-imran_3d79dd2d.webp",
    imageAlt: "Engr. Muhammad Imran, CEO of Top Engineering Solutions",
    professionalLine: "Civil Engineer · Structural Steel Detailer",
    focusText:
      "Focused on fabrication-ready 3D models, shop and erection drawings, BOMs, and NC/DXF outputs for steelwork delivery.",
    specialisms: [
      "Advance Steel",
      "Tekla Structures",
      "Steel estimation & takeoffs",
    ],
    profileUrl: "https://www.linkedin.com/in/engr-muhammad-imran-92a49921a",
  },
  {
    name: "Engr. Aqeel Arif",
    role: "Director",
    imageUrl: "/manus-storage/aqeel-arif_d3023106.webp",
    imageAlt: "Engr. Aqeel Arif, Director of Top Engineering Solutions",
    professionalLine: "Registered Civil Engineer · Site Engineering",
    focusText:
      "Brings a site-engineering and construction-delivery perspective to clear, practical project coordination.",
    specialisms: [
      "Site engineering",
      "Construction delivery",
      "Civil engineering",
    ],
    profileUrl: "https://www.linkedin.com/in/aqeel-arif-07148a28a",
  },
];
