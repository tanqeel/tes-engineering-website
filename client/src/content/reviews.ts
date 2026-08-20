export type ApprovedReview = {
  id: string;
  quote: string;
  name: string;
  location: string;
  descriptor?: string;
  services: string[];
};

export const approvedReviews: ApprovedReview[] = [
  {
    id: "review-01",
    name: "Justin Robertson",
    location: "USA",
    descriptor: "Oklahoma",
    quote:
      "We’ve used TES for structural steel shop drawings on several jobs, and the quality has been consistently good. The drawings are detailed, clear for the shop, and we don’t have to keep going back and forth over small issues. That has made the fabrication side much easier for us.",
    services: ["Shop Drawings", "Steel Detailing", "Fabrication Support"],
  },
  {
    id: "review-02",
    name: "Tom Denis",
    location: "USA",
    descriptor: "California",
    quote:
      "This was my first time outsourcing steel detailing, so I wasn’t sure what to expect. The drawings came back clean and accurate, and the revisions we requested were handled without any problem. For the cost, I was very happy with the work and would use them again.",
    services: ["Shop Drawings", "Steel Detailing", "Revision Support"],
  },
  {
    id: "review-03",
    name: "Cole Armuth",
    location: "USA",
    descriptor: "Cives Fabricator",
    quote:
      "TES supported us on a 4,500-ton steel detailing and connection-design project where schedule and drawing quality were both critical. Their shop drawings were well detailed and production-focused, and the team was able to keep up with the project requirements. The quality of the detailing made a real difference during fabrication.",
    services: ["Steel Detailing", "Connection Detailing", "Shop Drawings"],
  },
  {
    id: "review-04",
    name: "Michael Shawn",
    location: "Australia",
    descriptor: "NSW",
    quote:
      "We’ve had TES handle steel detailing for our projects and the coordination has been very smooth. Their team understands what the fabricator needs and pays close attention to connections, dimensions and the details that can cause problems later. It has taken a lot of pressure off our side.",
    services: [
      "Connection Detailing",
      "Steel Detailing",
      "Fabrication Support",
    ],
  },
  {
    id: "review-05",
    name: "Mike Fisher",
    location: "Australia",
    descriptor: "VIC",
    quote:
      "The drawings we received were better than I expected. There was a lot of detail in the project and the information was presented clearly enough for our team to work from without constantly asking for clarification. The revisions were also turned around quickly when we needed them.",
    services: ["Shop Drawings", "Steel Detailing", "Revision Support"],
  },
  {
    id: "review-06",
    name: "Matt Chapman",
    location: "Australia",
    descriptor: "Mattbuild",
    quote:
      "We’ve had TES work on a number of projects for us, including some builds where the detailing was not straightforward. Their knowledge of steel detailing and engineering helped us work through some of the difficult areas before they became problems on site. The extra detail in the drawings made the builds much easier to manage.",
    services: ["Steel Detailing", "Connection Detailing", "Erection Support"],
  },
  {
    id: "review-07",
    name: "Russell Lewis",
    location: "Australia",
    descriptor: "Shire Steel & Fabrication",
    quote:
      "We deal with different types of steel projects, and having a detailing team that can adapt to the job is important for us. TES has handled a good variety of work and their team has been easy to deal with when changes come up. Their advice on the detailing has also helped us avoid unnecessary issues during fabrication.",
    services: ["Steel Detailing", "Connection Detailing", "Revision Support"],
  },
  {
    id: "review-08",
    name: "Matt Moore",
    location: "New Zealand",
    descriptor: "Christchurch",
    quote:
      "We needed good quality detailing but also had to keep the project within budget. TES gave us exactly that. The shop drawings were accurate, the work was delivered when we needed it and there was no compromise on the quality. Very happy with what we received.",
    services: ["Shop Drawings", "Steel Detailing", "Cost-Aware Delivery"],
  },
  {
    id: "review-09",
    name: "Tony Brook",
    location: "New Zealand",
    descriptor: "Auckland",
    quote:
      "Our experience with TES has been very good. They’ve supported us on steel detailing work where accuracy and turnaround time were important, and we’ve found them reliable throughout the projects. They don’t just produce drawings; they actually understand how the drawings are going to be used.",
    services: ["Steel Detailing", "Shop Drawings", "Project Coordination"],
  },
  {
    id: "review-10",
    name: "Shyam Juthani",
    location: "New Zealand",
    quote:
      "We have used TES on several structural steel detailing projects and have found them reliable and conscientious. The drawings are detailed and practical for fabrication, and whenever we have had changes or questions, the team has been responsive. They have become a dependable part of our detailing workflow.",
    services: ["Steel Detailing", "Shop Drawings", "Fabrication Support"],
  },
  {
    id: "review-11",
    name: "Elyse Casey",
    location: "UK",
    quote:
      "The main thing we needed was accurate shop drawings delivered on time because our own customer schedules were tight. TES consistently met the drawing deadlines and the quality was where we needed it to be. Having the drawings ready when promised helped us keep our fabrication schedule on track.",
    services: ["Shop Drawings", "Steel Detailing", "Schedule Support"],
  },
];
