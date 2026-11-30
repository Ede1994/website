import type { Media, Resource } from "./content";

export type Publication = {
  id: string;
  title: string;
  year: number;
  venue: string;
  kind: "Research article" | "Science communication";
  summary: string;
  resources: Resource[];
};

export type Contribution = {
  id: string;
  title: string;
  event: string;
  year: number;
  location: string;
  role: "Speaker" | "Workshop instructor" | "Moderator";
  resources: Resource[];
  media?: Media[];
};

// Bibliographic dates use the journal issue year, rather than the LinkedIn post date.
export const publications: Publication[] = [
  {
    id: "sleep-deprivation-7t",
    title: "A multimodal 7T MRI and biomarker study reveals reversible brain changes following acute sleep deprivation",
    year: 2026,
    venue: "Sleep Medicine · 137, 108663",
    kind: "Research article",
    summary: "Research combining ultra-high-field MRI and biomarkers to investigate the brain's response to acute sleep deprivation and recovery.",
    resources: [
      { label: "Publication", url: "https://doi.org/10.1016/j.sleep.2025.108663" },
      { label: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/41232306/" },
    ],
  },
  {
    id: "ai-in-medicine-physics",
    title: "AI in medicine: potential, risks, and the role of physics",
    year: 2026,
    venue: "DPG · Physikkonkret 79",
    kind: "Science communication",
    summary: "A contribution on the role of medical physics in evaluating and integrating clinical AI. Published in German; the title here is translated into English.",
    resources: [{ label: "DPG article", url: "https://www.dpg-physik.de/veroeffentlichungen/publikationen/physikkonkret/physikkonkret_ki-in-der-medizin-potential-risiko-und-die-rolle-der-physik" }],
  },
  {
    id: "llm-patient-education",
    title: "Evaluating the role of large language models in supporting patient education during the informed consent process for routine radiology procedures",
    year: 2025,
    venue: "British Journal of Radiology · 98, 2184–2190",
    kind: "Research article",
    summary: "Investigating how language models can support patient education for routine radiological procedures.",
    resources: [{ label: "Publication", url: "https://doi.org/10.1093/bjr/tqaf225" }],
  },
  {
    id: "virtual-dsa",
    title: "Calculation of virtual 3D subtraction angiographies using conditional generative adversarial networks (cGANs)",
    year: 2024,
    venue: "BMC Medical Imaging · 24, 276",
    kind: "Research article",
    summary: "A conditional generative approach to synthesising virtual subtraction angiography images.",
    resources: [{ label: "Open-access article", url: "https://doi.org/10.1186/s12880-024-01454-7" }],
  },
  {
    id: "pet-mr-motion-correction",
    title: "Evaluating different methods of MR-based motion correction in simultaneous PET/MR using a head phantom moved by a robotic system",
    year: 2022,
    venue: "EJNMMI Physics · 9, 15",
    kind: "Research article",
    summary: "Comparing MR-based motion correction methods with a controlled robotic head-phantom setup.",
    resources: [{ label: "Open-access article", url: "https://doi.org/10.1186/s40658-022-00442-6" }],
  },
];

// Speaker/workshop entries are supported by Eric's own LinkedIn activity.
// Moderator roles are explicitly identified by the DGMP event programmes.
// NEURORAD 2026 and the conference photos were supplied directly by Eric.
// The NEURORAD title is an English translation of the photographed title slide.
export const contributions: Contribution[] = [
  {
    id: "neurorad-2026",
    title: "A multimodal LLM patient assistant for automated patient education support in neuroradiology",
    event: "DGNR · NEURORAD 2026",
    year: 2026,
    location: "Mainz, Germany",
    role: "Speaker",
    resources: [],
    media: [{
      kind: "image",
      src: "/research/neurorad-2026/patient-education-talk.webp",
      alt: "Eric Einspänner presenting a multimodal LLM patient assistant at NEURORAD 2026 in Mainz.",
      width: 1200,
      height: 1600,
      caption: "Presenting the pilot study and system architecture for an LLM-based patient education assistant at DGNR's NEURORAD 2026 in Mainz.",
    }],
  },
  {
    id: "dgmp-precongress-2026",
    title: "The future of computer-assisted treatment planning",
    event: "DGMP Annual Meeting · Digital pre-congress",
    year: 2026,
    location: "Online",
    role: "Moderator",
    resources: [{ label: "Programme", url: "https://dgmp-kongress.de/programm-abstracts/digitaler-vorkongress" }],
  },
  {
    id: "dgmp-academy-2026",
    title: "AI in radiotherapy: foundations, current practice, and developments",
    event: "DGMP Academy · Fit for the MPE",
    year: 2026,
    location: "Online",
    role: "Moderator",
    resources: [{ label: "Event programme", url: "https://dgmp.de/veranstaltung/fit-fuer-den-mpe-ki-in-der-strahlentherapie-grundlagen-aktueller-stand-und-entwicklungen/" }],
  },
  {
    id: "rsna-2025",
    title: "7T MRI and sleep deprivation",
    event: "RSNA 2025",
    year: 2025,
    location: "Chicago, USA",
    role: "Speaker",
    resources: [{ label: "LinkedIn activity", url: "https://www.linkedin.com/in/dr-eric-einsp%C3%A4nner-82a049185/recent-activity/all/" }],
  },
  {
    id: "ecmp-2024",
    title: "From 3D Angiography to Subtraction Angiography using a GAN",
    event: "European Congress of Medical Physics · ECMP 2024",
    year: 2024,
    location: "Munich, Germany",
    role: "Speaker",
    resources: [{ label: "Related publication", url: "https://doi.org/10.1186/s12880-024-01454-7" }],
    media: [{
      kind: "image",
      src: "/research/ecmp-2024/gan-angiography-talk.webp",
      alt: "Eric Einspänner presenting From 3D angiography to subtraction angiography using a GAN at ECMP in Munich.",
      width: 2400,
      height: 2099,
      caption: "Presenting GAN-based virtual subtraction angiography at ECMP 2024 in Munich, ahead of the related publication.",
    }],
  },
  {
    id: "esmint-2024",
    title: "From 3D Angiography to Subtraction Angiography using a GAN",
    event: "ESMINT Congress 2024",
    year: 2024,
    location: "Marseille, France",
    role: "Speaker",
    resources: [{ label: "Related publication", url: "https://doi.org/10.1186/s12880-024-01454-7" }],
  },
  {
    id: "young-dgn-2024",
    title: "Python for Beginners",
    event: "3rd Young DGN Autumn School",
    year: 2024,
    location: "Göttingen, Germany",
    role: "Workshop instructor",
    resources: [{ label: "Learning resources", url: "https://github.com/University-Clinic-of-Neuroradiology/python-bootcamp" }],
  },
];
