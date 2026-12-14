export interface Milestone {
  year: string;
  text: string;
}

export interface ExperienceItem {
  title: string;
  org: string;
  period: string;
  context?: string;
  milestones?: Milestone[];
  points: string[];
}
