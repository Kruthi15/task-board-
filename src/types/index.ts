export interface Board {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Column {
  id: string;
  boardId: string;
  title: string;
  position: number;
}

export interface Task {
  id: string;
  columnId: string;
  title: string;
  description: string;
  createdBy: string;
  priority: 'high' | 'medium' | 'low';
  dueDate: string;
  position: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
}

export interface AppSettings {
  theme: 'light' | 'dark';
  priorityColors: {
    high: string;
    medium: string;
    low: string;
  };
}

export interface AppData {
  boards: Board[];
  columns: Column[];
  tasks: Task[];
  userProfile: UserProfile;
  settings: AppSettings;
}