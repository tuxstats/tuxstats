import { CommunityRole, CommunityEvent, OpenSourceProject } from "@/types";

export const COMMUNITY_ROLES: CommunityRole[] = [
  {
    id: "research-contributors",
    title: "Research Contributors",
    category: "Research Contributors",
    commitment: "Flexible • Async",
    description:
      "Design survey instruments, review methodology drafts, clean anonymised datasets, and co-author research briefs.",
    skills: ["Survey Design", "Quantitative Analysis", "Technical Writing", "Peer Review"],
  },
  {
    id: "developers",
    title: "Open-Source Developers",
    category: "Developers",
    commitment: "Project-based",
    description:
      "Build reproducible data pipelines, interactive visualisations, and open-data tooling for the TuxStats platform.",
    skills: ["TypeScript", "Next.js", "Python / R", "Data Visualization"],
  },
  {
    id: "survey-participants",
    title: "Survey Participants",
    category: "Survey Participants",
    commitment: "5–10 mins per study",
    description:
      "Share your real-world Linux setup, hardware profile, and workflow insights to help build accurate regional and global datasets.",
    skills: ["Linux Users", "Students", "Sysadmins", "Hobbyists"],
  },
  {
    id: "community-organizers",
    title: "Community Organizers",
    category: "Community Organizers",
    commitment: "Monthly / Event-based",
    description:
      "Host local Linux install fests, workshops, and data collection drives in Dhaka, Chattogram, Sylhet, and international chapters.",
    skills: ["Event Coordination", "Workshop Facilitation", "Community Outreach"],
  },
  {
    id: "university-representatives",
    title: "University Representatives",
    category: "University Representatives",
    commitment: "Semester-aligned",
    description:
      "Connect student computing clubs and academic departments with TuxStats' university open-source readiness research.",
    skills: ["Campus LUGs", "Student Outreach", "Academic Liaison"],
  },
];

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: "bd-survey-launch",
    title: "Bangladesh Linux User Survey — Working Group",
    type: "Survey Launch",
    location: "Online & Dhaka (Hybrid)",
    schedule: "In Planning — 2026/2027",
    status: "Open for Proposals",
    description:
      "Public review session for the Bangladesh Linux User Survey questionnaire, bilingual Bengali/English terminology, and campus distribution plan.",
  },
  {
    id: "open-data-workshop",
    title: "Linux Literacy & Open-Source Tooling Workshop",
    type: "Workshop",
    location: "University Campuses (Bangladesh)",
    schedule: "Seeking Campus Hosts",
    status: "Planned",
    description:
      "Hands-on introductory sessions covering Linux fundamentals, Git workflows, and contributing to open-source documentation.",
  },
  {
    id: "global-research-sync",
    title: "Open Ecosystem Data Methodology Sync",
    type: "Working Group",
    location: "Remote (Global)",
    schedule: "Bi-weekly Async & Call",
    status: "Ongoing",
    description:
      "Collaborating with international Linux researchers on reproducible survey schemas and privacy-preserving telemetry standards.",
  },
];

export const OPEN_SOURCE_PROJECTS: OpenSourceProject[] = [
  {
    id: "tuxstats-web",
    name: "tuxstats-web",
    description:
      "The public research portal, publication library, and interactive analytics dashboard built with Next.js, TypeScript, and Recharts.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
    status: "Open for Contributors",
    license: "MIT / CC-BY-4.0 (Docs)",
  },
  {
    id: "tuxstats-survey-schema",
    name: "tuxstats-survey-schema",
    description:
      "Open JSON schemas and validation rules for Linux distribution, desktop environment, and hardware longevity surveys.",
    stack: ["JSON Schema", "Python", "Markdown"],
    status: "Active Design",
    license: "Apache-2.0",
  },
  {
    id: "tuxstats-anonymizer",
    name: "tuxstats-anonymizer",
    description:
      "Reproducible CLI scripts for stripping PII, normalising distribution names, and generating aggregate public datasets.",
    stack: ["Python", "Pandas", "CLI"],
    status: "Repository Setup",
    license: "MIT",
  },
];
