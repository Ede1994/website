// Match Vercel's existing primary domain and redirect.
export const SITE_URL = "https://www.eric-einspaenner.dev";

export const site = {
  name: "Eric Einspänner",
  tagline: "Medical physicist · Clinical AI · Neuroimaging",
  location: "Magdeburg, Germany",
  timezone: "Europe/Berlin",
  about:
    "Medical physicist, researcher, and software builder connecting clinical questions with practical AI.",
  description:
    "Eric Einspänner — medical physicist and research group leader at STIMULATE. Clinical AI, medical imaging, software projects, and healthcare collaborations.",
  typingRoles: [
    "Building clinical AI platforms",
    "7T MRI & biomarker analysis",
    "Full-stack medical software",
    "Deep learning for neuroimaging",
  ],
  workplace: "Research Campus STIMULATE · Otto von Guericke University Magdeburg",
  researchGroup: "Clinical AI in Medical Imaging",
} as const;

export type LinkKey = "github" | "scholar" | "linkedin" | "employer" | "clinic" | "email";

export const links: Record<LinkKey, { label: string; url: string; description: string }> = {
  github: { label: "GitHub", url: "https://github.com/Ede1994", description: "Code & open source" },
  scholar: {
    label: "Google Scholar",
    url: "https://scholar.google.de/citations?user=pBNy9LwAAAAJ&hl=en",
    description: "Publications & citations",
  },
  linkedin: {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/dr-eric-einsp%C3%A4nner-82a049185/",
    description: "Professional profile",
  },
  employer: {
    label: "STIMULATE",
    url: "https://www.stimulate.ovgu.de/",
    description: "Research Campus · OVGU Magdeburg",
  },
  clinic: {
    label: "Neuroradiology",
    url: "https://knrad.med.ovgu.de/Team/Eric+Einsp%C3%A4nner.html",
    description: "University Clinic profile",
  },
  email: {
    label: "Email",
    url: "mailto:eric.einspaenner@med.ovgu.de",
    description: "eric.einspaenner@med.ovgu.de",
  },
};

export const profileLinkKeys: LinkKey[] = ["github", "linkedin", "scholar"];
export const skills = [
  { category: "Languages", items: ["Python", "TypeScript", "JavaScript", "C++", "Bash", "SQL", "MATLAB"] },
  { category: "Frontend", items: ["React", "Next.js", "Angular", "HTML", "CSS", "Tailwind CSS", "React Native", "Expo"] },
  {
    category: "Backend & AI",
    items: ["FastAPI", "Flask", "Node.js", "PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "Hugging Face", "LangChain", "Claude Code", "Codex", "n8n", "RAG"],
  },
  { category: "Data & Databases", items: ["NumPy", "Pandas", "PostgreSQL", "Supabase", "MySQL", "MongoDB", "Redis"] },
  { category: "Medical Imaging", items: ["DICOM", "7T MRI", "PET/MR", "XNAT", "Image Segmentation", "Biomarkers"] },
  {
    category: "Infrastructure & Systems",
    items: ["Docker", "Podman", "Proxmox", "Linux", "macOS", "Windows", "Azure", "GitHub Actions"],
  },
  { category: "Productivity", items: ["LaTeX", "MS Office", "Jupyter", "Figma", "Postman", "VS Code", "Cursor"] },
];

/** ISO 3166-1 numeric ids (as used by world-atlas) */
export const visitedCountries: { id: string; name: string }[] = [
  { id: "276", name: "Germany" },
  { id: "208", name: "Denmark" },
  { id: "528", name: "Netherlands" },
  { id: "250", name: "France" },
  { id: "724", name: "Spain" },
  { id: "040", name: "Austria" },
  { id: "756", name: "Switzerland" },
  { id: "616", name: "Poland" },
  { id: "380", name: "Italy" },
  { id: "840", name: "United States" },
  { id: "826", name: "United Kingdom" },
  { id: "372", name: "Ireland" },
  { id: "792", name: "Turkey" },
  { id: "578", name: "Norway" },
  { id: "752", name: "Sweden" },
  { id: "246", name: "Finland" },
  { id: "233", name: "Estonia" },
  { id: "705", name: "Slovenia" },
  { id: "300", name: "Greece" },
  { id: "348", name: "Hungary" },
  { id: "100", name: "Bulgaria" },
  { id: "191", name: "Croatia" },
  { id: "203", name: "Czech Republic" },
  { id: "788", name: "Tunisia" },
  { id: "764", name: "Thailand" },
];

/** FIPS state ids from us-atlas; travel history supplied by Eric. */
export const visitedUSStates: { id: string; name: string; city?: string }[] = [
  { id: "25", name: "Massachusetts", city: "Boston" },
  { id: "17", name: "Illinois", city: "Chicago" },
  { id: "36", name: "New York" },
];
