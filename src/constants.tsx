import { VideoContent, MissionContent } from "./types";

export const MACHINIMAS: VideoContent[] = [
  {
    id: "v1",
    title: "THE LAST RIDE OF GROVE STREET",
    thumbnail: "https://images.unsplash.com/photo-1605898835373-52ca1692236a?auto=format&fit=crop&q=80&w=800",
    duration: "14:22",
    rating: "9.8",
    views: "1.2M",
    category: "machinima",
  },
  {
    id: "v2",
    title: "VINEWOOD CORRUPTION: PART I",
    thumbnail: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
    duration: "22:10",
    rating: "9.5",
    views: "850K",
    category: "machinima",
  },
  {
    id: "v3",
    title: "CRIME IN THE DESERT",
    thumbnail: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
    duration: "18:45",
    rating: "9.2",
    views: "620K",
    category: "machinima",
  },
];

export const MISSIONS: MissionContent[] = [
  {
    id: "m1",
    title: "The Big Smoke Heist",
    version: "v2.1",
    size: "12.4 MB",
    description: "A high-stakes multi-stage robbery in Los Santos with custom cutscenes and voice acting.",
    features: ["Stealth mechanics", "Custom vehicles", "Multiple endings"],
  },
  {
    id: "m2",
    title: "San Fierro Drift Night",
    version: "v1.0",
    size: "8.1 MB",
    description: "Compete in the underground drift scene of San Fierro. High intensity racing missions.",
    features: ["Drift scoring system", "JDM mod pack", "Night atmosphere"],
  },
];

export const TUTORIALS: VideoContent[] = [
  {
    id: "t1",
    title: "Mastering OpenIV for San Andreas",
    thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800",
    duration: "08:15",
    rating: "4.9",
    views: "120K",
    category: "tutorial",
  },
  {
    id: "t2",
    title: "DYOM 2024: Advanced Scripting Guide",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    duration: "12:44",
    rating: "5.0",
    views: "45K",
    category: "tutorial",
  },
];

export const FUNNY_MOMENTS: VideoContent[] = [
  {
    id: "f1",
    title: "PHYSICS FAIL COMPILATION",
    thumbnail: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=800",
    duration: "05:12",
    rating: "4.8",
    views: "2.1M",
    category: "fun",
  },
];

export const CHANNEL_STATS = [
  { label: "Subscribers", value: "250K+" },
  { label: "Total Views", value: "45M+" },
  { label: "Missions Released", value: "150+" },
];
