import { StatMetric } from "@/types";

export const HOMEPAGE_STATISTICS: StatMetric[] = [
  {
    id: "bd-survey-status",
    label: "Bangladesh Linux User Survey",
    value: "Research Underway",
    description:
      "Baseline national study documenting Linux adoption, hardware profiles, and university usage across Bangladesh.",
    geographicScope: "Bangladesh (National)",
    reportingPeriod: "2026–2027 Cohort",
    source: "TuxStats Primary Survey (In Design)",
    methodologyHref: "/research/bangladesh-linux-user-survey",
    status: "underway",
  },
  {
    id: "desktop-share-demo",
    label: "Desktop Linux Share (Illustrative)",
    value: "~4.2%",
    unit: "demo",
    description:
      "Illustrative benchmark placeholder demonstrating how global desktop telemetry and survey estimates are tracked.",
    geographicScope: "Global (Illustrative)",
    reportingPeriod: "Sample Baseline",
    source: "Illustrative Demo Schema",
    methodologyHref: "/insights",
    status: "illustrative",
  },
  {
    id: "distro-families-demo",
    label: "Tracked Distribution Families",
    value: "6",
    unit: "families",
    description:
      "Debian/Ubuntu, Arch, Fedora/RHEL, openSUSE, NixOS, and independent distributions in our taxonomy.",
    geographicScope: "Global & Regional",
    reportingPeriod: "Taxonomy v1.0",
    source: "TuxStats Classification Standard",
    methodologyHref: "/research/global-desktop-environment-taxonomy",
    status: "underway",
  },
  {
    id: "de-coverage",
    label: "Desktop Environments Indexed",
    value: "8+",
    unit: "environments",
    description:
      "GNOME, KDE Plasma, XFCE, Hyprland, Sway, Cinnamon, MATE, and tiling window managers.",
    geographicScope: "Global",
    reportingPeriod: "Taxonomy v1.0",
    source: "TuxStats Ecosystem Index",
    methodologyHref: "/insights",
    status: "illustrative",
  },
];
