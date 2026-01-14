import { Athlete, EventGroup, Workout, CalendarEvent } from '../types';

export const MOCK_ATHLETES: Athlete[] = [
  {
    id: '1',
    firstName: 'Jordan',
    lastName: 'Miller',
    groups: [EventGroup.SPRINTS, EventGroup.RELAYS],
    rank: 1,
    avatarUrl: 'https://picsum.photos/200/200?random=1',
    stats: [
      { id: 's1', date: '2023-10-15', eventName: '100m', value: '10.8s', type: 'Meet' },
      { id: 's2', date: '2023-10-20', eventName: '200m', value: '22.1s', type: 'Practice' }
    ]
  },
  {
    id: '2',
    firstName: 'Sarah',
    lastName: 'Jenkins',
    groups: [EventGroup.DISTANCE],
    rank: 1,
    avatarUrl: 'https://picsum.photos/200/200?random=2',
    stats: [
      { id: 's3', date: '2023-10-18', eventName: '1600m', value: '5:12', type: 'Meet' }
    ]
  },
  {
    id: '3',
    firstName: 'Trey',
    lastName: 'Davidson',
    groups: [EventGroup.JUMPS],
    rank: 2,
    avatarUrl: 'https://picsum.photos/200/200?random=3',
    stats: []
  },
  {
    id: '4',
    firstName: 'Marcus',
    lastName: 'Tate',
    groups: [EventGroup.THROWS],
    rank: 1,
    avatarUrl: 'https://picsum.photos/200/200?random=4',
    stats: [
      { id: 's4', date: '2023-10-10', eventName: 'Shot Put', value: '45ft', type: 'Meet' }
    ]
  }
];

export const MOCK_WORKOUTS: Workout[] = [
  {
    id: 'w1',
    title: 'Explosive Starts',
    date: new Date().toISOString().split('T')[0],
    description: '1. Warmup 800m\n2. Dynamic Stretching\n3. 5x30m Block Starts (Full recovery)\n4. 3x150m build-ups.',
    targetGroups: [EventGroup.SPRINTS],
    completedBy: ['1'],
  },
  {
    id: 'w2',
    title: 'Threshold Run',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    description: '20 min tempo run at 85% HR.',
    targetGroups: [EventGroup.DISTANCE],
    completedBy: [],
  }
];

export const MOCK_CALENDAR: CalendarEvent[] = [
  {
    id: 'c1',
    title: 'City Championships',
    date: '2023-11-15',
    type: 'Meet',
    location: 'Central Stadium'
  },
  {
    id: 'c2',
    title: 'Daily Practice',
    date: new Date().toISOString().split('T')[0],
    type: 'Practice',
    location: 'School Track'
  },
  {
    id: 'c3',
    title: 'Coaches Meeting',
    date: new Date(Date.now() + 172800000).toISOString().split('T')[0],
    type: 'Meeting',
    location: 'Office'
  }
];
