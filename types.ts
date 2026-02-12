export interface WorkoutPlan {
  title: string;
  description: string;
  duration: string;
  intensity: 'Low' | 'Medium' | 'High';
}

export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  image: string;
}

export interface ClassItem {
  id: number;
  title: string;
  image: string;
  category: string;
}

export enum Section {
  HOME = 'home',
  ABOUT = 'about',
  FEATURES = 'features',
  SERVICE = 'service',
  EXERCISE = 'exercise',
}