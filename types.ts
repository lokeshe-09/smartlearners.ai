export interface WeekContent {
  weekNumber: number;
  title: string;
  duration: string;
  objective: string;
  topics: string[];
  handsOn: string[];
}

export interface ProjectDetail {
  id: number;
  title: string;
  description: string;
  skills: string[];
  frameworks: string[];
  level: 'Beginner' | 'Intermediate' | 'Capstone';
  image: string;
  useCase: string;
  highlights: string[];
}

export interface CourseStat {
  label: string;
  value: string;
  icon: React.ReactNode;
}