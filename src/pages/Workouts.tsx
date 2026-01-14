import React, { useState } from 'react';
import { useAppState } from '../App';
import { EventGroup, Workout } from '../types';
import { generateAiWorkout } from '../services/geminiService';
import { Sparkles, Save, Clock, Users, CheckCircle } from 'lucide-react';

export const Workouts: React.FC = () => {
  const { state, dispatch } = useAppState();
  const [selectedGroup, setSelectedGroup] = useState<EventGroup>(EventGroup.SPRINTS);
  const [focusArea, setFocusArea] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState('');
  const [viewMode, setViewMode] = useState<'CREATE' | 'LIST'>('LIST');

  // New workout state
  const [workoutTitle, setWorkoutTitle] = useState('');

  const handleAiGenerate = async () => {
    if (!focusArea) return;
    setIsGenerating(true);
    const result = await generateAiWorkout(selectedGroup, focusArea);
    setGeneratedContent(result);
    setIsGenerating(false);
  };

  const saveWorkout = () => {
    if (!workoutTitle || !generatedContent) return;
    
    const newWorkout: Workout = {
      id: Date.now().toString(),
      title: workoutTitle,
      date: new Date().toISOString().split('T')[0],
      description: generatedContent,
      targetGroups: [selectedGroup],
      completedBy: [],
      aiGenerated: true
    };

    dispatch({ type: 'ADD_WORKOUT', payload: newWorkout });
    setViewMode('LIST');
    setGeneratedContent('');
    setWorkoutTitle('');
    setFocusArea('');
  };

  const markComplete = (workoutId: string, athleteId: string) => {
    // In a real app, we'd update the completion list in state.
    // For this demo, just alert or visual toggle.
    alert(`Marked complete for athlete ${athleteId}`);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end">
        <div>
          <h2 className="text-4xl font-black italic uppercase text-velocity-green tracking-tighter">Training <span className="text-velocity-gold">Program</span></h2>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          <button 
            onClick={() => setViewMode('LIST')}
            className={`px-6 py-2 uppercase font-bold italic border-2 border-black transition-all ${viewMode === 'LIST' ? 'bg-black text-white' : 'hover:bg-black hover:text-white'}`}
          >
            History
          </button>
          {state.currentUserRole === 'HEAD_COACH' && (
            <button 
               onClick={() => setViewMode('CREATE')}
               className={`px-6 py-2 uppercase font-bold italic border-2 border-velocity-green transition-all ${viewMode === 'CREATE' ? 'bg-velocity-green text-white' : 'text-velocity-green hover:bg-velocity-green hover:text-white'}`}
            >
              Build New
            </button>
          )}
        </div>
      </header>

      {viewMode === 'CREATE' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
          {/* AI Control Panel */}
          <div className="lg:col-span-1 bg-velocity-green text-white p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-32 bg-velocity-gold opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center space-x-2 text-velocity-gold mb-6">
                <Sparkles className="animate-pulse" />
                <h3 className="font-black italic uppercase text-xl">AI Coach Assistant</h3>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Target Group</label>
                <select 
                  className="w-full bg-white/10 border border-white/20 p-3 text-white font-bold uppercase focus:outline-none focus:border-velocity-gold [&>option]:text-black"
                  value={selectedGroup}
                  onChange={(e) => setSelectedGroup(e.target.value as EventGroup)}
                >
                  {Object.values(EventGroup).map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Session Focus</label>
                <textarea 
                  className="w-full bg-white/10 border border-white/20 p-3 text-white font-bold h-32 focus:outline-none focus:border-velocity-gold placeholder-white/30"
                  placeholder="e.g., Explosive block starts, Max velocity mechanics, Endurance recovery..."
                  value={focusArea}
                  onChange={(e) => setFocusArea(e.target.value)}
                />
              </div>

              <button 
                onClick={handleAiGenerate}
                disabled={isGenerating || !focusArea}
                className="w-full py-4 bg-velocity-gold text-velocity-green font-black italic uppercase tracking-widest hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isGenerating ? 'Analyzing...' : 'Generate Plan'}
              </button>
            </div>
          </div>

          {/* Editor */}
          <div className="lg:col-span-2 bg-white p-8 shadow-sm border border-gray-100 flex flex-col h-full">
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase text-gray-400 mb-1">Workout Title</label>
              <input 
                type="text" 
                placeholder="ENTER TITLE..." 
                className="w-full text-3xl font-black italic uppercase text-gray-900 border-b-2 border-gray-200 focus:border-velocity-green focus:outline-none pb-2 placeholder-gray-300"
                value={workoutTitle}
                onChange={(e) => setWorkoutTitle(e.target.value)}
              />
            </div>
            
            <div className="flex-1 bg-gray-50 border border-gray-200 p-4 relative">
              <textarea 
                className="w-full h-full bg-transparent border-none resize-none focus:ring-0 font-mono text-sm text-gray-700 whitespace-pre-wrap"
                placeholder="Workout details will appear here..."
                value={generatedContent}
                onChange={(e) => setGeneratedContent(e.target.value)}
              />
              {!generatedContent && !isGenerating && (
                <div className="absolute inset-0 flex items-center justify-center text-gray-300 font-black italic uppercase text-4xl pointer-events-none">
                  Waiting for Input
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-end">
              <button 
                onClick={saveWorkout}
                disabled={!workoutTitle || !generatedContent}
                className="px-8 py-3 bg-black text-white font-black italic uppercase tracking-wider flex items-center space-x-2 hover:bg-velocity-green transition-colors disabled:opacity-50"
              >
                <Save size={18} />
                <span>Save to Schedule</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'LIST' && (
        <div className="space-y-4">
          {state.workouts.length === 0 ? (
            <div className="p-12 text-center bg-gray-100 border-2 border-dashed border-gray-300">
              <p className="text-gray-400 font-bold uppercase">No workouts recorded yet.</p>
            </div>
          ) : (
            state.workouts.map(workout => (
              <div key={workout.id} className="bg-white border-l-4 border-velocity-green p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-black italic uppercase text-gray-900">{workout.title}</h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="flex items-center text-xs font-bold text-gray-500 uppercase">
                        <Clock size={14} className="mr-1" /> {workout.date}
                      </span>
                      <span className="flex items-center text-xs font-bold text-gray-500 uppercase">
                        <Users size={14} className="mr-1" /> {workout.targetGroups.join(', ')}
                      </span>
                      {workout.aiGenerated && (
                        <span className="text-xs font-bold text-velocity-gold uppercase border border-velocity-gold px-2 py-0.5 rounded-full">
                          AI Generated
                        </span>
                      )}
                    </div>
                  </div>
                  <button className="mt-4 md:mt-0 text-xs font-bold uppercase tracking-widest text-velocity-green hover:underline">
                    View Completion Stats
                  </button>
                </div>
                <div className="bg-gray-50 p-4 font-mono text-sm text-gray-700 border-t border-gray-100 whitespace-pre-wrap">
                  {workout.description}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
