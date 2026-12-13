import { ResearchPublication } from "@/types";

export const RESEARCH_PUBLICATIONS: ResearchPublication[] = [
  {
    slug: "bangladesh-linux-user-survey",
    title: "Bangladesh Linux User Survey",
    shortDescription:
      "An initiative to understand Linux adoption, distribution preferences, desktop environments, hardware usage, and community participation in Bangladesh.",
    category: "Linux Adoption",
    geographicScope: "Bangladesh",
    publicationDate: "2026 Cohort — In Preparation",
    status: "underway",
    version: "Protocol v0.9 (Draft)",
    abstract:
      "The Bangladesh Linux User Survey is TuxStats' flagship regional study designed to establish a transparent, reproducible baseline of Linux and open-source software usage across Bangladesh. While anecdotal communities exist across universities and local developer circles, no structured, open-methodology dataset currently documents how students, engineers, researchers, and everyday users adopt and sustain Linux in the country.",
    researchQuestions: [
      "Which Linux distributions and desktop environments are most prevalent among users in Bangladesh, and what drives those choices?",
      "How do hardware constraints (RAM, storage, legacy laptops, dual-boot setups) influence distribution selection and desktop performance?",
      "What are the primary barriers to Linux adoption in Bangladeshi universities, workplaces, and government institutions?",
      "How do local users participate in upstream open-source contribution and regional Linux communities?",
    ],
    methodology:
      "A stratified, privacy-preserving web questionnaire distributed through university computer science clubs, local open-source meetups, and developer forums across Dhaka, Chattogram, Sylhet, Rajshahi, Khulna, and Barishal. No personally identifiable information (PII) or IP addresses are retained in the published dataset.",
    sampleSize: "Target: n ≥ 1,000 respondents (collection pending launch)",
    dataCollectionPeriod: "Planned Q1–Q2 2027",
    findings: [
      "Research underway — no empirical findings are published yet.",
      "Survey instrument and taxonomy schema are currently undergoing community peer review.",
      "Illustrative dashboard schemas are available on the Insights page to preview how results will be visualised.",
    ],
    limitations: [
      "Self-selected online surveys may over-represent university students and software developers compared to general desktop users.",
      "Regional internet accessibility and language preferences (English vs. Bengali survey instruments) are being addressed via bilingual questionnaire design.",
    ],
    references: [
      {
        label: "TuxStats Open Survey Protocol",
        note: "Internal methodology draft — open for community feedback via Collaborate.",
      },
      {
        label: "Linux Foundation & Open-Source Survey Standards",
        note: "Referenced for demographic stratification and non-PII anonymisation practices.",
      },
    ],
    datasetAvailable: true,
    datasetFilename: "bangladesh-linux-survey-schema-v0.9.json",
    datasetSampleJson: {
      schemaVersion: "0.9-draft",
      status: "RESEARCH_UNDERWAY_SAMPLE_SCHEMA",
      note: "This file contains the illustrative data schema only. No real respondent data has been collected yet.",
      fields: [
        "respondent_region",
        "primary_role",
        "primary_distribution",
        "desktop_environment",
        "display_server",
        "hardware_ram_gb",
        "years_using_linux",
        "primary_use_case",
      ],
    },
  },
  {
    slug: "global-desktop-environment-taxonomy",
    title: "Global Desktop Environment & Display Server Taxonomy",
    shortDescription:
      "A structured classification framework for measuring Wayland vs. X11 transitions, compositor adoption, and desktop environment preferences across global cohorts.",
    category: "Desktop Environments",
    geographicScope: "Global",
    publicationDate: "Sample Framework — 2026",
    status: "illustrative",
    version: "Schema v1.0 (Illustrative)",
    abstract:
      "Measuring desktop Linux adoption requires consistent definitions across distributions, desktop environments, and display protocols. This sample framework defines how TuxStats categorises GNOME, KDE Plasma, XFCE, and Wayland compositors such as Hyprland and Sway for cross-regional comparison.",
    researchQuestions: [
      "How should hybrid setups (e.g., tiling window managers layered over desktop services) be classified in user surveys?",
      "What telemetry-free indicators best capture Wayland vs. X11 migration without invasive system fingerprinting?",
    ],
    methodology:
      "Comparative taxonomy synthesis based on upstream distribution defaults, package manager classifications, and community survey instruments. Figures shown in accompanying previews are strictly illustrative.",
    sampleSize: "Illustrative framework (no empirical sample claimed)",
    dataCollectionPeriod: "Ongoing taxonomy maintenance",
    findings: [
      "Standardises 8 primary desktop environment categories and 2 display protocol tracks (Wayland, X11).",
      "Separates beginner-oriented default environments from enthusiast tiling compositors to prevent skewing adoption metrics.",
    ],
    limitations: [
      "Does not reflect measured market share; numerical charts linked to this framework are illustrative placeholders.",
    ],
    references: [
      {
        label: "Freedesktop.org Specifications",
        note: "Used for desktop environment and XDG session identification standards.",
      },
    ],
    datasetAvailable: true,
    datasetFilename: "desktop-environment-taxonomy-illustrative.json",
    datasetSampleJson: {
      status: "ILLUSTRATIVE_DEMO",
      note: "Sample taxonomy structure for desktop environment tracking.",
      categories: ["GNOME", "KDE Plasma", "XFCE", "Hyprland", "Cinnamon", "Sway", "MATE", "Other"],
    },
  },
  {
    slug: "university-open-source-readiness-framework",
    title: "University Open-Source Readiness & Linux Literacy Study",
    shortDescription:
      "Evaluating how computer science and engineering curricula in South Asia integrate Linux tooling, version control, and open-source contribution.",
    category: "Open-Source Ecosystem",
    geographicScope: "South Asia",
    publicationDate: "Proposal — 2026",
    status: "underway",
    version: "Proposal v0.4",
    abstract:
      "Universities are often the first environment where students encounter Linux servers, compilers, and open-source workflows. This proposed study examines curriculum gaps, lab infrastructure, and student-led Linux User Groups (LUGs) across South Asian universities, starting with Bangladesh.",
    researchQuestions: [
      "To what extent do undergraduate computing courses require or encourage Linux environments?",
      "What role do campus Linux User Groups play in bridging practical open-source skills?",
    ],
    methodology:
      "Mixed-methods study combining faculty interviews, lab environment audits, and student questionnaires across partner universities.",
    sampleSize: "Target: 15–25 partner university departments",
    dataCollectionPeriod: "Seeking academic collaborators",
    findings: [
      "Study is currently in the institutional partnership phase.",
      "Universities and student clubs can apply to co-author via the Collaborate page.",
    ],
    limitations: [
      "Institutional participation is voluntary and may skew toward departments with active tech clubs.",
    ],
    references: [
      {
        label: "TuxStats Education Pillar",
        note: "Part of TuxStats' commitment to Linux literacy and academic collaboration.",
      },
    ],
    datasetAvailable: false,
  },
  {
    slug: "linux-hardware-longevity-report",
    title: "Linux on Constrained & Legacy Hardware: Research Design",
    shortDescription:
      "Investigating how lightweight Linux distributions extend the usable lifespan of older laptops and low-resource workstations in emerging markets.",
    category: "Hardware & Computing",
    geographicScope: "Global",
    publicationDate: "Sample Concept — 2026",
    status: "illustrative",
    version: "Concept v0.2",
    abstract:
      "In regions where hardware replacement cycles are long, Linux offers a practical path to keeping older devices secure and productive. This research concept outlines metrics for evaluating memory footprint, thermal efficiency, and user satisfaction on constrained hardware.",
    researchQuestions: [
      "Which distributions and desktop environments provide the highest reliability on 4 GB–8 GB RAM systems?",
      "How does Linux adoption reduce electronic waste in student and community labs?",
    ],
    methodology:
      "Structured hardware-profile reporting paired with standardised benchmark scripts and user longevity surveys.",
    sampleSize: "Illustrative concept (awaiting contributor working group)",
    dataCollectionPeriod: "TBD",
    findings: [
      "Concept note published to invite hardware and kernel-space contributors.",
    ],
    limitations: [
      "No empirical benchmark dataset is published yet.",
    ],
    references: [
      {
        label: "Open Hardware & E-Waste Sustainability Literature",
        note: "Background context for extending device lifespans via free software.",
      },
    ],
    datasetAvailable: false,
  },
  {
    slug: "distribution-ecosystem-migration-patterns",
    title: "Distribution Hopping & Long-Term Retention Patterns",
    shortDescription:
      "Exploring why Linux users migrate between distributions over time—from beginner-friendly releases to rolling or declarative systems.",
    category: "Distribution Trends",
    geographicScope: "Global",
    publicationDate: "Sample Study — 2026",
    status: "illustrative",
    version: "Demo v0.5",
    abstract:
      "Anecdotally, many Linux users begin on Ubuntu or Linux Mint before experimenting with Fedora, Arch Linux, or NixOS. This illustrative study design models how longitudinal cohort surveys can capture retention, stability expectations, and package management preferences.",
    researchQuestions: [
      "What triggers a user's transition from their first distribution to a secondary or permanent system?",
      "How do immutable and declarative distributions affect multi-year retention?",
    ],
    methodology:
      "Longitudinal cohort tracking using anonymous year-over-year survey checkpoints. All numbers currently displayed in the Insights dashboard are illustrative demo values.",
    sampleSize: "Illustrative demo model",
    dataCollectionPeriod: "Sample Cohort",
    findings: [
      "Demonstrates cohort transition modelling in the TuxStats Insights dashboard.",
    ],
    limitations: [
      "Illustrative placeholder only; does not represent measured global user migrations.",
    ],
    references: [
      {
        label: "TuxStats Insights Dashboard",
        note: "Interactive visualisation preview of distribution popularity and experience levels.",
      },
    ],
    datasetAvailable: true,
    datasetFilename: "distro-migration-illustrative-demo.json",
    datasetSampleJson: {
      status: "ILLUSTRATIVE_DEMO",
      note: "Sample cohort structure for distribution retention analysis.",
      distributions: ["Ubuntu", "Linux Mint", "Fedora", "Arch Linux", "Debian", "NixOS", "openSUSE"],
    },
  },
];
