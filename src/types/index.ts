export type DataStatus = "illustrative" | "underway" | "verified";

export interface StatMetric {
  id: string;
  label: string;
  value: string;
  unit?: string;
  description: string;
  geographicScope: string;
  reportingPeriod: string;
  source: string;
  methodologyHref?: string;
  status: DataStatus;
}

export type ResearchCategory =
  | "Linux Adoption"
  | "Distribution Trends"
  | "Desktop Environments"
  | "Hardware & Computing"
  | "Open-Source Ecosystem";

export type GeographicScope = "Bangladesh" | "Global" | "South Asia";

export interface ResearchPublication {
  slug: string;
  title: string;
  shortDescription: string;
  category: ResearchCategory;
  geographicScope: GeographicScope;
  publicationDate: string;
  status: DataStatus;
  version: string;
  abstract: string;
  researchQuestions: string[];
  methodology: string;
  sampleSize: string;
  dataCollectionPeriod: string;
  findings: string[];
  limitations: string[];
  references: { label: string; note: string }[];
  datasetAvailable: boolean;
  datasetFilename?: string;
  datasetSampleJson?: Record<string, unknown>;
}

export interface ChartDatum {
  name: string;
  value: number;
  secondaryValue?: number;
  category?: string;
}

export interface TrendDatum {
  period: string;
  globalEstimate: number;
  bangladeshCohort: number;
  developerAdoption: number;
}

export interface CommunityRole {
  id: string;
  title: string;
  category:
    | "Research Contributors"
    | "Developers"
    | "Survey Participants"
    | "Community Organizers"
    | "University Representatives";
  commitment: string;
  description: string;
  skills: string[];
}

export interface CommunityEvent {
  id: string;
  title: string;
  type: "Survey Launch" | "Workshop" | "Meetup" | "Working Group";
  location: string;
  schedule: string;
  status: "Planned" | "Open for Proposals" | "Ongoing";
  description: string;
}

export interface OpenSourceProject {
  id: string;
  name: string;
  description: string;
  stack: string[];
  status: "Active Design" | "Repository Setup" | "Open for Contributors";
  license: string;
}
