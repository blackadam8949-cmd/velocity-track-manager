import React from 'react';
import { useAppState } from '../App';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

export const CalendarPage: React.FC = () => {
  const { state } = useAppState();
  const [currentDate, setCurrentDate] = React.useState(new Date());

  const days = eachDayOfInterval({
    start: startOfMonth(currentDate),
    end: endOfMonth(currentDate),
  });

  const eventsForDay = (day: Date) => {
    return state.calendar.filter(e => isSameDay(new Date(e.date), day));
  };

  const workoutsForDay = (day: Date) => {
    return state.workouts.filter(w => isSameDay(new Date(w.date), day));
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  return (
    <div className="space-y-8 h-full flex flex-col">
      <header className="flex justify-between items-center">
        <h2 className="text-4xl font-black italic uppercase text-velocity-green tracking-tighter">
          Team <span className="text-velocity-gold">Schedule</span>
        </h2>
        <div className="flex items-center space-x-4">
          <button onClick={prevMonth} className="p-2 hover:bg-gray-200 rounded-full transition-colors"><ChevronLeft /></button>
          <span className="text-xl font-bold uppercase w-48 text-center">{format(currentDate, 'MMMM yyyy')}</span>
          <button onClick={nextMonth} className="p-2 hover:bg-gray-200 rounded-full transition-colors"><ChevronRight /></button>
        </div>
      </header>

      <div className="flex-1 bg-white shadow-lg border border-gray-200">
        <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="py-3 text-center text-xs font-black uppercase tracking-widest text-gray-400">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 auto-rows-fr h-[600px]">
          {days.map((day, idx) => {
            const events = eventsForDay(day);
            const workouts = workoutsForDay(day);
            const isToday = isSameDay(day, new Date());
            
            return (
              <div 
                key={day.toISOString()} 
                className={`border-b border-r border-gray-100 p-2 overflow-y-auto transition-colors hover:bg-gray-50
                  ${!isSameMonth(day, currentDate) ? 'bg-gray-50/50' : ''}
                  ${idx % 7 === 0 ? 'border-l' : ''}
                `}
              >
                <div className={`text-sm font-bold mb-2 flex justify-between items-center ${isToday ? 'text-velocity-green' : 'text-gray-400'}`}>
                  <span className={isToday ? 'bg-velocity-green text-white w-6 h-6 flex items-center justify-center rounded-full' : ''}>
                    {format(day, 'd')}
                  </span>
                </div>
                
                <div className="space-y-1">
                  {events.map(e => (
                    <div key={e.id} className={`text-[10px] font-bold uppercase p-1 truncate border-l-2
                      ${e.type === 'Meet' ? 'bg-velocity-gold/20 border-velocity-gold text-yellow-900' : 'bg-blue-50 border-blue-400 text-blue-900'}
                    `}>
                      {e.title}
                      {e.location && <div className="flex items-center opacity-70 mt-0.5"><MapPin size={8} className="mr-0.5"/>{e.location}</div>}
                    </div>
                  ))}
                  
                  {workouts.map(w => (
                    <div key={w.id} className="text-[10px] font-bold uppercase p-1 truncate border-l-2 bg-gray-100 border-gray-400 text-gray-700">
                       🏋️ {w.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
