import React from 'react';
import { useAppState } from '../App';
import { Trophy, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { EventGroup } from '../types';

export const Dashboard: React.FC = () => {
  const { state } = useAppState();

  const nextEvent = state.calendar
    .filter(e => new Date(e.date) >= new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

  const recentStats = state.athletes.flatMap(a => a.stats).length;
  const activeAthletes = state.athletes.length;
  
  // Calculate mock "Team Readiness"
  const readiness = Math.min(100, Math.round((recentStats * 5 + activeAthletes * 2) / 2));

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-velocity-green pb-4">
        <div>
          <h2 className="text-4xl md:text-6xl font-black italic uppercase text-velocity-green tracking-tighter">
            Team <span className="text-stroke-gold text-transparent bg-clip-text bg-gradient-to-r from-velocity-green to-black">Overview</span>
          </h2>
          <p className="text-gray-500 font-medium uppercase tracking-widest mt-2">Season 2024 • Varsity Track & Field</p>
        </div>
        <div className="mt-4 md:mt-0 bg-velocity-green text-velocity-gold px-6 py-2 transform -skew-x-12 font-bold uppercase shadow-lg">
           Head Coach View
        </div>
      </header>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 border-l-4 border-velocity-gold shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold uppercase text-gray-400 tracking-wider">Roster Size</h3>
            <Trophy className="text-velocity-green" size={24} />
          </div>
          <p className="text-5xl font-black italic text-velocity-green">{activeAthletes}</p>
          <p className="text-xs text-gray-500 mt-2">Active Athletes</p>
        </div>

        <div className="bg-white p-6 border-l-4 border-velocity-green shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold uppercase text-gray-400 tracking-wider">Next Event</h3>
            <Calendar className="text-velocity-gold" size={24} />
          </div>
          <p className="text-xl font-bold text-gray-800 leading-tight">
            {nextEvent ? nextEvent.title : 'No Events'}
          </p>
          <p className="text-xs text-velocity-green font-bold uppercase mt-2">
            {nextEvent ? new Date(nextEvent.date).toLocaleDateString() : '--'}
          </p>
        </div>

        <div className="bg-white p-6 border-l-4 border-black shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold uppercase text-gray-400 tracking-wider">Stats Logged</h3>
            <TrendingUp className="text-gray-800" size={24} />
          </div>
          <p className="text-5xl font-black italic text-gray-800">{recentStats}</p>
          <p className="text-xs text-gray-500 mt-2">Performance Records</p>
        </div>

        <div className="bg-velocity-green p-6 text-white shadow-lg">
           <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold uppercase text-velocity-gold tracking-wider">Team Readiness</h3>
            <AlertCircle className="text-white" size={24} />
          </div>
           <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-velocity-green bg-velocity-gold">
                  {readiness}% Ready
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-white/20">
              <div style={{ width: `${readiness}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-velocity-gold"></div>
            </div>
            <p className="text-xs opacity-70">Based on workout completion</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Performers */}
        <div className="bg-white p-6 shadow-sm border border-gray-100">
          <h3 className="text-2xl font-black italic uppercase text-velocity-green mb-6 flex items-center">
            <span className="w-2 h-8 bg-velocity-gold mr-3 block transform -skew-x-12"></span>
            Recent Top Marks
          </h3>
          <div className="space-y-4">
             {state.athletes
              .filter(a => a.stats.length > 0)
              .slice(0, 5)
              .map(athlete => {
                const latestStat = athlete.stats[athlete.stats.length - 1];
                return (
                  <div key={athlete.id} className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors border-l-2 border-transparent hover:border-velocity-green">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden border-2 border-white shadow-sm">
                         <img src={athlete.avatarUrl} alt={athlete.firstName} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 uppercase">{athlete.firstName} {athlete.lastName}</p>
                        <p className="text-xs text-gray-500">{latestStat.eventName} • {latestStat.type}</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className="text-2xl font-black italic text-velocity-green">{latestStat.value}</span>
                       <p className="text-xs text-gray-400 font-bold">{latestStat.date}</p>
                    </div>
                  </div>
                )
              })}
              {state.athletes.filter(a => a.stats.length > 0).length === 0 && (
                <p className="text-gray-400 italic">No stats recorded yet.</p>
              )}
          </div>
        </div>

        {/* Group Distribution */}
        <div className="bg-white p-6 shadow-sm border border-gray-100">
           <h3 className="text-2xl font-black italic uppercase text-velocity-green mb-6 flex items-center">
            <span className="w-2 h-8 bg-black mr-3 block transform -skew-x-12"></span>
            Event Groups
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {Object.values(EventGroup).map(group => {
              const count = state.athletes.filter(a => a.groups.includes(group)).length;
              return (
                <div key={group} className="flex flex-col justify-center items-center p-6 border border-gray-200 hover:border-velocity-gold transition-colors group cursor-default">
                  <span className="text-4xl font-black text-gray-200 group-hover:text-velocity-green transition-colors">{count}</span>
                  <span className="uppercase text-sm font-bold tracking-widest text-gray-600">{group}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
