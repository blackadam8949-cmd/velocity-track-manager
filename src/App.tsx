import React, { useReducer, createContext, useContext, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Roster } from './pages/Roster';
import { Workouts } from './pages/Workouts';
import { CalendarPage } from './pages/Calendar';
import { INITIAL_STATE, AppState, Athlete, Workout, CalendarEvent } from './types';
import { MOCK_ATHLETES, MOCK_WORKOUTS, MOCK_CALENDAR } from './services/mockData';

// State Management
type Action = 
  | { type: 'ADD_ATHLETE'; payload: Athlete }
  | { type: 'UPDATE_ATHLETE'; payload: Athlete }
  | { type: 'DELETE_ATHLETE'; payload: string }
  | { type: 'ADD_WORKOUT'; payload: Workout }
  | { type: 'ADD_EVENT'; payload: CalendarEvent }
  | { type: 'SET_ROLE'; payload: 'HEAD_COACH' | 'ASSISTANT' };

const appReducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'ADD_ATHLETE':
      return { ...state, athletes: [...state.athletes, action.payload] };
    case 'UPDATE_ATHLETE':
      return { ...state, athletes: state.athletes.map(a => a.id === action.payload.id ? action.payload : a) };
    case 'DELETE_ATHLETE':
      return { ...state, athletes: state.athletes.filter(a => a.id !== action.payload) };
    case 'ADD_WORKOUT':
      return { ...state, workouts: [action.payload, ...state.workouts] };
    case 'ADD_EVENT':
      return { ...state, calendar: [...state.calendar, action.payload] };
    case 'SET_ROLE':
      return { ...state, currentUserRole: action.payload };
    default:
      return state;
  }
};

const AppStateContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | undefined>(undefined);

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within AppStateProvider');
  return context;
};

const App: React.FC = () => {
  // Initialize with mock data for the demo
  const [state, dispatch] = useReducer(appReducer, {
    ...INITIAL_STATE,
    athletes: MOCK_ATHLETES,
    workouts: MOCK_WORKOUTS,
    calendar: MOCK_CALENDAR
  });

  return (
    <AppStateContext.Provider value={{ state, dispatch }}>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/roster" element={<Roster />} />
            <Route path="/workouts" element={<Workouts />} />
            <Route path="/calendar" element={<CalendarPage />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppStateContext.Provider>
  );
};

export default App;
