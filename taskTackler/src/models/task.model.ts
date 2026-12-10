export interface Task {
  id: number;
  title: string;
  importance: number;
  difficulty: number;
  duration: number;
  dueDate: string;
  completed: boolean;
  notes?: string;
  category?: string;
}
