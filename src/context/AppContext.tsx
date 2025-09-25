import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppData, Board, Column, Task, UserProfile, AppSettings } from '../types';
import { getStoredData, saveDataToStorage } from '../utils/localStorage';

interface AppState extends AppData {
  currentBoardId: string | null;
}

// Single AppAction type with all actions
type AppAction =
  | { type: 'SET_CURRENT_BOARD'; payload: string }
  | { type: 'ADD_BOARD'; payload: Board }
  | { type: 'UPDATE_BOARD'; payload: Board }
  | { type: 'DELETE_BOARD'; payload: string }
  | { type: 'ADD_COLUMN'; payload: Column }
  | { type: 'UPDATE_COLUMN'; payload: Column }
  | { type: 'DELETE_COLUMN'; payload: string }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'UPDATE_USER_PROFILE'; payload: UserProfile }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppSettings> }
  | { type: 'LOAD_DATA'; payload: AppData };

const initialState: AppState = {
  ...getStoredData(),
  currentBoardId: null
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  let newState: AppState;

  switch (action.type) {
    case 'SET_CURRENT_BOARD':
      newState = { ...state, currentBoardId: action.payload };
      break;
    
    case 'ADD_BOARD':
      newState = { ...state, boards: [...state.boards, action.payload] };
      break;
    
    case 'UPDATE_BOARD':
      newState = { 
        ...state, 
        boards: state.boards.map(board => 
          board.id === action.payload.id ? action.payload : board
        )
      };
      break;
    
    case 'DELETE_BOARD':
      newState = { 
        ...state, 
        boards: state.boards.filter(board => board.id !== action.payload),
        columns: state.columns.filter(column => column.boardId !== action.payload),
        tasks: state.tasks.filter(task => 
          !state.columns.some(column => 
            column.boardId === action.payload && column.id === task.columnId
          )
        )
      };
      break;
    
    case 'ADD_COLUMN':
      newState = { ...state, columns: [...state.columns, action.payload] };
      break;

    case 'UPDATE_COLUMN':
      newState = { 
        ...state, 
        columns: state.columns.map(column => 
          column.id === action.payload.id ? action.payload : column
        )
      };
      break;

    case 'DELETE_COLUMN':
      newState = { 
        ...state, 
        columns: state.columns.filter(column => column.id !== action.payload),
        tasks: state.tasks.filter(task => task.columnId !== action.payload)
      };
      break;

    case 'ADD_TASK':
      newState = { ...state, tasks: [...state.tasks, action.payload] };
      break;

    case 'UPDATE_TASK':
      newState = { 
        ...state, 
        tasks: state.tasks.map(task => 
          task.id === action.payload.id ? action.payload : task
        )
      };
      break;

    case 'DELETE_TASK':
      newState = { 
        ...state, 
        tasks: state.tasks.filter(task => task.id !== action.payload)
      };
      break;
    
    case 'UPDATE_USER_PROFILE':
      newState = { ...state, userProfile: action.payload };
      break;
    
    case 'UPDATE_SETTINGS':
      newState = { ...state, settings: { ...state.settings, ...action.payload } };
      break;
    
    case 'LOAD_DATA':
      newState = { ...state, ...action.payload };
      break;
    
    default:
      return state;
  }

  // Save to localStorage after each update
  saveDataToStorage(newState);
  return newState;
};

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};