import type { Resource } from "./content";

export type FeaturedProject = {
  name: string;
  title: string;
  description: string;
  category: string;
  languages: string[];
  details: string[];
  resources: Resource[];
};

export const featured: FeaturedProject[] = [
  {
    name: "neurodoc-ai",
    title: "neurovisit.ai",
    description:
      "A clinical AI platform exploring patient communication, AI-assisted documentation, and physician review workflows.",
    category: "Clinical software",
    languages: ["Next.js", "FastAPI", "Claude", "Supabase"],
    details: ["A software project combining an AI scribe, explanations of radiology reports, and retrieval-based conversation with physician approval workflows. The technical work connects a Next.js interface, a FastAPI backend, and Supabase."],
    resources: [],
  },
  {
    name: "radiology-education-agent",
    title: "Radiology Patient Education Agent",
    description:
      "Fully agentic LangChain system for radiology patient education — structured learning modules, surveys, and open Q&A with TTS/STT, Redis-backed sessions, and RAG over clinical content.",
    category: "Research & patient education",
    languages: ["LangChain", "RAG", "Redis", "TTS/STT"],
    details: ["An agent-based approach to patient education around radiological procedures, combining structured learning modules, questionnaires, and open questions. The work connects conversational interfaces with retrieval over clinical content.", "Related research examines the role of large language models in patient education during the informed consent process."],
    resources: [{ label: "Related publication", url: "https://doi.org/10.1093/bjr/tqaf225" }],
  },
  {
    name: "aimergency-room",
    title: "AImergency Room",
    description:
      "AI-powered clinical case training platform for doctors and medical students — virtual patient simulations with real-time OpenAI feedback.",
    category: "Medical education",
    languages: ["Angular", "FastAPI", "OpenAI"],
    details: ["A clinical case training project for doctors and medical students. Virtual patient scenarios and AI-supported feedback explore how software can help learners practise clinical reasoning."],
    resources: [],
  },
  {
    name: "cupid",
    title: "Cupid",
    description:
      "A healthcare hackathon prototype exploring local image understanding and text-based clinical simulations.",
    category: "Healthcare hackathon",
    languages: ["FastAPI", "Qdrant", "MedGemma"],
    details: ["CUPID stands for Clinical Utility through Privacy-preserving Image Descriptions. Developed at the Healthcare Hackathon in Würzburg, the prototype explores keeping medical images local while supplying derived text to a language model.", "A demonstration connected this approach to emergency case simulations for medical students. The architecture was an exploration of local vision-language models and clinical software integration."],
    resources: [{ label: "Hackathon story", url: "/activities/healthcare-hackathon-wuerzburg" }],
  },
  {
    name: "virtual-dsa-cgan",
    title: "Virtual 3D Subtraction Angiography",
    description:
      "Conditional GAN pipeline to synthesize virtual 3D DSA subtraction images from non-contrast rotational angiography — published in BMC Medical Imaging (2024).",
    category: "Medical imaging research",
    languages: ["PyTorch", "cGAN", "DICOM", "3D Angiography"],
    details: ["A conditional generative adversarial network pipeline for synthesising virtual 3D subtraction angiography images. The associated study was published in BMC Medical Imaging in 2024."],
    resources: [{ label: "Open-access publication", url: "https://doi.org/10.1186/s12880-024-01454-7" }],
  },
  {
    name: "python-bootcamp",
    title: "Python Bootcamp",
    description:
      "Curriculum for medical students on Python, DICOM, and medical image analysis — notebooks covering ML, deep learning, and prompt engineering.",
    category: "Teaching & open source",
    languages: ["Jupyter", "Python", "DICOM"],
    details: ["Learning resources for medical students and researchers, from Python fundamentals and DICOM to medical image analysis, machine learning, and prompt engineering.", "I supervise this teaching project, helping connect practical programming skills with questions from clinical research."],
    resources: [
      { label: "Course repository", url: "https://github.com/University-Clinic-of-Neuroradiology/python-bootcamp" },
      { label: "Course website source", url: "https://github.com/University-Clinic-of-Neuroradiology/bootcamp-website" },
    ],
  },
];

export const other = [
  {
    name: "xnat-mcp-server",
    description: "XNAT MCP Server for medical imaging data workflows",
    url: "https://github.com/Ede1994/xnat-mcp-server",
    language: "Python",
  },
  {
    name: "youtube-AI-summarizer",
    description: "YouTube summaries via large language models",
    url: "https://github.com/Ede1994/youtube-AI-summarizer",
    language: "Python",
  },
  {
    name: "bootcamp-website",
    description: "Public website for the Neuroradiology Python bootcamp",
    url: "https://github.com/University-Clinic-of-Neuroradiology/bootcamp-website",
    language: "Next.js",
  },
] as const;
