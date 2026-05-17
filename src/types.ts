export interface VideoContent {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  rating: string;
  views: string;
  category: "machinima" | "fun" | "tutorial";
}

export interface MissionContent {
  id: string;
  title: string;
  version: string;
  size: string;
  description: string;
  features: string[];
}

export type TabType = "machinima" | "missions" | "tutorials" | "funny";
