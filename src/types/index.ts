export interface FitnessClass {
  id: number;
  name: string;
  description: string;
  trainer: string;
  date: string;
  time: string;
  duration: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  capacity: number;
  bookedCount: number;
}
