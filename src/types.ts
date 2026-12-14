export interface Employer {
  position: string;
  hotel: string;
  period: string;
}

export interface ExperienceItem {
  title: string;
  org: string;
  period: string;
  employers: Employer[];
  points: string[];
}
