export type FeaturedProject = {
  name: string;
  title: string;
  description: string;
  url?: string;
  languages: string[];
  stars: number;
};

export type OtherProject = {
  name: string;
  description: string;
  url?: string;
  language: string;
  stars: number;
};

export const featured: FeaturedProject[] = [
  {
    name: "neurodoc-ai",
    title: "neurovisit.ai",
    description:
      "HIPAA/GDPR-oriented agentic care platform for neuroradiology patients — AI scribe, report translator, and RAG chat with physician approval workflows.",
    url: "https://github.com/Ede1994/neurodoc-ai",
    languages: ["Next.js", "FastAPI", "Claude", "Supabase"],
    stars: 0,
  },
  {
    name: "radiology-education-agent",
    title: "Radiology Patient Education Agent",
    description:
      "Fully agentic LangChain system for radiology patient education — structured learning modules, surveys, and open Q&A with TTS/STT, Redis-backed sessions, and RAG over clinical content.",
    url: "https://doi.org/10.1093/bjr/tqaf225",
    languages: ["LangChain", "RAG", "Redis", "TTS/STT"],
    stars: 0,
  },
  {
    name: "aimergency-room",
    title: "AImergency Room",
    description:
      "AI-powered clinical case training platform for doctors and medical students — virtual patient simulations with real-time OpenAI feedback.",
    url: "https://github.com/p-sodmann/ai-mergency-room-frontend",
    languages: ["Angular", "FastAPI", "OpenAI"],
    stars: 0,
  },
  {
    name: "cupid",
    title: "Cupid",
    description:
      "Privacy-preserving medical image grounding API — matches clinical queries to radiology cases via semantic search and MedGemma analysis.",
    url: "https://github.com/p-sodmann/cupid",
    languages: ["FastAPI", "Qdrant", "MedGemma"],
    stars: 0,
  },
  {
    name: "virtual-dsa-cgan",
    title: "Virtual 3D Subtraction Angiography",
    description:
      "Conditional GAN pipeline to synthesize virtual 3D DSA subtraction images from non-contrast rotational angiography — published in BMC Medical Imaging (2024).",
    url: "https://doi.org/10.1186/s12880-024-01454-7",
    languages: ["PyTorch", "cGAN", "DICOM", "3D Angiography"],
    stars: 0,
  },
  {
    name: "python-bootcamp",
    title: "Python Bootcamp",
    description:
      "Curriculum for medical students on Python, DICOM, and medical image analysis — notebooks covering ML, deep learning, and prompt engineering.",
    url: "https://github.com/University-Clinic-of-Neuroradiology/python-bootcamp",
    languages: ["Jupyter", "Python", "DICOM"],
    stars: 10,
  },
];

export const other: OtherProject[] = [
  {
    name: "xnat-mcp-server",
    description: "XNAT MCP Server for medical imaging data workflows",
    url: "https://github.com/Ede1994/xnat-mcp-server",
    language: "Python",
    stars: 3,
  },
  {
    name: "MediCSS2022 — EndoVis FetReg",
    description:
      "Placental vessel segmentation and registration for fetoscopic mosaicking — MedICSS 2022 project aligned with the MICCAI EndoVis FetReg challenge",
    url: "https://github.com/Ede1994/MediCSS2022",
    language: "Python",
    stars: 0,
  },
  {
    name: "AI for Coral Reefs Challenge",
    description:
      "FruitPunch AI × ReefSupport — coral detection and segmentation pipeline with YOLOv8 and SAM for automated underwater reef monitoring",
    language: "Python",
    stars: 0,
  },
  {
    name: "youtube-AI-summarizer",
    description: "YouTube summaries via large language models",
    url: "https://github.com/Ede1994/youtube-AI-summarizer",
    language: "Python",
    stars: 2,
  },
  {
    name: "bootcamp-website",
    description: "Public website for the Neuroradiology Python bootcamp",
    url: "https://github.com/University-Clinic-of-Neuroradiology/bootcamp-website",
    language: "Next.js",
    stars: 0,
  },
];
