import { Task } from '../types';

export const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const getTasksForColumn = (tasks: Task[], columnId: string): Task[] => {
  return tasks
    .filter(task => task.columnId === columnId)
    .sort((a, b) => a.position - b.position);
};