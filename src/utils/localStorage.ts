import { AppData } from '../types';

const STORAGE_KEY = 'taskBoardData';

export const getStoredData = (): AppData => {
  const defaultData: AppData = {
    boards: [],
    columns: [],
    tasks: [],
    userProfile: {
      name: 'User',
      email: '',
      avatar: ''
    },
    settings: {
      theme: 'light',
      priorityColors: {
        high: '#fef2f2',
        medium: '#fffbeb',
        low: '#f0fdf4'
      }
    }
  };

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultData;
  } catch {
    return defaultData;
  }
};

export const saveDataToStorage = (data: AppData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save data to localStorage:', error);
  }
};

export const clearStorage = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};