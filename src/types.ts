export enum EventGroup {
  SPRINTS = 'Sprints',
  DISTANCE = 'Distance',
  JUMPS = 'Jumps',
  THROWS = 'Throws',
  HURDLES = 'Hurdles',
  RELAYS = 'Relays'
}

export interface Stat {
  id: string;
  date: string;
  eventName: string;
  value: string; // e.g. "10.5s" or "5.2m"
  type: 'Meet' | 'Practice' | 'Scrimmage';
  notes?: string;
}

export interface Athlete {
  id: string;
  firstName: string;
  lastName: string;
  groups: EventGroup[];
  rank: number; // 1 = Varsity, 2 = JV, etc.
  stats: Stat[];
  avatarUrl?: string;
  email?: string;
}

export interface Workout {
  id: string;
  title: string;
  date: string;
  description: string;
  targetGroups: EventGroup[];
  completedBy: string[]; // List of Athlete IDs
  aiGenerated?: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO Date string
  type: 'Practice' | 'Meet' | 'Meeting' | 'Other';
  location?: string;
}

export interface AppState {
  athletes: Athlete[];
  workouts: Workout[];
  calendar: CalendarEvent[];
  currentUserRole: 'HEAD_COACH' | 'ASSISTANT';
}

export const INITIAL_STATE: AppState = {
  athletes: [],
  workouts: [],
  calendar: [],
  currentUserRole: 'HEAD_COACH'
};
