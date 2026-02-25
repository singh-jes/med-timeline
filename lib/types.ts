export type MilestoneCategory =
  | "education"
  | "clinical"
  | "shadowing"
  | "exam"
  | "application";

export interface Milestone {
  id: string;
  date: string;
  title: string;
  category: MilestoneCategory;
  description: string;
  details: string[];
  isOngoing?: boolean;
}

export interface TimelineConfig {
  targetYear: string;
  postBaccMonth: string;
  postBaccYear: string;
}
