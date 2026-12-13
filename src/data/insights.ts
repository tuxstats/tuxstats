import { ChartDatum, TrendDatum } from "@/types";

/**
 * IMPORTANT RESEARCH INTEGRITY NOTICE:
 * All datasets in this file are ILLUSTRATIVE DEMO DATA designed to demonstrate
 * TuxStats' analytical visualisations and filtering architecture while primary
 * surveys (such as the Bangladesh Linux User Survey) are underway.
 */

export type GeoFilter = "All Regions" | "Bangladesh (Illustrative)" | "Global (Illustrative)";
export type PeriodFilter = "2026 Baseline" | "2025–2026 Cohort";

export const DISTRIBUTION_POPULARITY: Record<GeoFilter, ChartDatum[]> = {
  "All Regions": [
    { name: "Ubuntu / Derivatives", value: 28 },
    { name: "Arch / EndeavourOS", value: 21 },
    { name: "Fedora", value: 18 },
    { name: "Debian", value: 14 },
    { name: "Linux Mint", value: 11 },
    { name: "NixOS / Other", value: 8 },
  ],
  "Bangladesh (Illustrative)": [
    { name: "Ubuntu / Derivatives", value: 36 },
    { name: "Linux Mint", value: 19 },
    { name: "Arch / EndeavourOS", value: 17 },
    { name: "Fedora", value: 13 },
    { name: "Debian", value: 10 },
    { name: "NixOS / Other", value: 5 },
  ],
  "Global (Illustrative)": [
    { name: "Ubuntu / Derivatives", value: 25 },
    { name: "Arch / EndeavourOS", value: 23 },
    { name: "Fedora", value: 20 },
    { name: "Debian", value: 15 },
    { name: "Linux Mint", value: 9 },
    { name: "NixOS / Other", value: 8 },
  ],
};

export const DESKTOP_ENVIRONMENTS: Record<GeoFilter, ChartDatum[]> = {
  "All Regions": [
    { name: "GNOME", value: 37 },
    { name: "KDE Plasma", value: 29 },
    { name: "XFCE", value: 12 },
    { name: "Hyprland / Sway", value: 11 },
    { name: "Cinnamon", value: 7 },
    { name: "Other / TTY", value: 4 },
  ],
  "Bangladesh (Illustrative)": [
    { name: "GNOME", value: 41 },
    { name: "KDE Plasma", value: 24 },
    { name: "XFCE", value: 16 },
    { name: "Cinnamon", value: 9 },
    { name: "Hyprland / Sway", value: 7 },
    { name: "Other / TTY", value: 3 },
  ],
  "Global (Illustrative)": [
    { name: "GNOME", value: 35 },
    { name: "KDE Plasma", value: 31 },
    { name: "Hyprland / Sway", value: 13 },
    { name: "XFCE", value: 10 },
    { name: "Cinnamon", value: 6 },
    { name: "Other / TTY", value: 5 },
  ],
};

export const REGIONAL_USAGE_DEMO: ChartDatum[] = [
  { name: "Europe", value: 31 },
  { name: "North America", value: 27 },
  { name: "South Asia", value: 18 },
  { name: "East & SE Asia", value: 11 },
  { name: "Latin America", value: 8 },
  { name: "Africa & MENA", value: 5 },
];

export const HARDWARE_ARCHITECTURE_DEMO: ChartDatum[] = [
  { name: "x86_64 (Desktop/Laptop)", value: 84 },
  { name: "ARM64 (SBC & Apple Silicon)", value: 11 },
  { name: "RISC-V / Experimental", value: 2 },
  { name: "Legacy 32-bit / Other", value: 3 },
];

export const PRIMARY_USE_CASES_DEMO: ChartDatum[] = [
  { name: "Software Engineering", value: 44 },
  { name: "Academic & Research", value: 21 },
  { name: "Server & DevOps", value: 17 },
  { name: "Daily General Computing", value: 12 },
  { name: "Security & Networking", value: 6 },
];

export const EXPERIENCE_LEVELS_DEMO: ChartDatum[] = [
  { name: "< 1 Year (Newcomer)", value: 18 },
  { name: "1–3 Years", value: 29 },
  { name: "3–7 Years", value: 31 },
  { name: "7+ Years (Veteran)", value: 22 },
];

export const PROGRAMMING_LANGUAGES_DEMO: ChartDatum[] = [
  { name: "Python", value: 64 },
  { name: "C / C++", value: 48 },
  { name: "TypeScript / JS", value: 45 },
  { name: "Bash / Shell", value: 58 },
  { name: "Rust", value: 27 },
  { name: "Go", value: 24 },
];

export const ADOPTION_TRENDS_DEMO: Record<PeriodFilter, TrendDatum[]> = {
  "2026 Baseline": [
    { period: "2021", globalEstimate: 2.3, bangladeshCohort: 1.4, developerAdoption: 25.0 },
    { period: "2022", globalEstimate: 2.7, bangladeshCohort: 1.8, developerAdoption: 27.5 },
    { period: "2023", globalEstimate: 3.1, bangladeshCohort: 2.2, developerAdoption: 30.2 },
    { period: "2024", globalEstimate: 3.6, bangladeshCohort: 2.6, developerAdoption: 32.8 },
    { period: "2025", globalEstimate: 3.9, bangladeshCohort: 3.1, developerAdoption: 35.1 },
    { period: "2026", globalEstimate: 4.2, bangladeshCohort: 3.5, developerAdoption: 37.4 },
  ],
  "2025–2026 Cohort": [
    { period: "Q1 25", globalEstimate: 3.7, bangladeshCohort: 2.8, developerAdoption: 33.8 },
    { period: "Q2 25", globalEstimate: 3.8, bangladeshCohort: 2.9, developerAdoption: 34.4 },
    { period: "Q3 25", globalEstimate: 3.9, bangladeshCohort: 3.1, developerAdoption: 35.0 },
    { period: "Q4 25", globalEstimate: 4.0, bangladeshCohort: 3.2, developerAdoption: 36.1 },
    { period: "Q1 26", globalEstimate: 4.1, bangladeshCohort: 3.4, developerAdoption: 36.8 },
    { period: "Q2 26", globalEstimate: 4.2, bangladeshCohort: 3.5, developerAdoption: 37.4 },
  ],
};
