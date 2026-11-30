import type { Media, Resource } from "./content";

export type Activity = {
  slug: string;
  title: string;
  category: "Challenge" | "Hackathon" | "Summer school";
  location: string;
  year?: number;
  /** Chronological position within a year: larger values are more recent, without implying exact dates. */
  orderInYear?: number;
  role: string;
  summary: string;
  story: string[];
  outcome?: string;
  tags: string[];
  resources: Resource[];
  media: Media[];
  projectSlug?: string;
};

// Dates, rankings, and project names are intentionally omitted when unconfirmed.
// Healthcare Bayern participation and FOMO equal contribution: supplied by Eric.
export const activities: Activity[] = [
  {
    slug: "fomo26",
    title: "MICCAI FOMO26 · Team BrainAI",
    category: "Challenge",
    location: "MICCAI · Strasbourg, France",
    year: 2026,
    role: "Equal contributor with Mohammad Rezapourian",
    summary: "Second place in the Methods Track of the Foundation Model Challenge for Brain MRI.",
    story: [
      "Mohammad Rezapourian and I developed our BrainAI submission together, sharing the work equally. Our entry placed second overall in the FOMO26 Methods Track.",
      "The challenge evaluated brain MRI foundation models across seven downstream tasks, including classification, segmentation, brain age estimation, and representation quality. The Methods Track used the challenge's FOMO300K pretraining dataset.",
      "Working within limited compute resources made efficient experimentation an important part of the project. We presented our challenge results at MICCAI in Strasbourg, where Mohammad and I received our certificate for second place in the Methods Track.",
    ],
    outcome: "2nd place · Methods Track",
    tags: ["Foundation models", "Brain MRI", "Clinical AI"],
    resources: [
      { label: "Official results", url: "https://fomo26.github.io/results/" },
      { label: "STIMULATE report", url: "https://www.stimulate.ovgu.de/News_Presse/2026/KW37_FOMO.html" },
      { label: "Challenge", url: "https://fomo26.github.io/" },
    ],
    media: [{
      kind: "image",
      src: "/activities/fomo26/second-place-certificate.webp",
      alt: "Eric Einspänner and Mohammad Rezapourian receiving Team BrainAI's second-place certificate on stage at MICCAI FOMO26.",
      width: 480,
      height: 640,
      caption: "Mohammad Rezapourian and I receiving our certificate for second place in the FOMO26 Methods Track at MICCAI 2026.",
    }, {
      kind: "image",
      src: "/activities/fomo26/miccai-2026.webp",
      alt: "Two attendees beside the MICCAI 26 sign outside the conference venue in Strasbourg.",
      width: 2400,
      height: 1800,
      caption: "At MICCAI 2026 in Strasbourg, where we presented our FOMO26 results.",
    }],
  },
  {
    slug: "healthcare-hackathon-wuerzburg",
    title: "Healthcare Hackathon Bayern · Würzburg",
    category: "Hackathon",
    location: "Würzburg, Germany",
    year: 2026,
    orderInYear: 1,
    role: "Participant · CUPID team",
    summary: "Building CUPID: exploring how local image analysis can support clinical AI without sending medical images to a cloud model.",
    story: [
      "I took part in the Healthcare Hackathon in Würzburg in late March / early April 2026. Our team worked on CUPID: Clinical Utility through Privacy-preserving Image Descriptions.",
      "The prototype explored a semantic firewall: a locally hosted vision-language model analyses medical images and turns findings into text for a downstream language model. Our demonstration used this approach for a clinical training scenario.",
      "The project brought together clinical questions, medical imaging, and software development in an intensive team setting.",
    ],
    tags: ["MedGemma", "Medical imaging", "Prototyping"],
    resources: [
      { label: "Healthcare Hackathon Bayern", url: "https://www.bayern-innovativ.de/emagazin/detail/healthcare-hackathon-bayern/" },
      { label: "Team report", url: "https://de.linkedin.com/posts/dominik-benchert-654a52243_llms-im-klinikalltag-aber-dsgvo-konform-activity-7448359530075205632-hxzw" },
    ],
    projectSlug: "cupid",
    media: [{
      kind: "image",
      src: "/activities/healthcare-hackathon-wuerzburg/team-workshop.webp",
      alt: "Eric Einspänner working with his team around laptops at Healthcare Hackathon Bayern in Würzburg.",
      width: 2048,
      height: 1365,
      caption: "Working with the team at Healthcare Hackathon Bayern in Würzburg, late March / early April 2026.",
    }],
  },
  {
    slug: "healthcare-hackathon-erlangen",
    title: "Healthcare Hackathon Bayern · Erlangen",
    category: "Hackathon",
    location: "Erlangen, Germany",
    year: 2026,
    orderInYear: 2,
    role: "Participant",
    summary: "Part of my Healthcare Hackathon Bayern journey: working across healthcare and technology in Erlangen.",
    story: [
      "I took part in the Erlangen edition of Healthcare Hackathon Bayern in 2026, shortly before the Munich hackathon. These events bring people from healthcare and technology together to work on practical challenges.",
    ],
    tags: ["Healthcare", "Teamwork", "Prototyping"],
    resources: [{ label: "Healthcare Hackathon Bayern", url: "https://www.bayern-innovativ.de/emagazin/detail/healthcare-hackathon-bayern/" }],
    media: [{
      kind: "image",
      src: "/activities/healthcare-hackathon-erlangen/team.webp",
      alt: "Eric Einspänner with his team in front of the Healthcare Hackathon Bayern Erlangen stage.",
      width: 1600,
      height: 1066,
      caption: "With the team at Healthcare Hackathon Bayern in Erlangen in 2026, shortly before the Munich edition.",
    }],
  },
  {
    slug: "healthcare-hackathon-munich",
    title: "Healthcare Hackathon Bayern · Munich",
    category: "Hackathon",
    location: "Munich, Germany",
    year: 2026,
    orderInYear: 3,
    role: "Team member · Move2Med",
    summary: "Our Move2Med team won the Greatest Impact on the Healthcare System award for a digital patient transport workflow.",
    story: [
      "At Healthcare Hackathon Bayern in Munich, our Move2Med team won the award for Greatest Impact on the Healthcare System. The result belongs to the whole team.",
      "We tackled gematik's patient transport challenge, developing a concept that connects ordering, planning, and transport in one digital workflow using the existing telematics infrastructure.",
      "Working together across healthcare, software, and industry, we explored how to replace paper forms, phone calls, and manual coordination with a connected process.",
    ],
    outcome: "Winner · Greatest Impact on the Healthcare System",
    tags: ["Patient transport", "Digital health", "Teamwork"],
    resources: [
      { label: "Winning project on LinkedIn", url: "https://www.linkedin.com/posts/dr-eric-einsp%C3%A4nner-82a049185_healthcarehackathon-bayerninnovativ-digitalhealth-ugcPost-7533171537273802752-Qlpb/" },
      { label: "Healthcare Hackathon Bayern", url: "https://www.bayern-innovativ.de/emagazin/detail/healthcare-hackathon-bayern/" },
    ],
    media: [{
      kind: "image",
      src: "/activities/healthcare-hackathon-munich/team-workshop.webp",
      alt: "The team working around laptops and a whiteboard at Healthcare Hackathon Bayern in Munich.",
      width: 1800,
      height: 2400,
      caption: "Working through healthcare challenges with the team in Munich, 2026.",
    }],
  },
  {
    slug: "medtech-and-more",
    title: "MedTech & More · STIMULATE",
    category: "Hackathon",
    location: "Magdeburg, Germany",
    year: 2026,
    orderInYear: 4,
    role: "Organising team",
    summary: "Helping bring clinical, research, and industry challenges together at Research Campus STIMULATE.",
    story: [
      "Together with Leonora Kulikovskaja and Flavia Rühl, I am part of the organising team for the MedTech & More hackathon at Research Campus STIMULATE.",
      "The event connects people from healthcare, research, industry, and software development to work on real challenges. The 2026 edition is scheduled for 3–5 December in Magdeburg.",
    ],
    tags: ["MedTech", "Community", "Organisation"],
    resources: [{ label: "STIMULATE event", url: "https://www.stimulate.ovgu.de/Hackathon.html" }],
    media: [],
  },
  {
    slug: "medicss-2022",
    title: "MedICSS · EndoVis FetReg",
    category: "Summer school",
    location: "Medical image computing",
    year: 2022,
    role: "Project participant",
    summary: "Placental vessel segmentation and registration for fetoscopic image mosaicking.",
    story: [
      "My MedICSS 2022 project focused on placental vessel segmentation and registration for fetoscopic mosaicking, aligned with the MICCAI EndoVis FetReg challenge.",
    ],
    tags: ["Segmentation", "Registration", "Python"],
    resources: [],
    media: [],
  },
  {
    slug: "fruitpunch-ai-in-practice",
    title: "FruitPunch AI · AI in Practice",
    category: "Challenge",
    location: "Online bootcamp",
    year: 2022,
    role: "Team member",
    summary: "Hands-on machine learning, a two-week classification challenge, and a team project presentation.",
    story: [
      "I completed FruitPunch AI's AI in Practice bootcamp 2022, combining lectures and notebooks with a two-week team challenge.",
      "Our team was one of the winning groups and presented its classifiers at the end of the programme. It was an opportunity to put machine learning into practice and learn by building together.",
    ],
    outcome: "One of the winning groups",
    tags: ["Machine learning", "Classification", "Teamwork"],
    resources: [{ label: "LinkedIn activity", url: "https://www.linkedin.com/in/dr-eric-einsp%C3%A4nner-82a049185/recent-activity/all/" }],
    media: [],
  },
  {
    slug: "ai-for-coral-reefs",
    title: "AI for Coral Reefs",
    category: "Challenge",
    location: "FruitPunch AI × ReefSupport",
    year: 2022,
    role: "Challenge participant",
    summary: "Applying computer vision to coral detection and segmentation for underwater reef monitoring.",
    story: [
      "In 2022, I took part in this FruitPunch AI × ReefSupport challenge, exploring automated coral detection and segmentation in underwater imagery.",
    ],
    tags: ["Computer vision", "Detection", "Segmentation"],
    resources: [],
    media: [],
  },
];
