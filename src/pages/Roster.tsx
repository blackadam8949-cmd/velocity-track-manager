import React, { useState } from 'react';
import { useAppState } from '../App';
import { Athlete, EventGroup } from '../types';
import { Plus, Search, Filter, Trash2, Edit2, Check } from 'lucide-react';

export const Roster: React.FC = () => {
  const { state, dispatch } = useAppState();
  const [filterGroup, setFilterGroup] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Athlete>>({
    firstName: '',
    lastName: '',
    groups: [],
    rank: 2,
    avatarUrl: `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`
  });

  const filteredAthletes = state.athletes.filter(athlete => {
    const matchesGroup = filterGroup === 'ALL' || athlete.groups.includes(filterGroup as EventGroup);
    const matchesSearch = (athlete.firstName + ' ' + athlete.lastName).toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  const handleSave = () => {
    if (!formData.firstName || !formData.lastName) return;

    if (editingId) {
      // Edit
      const updated = { ...state.athletes.find(a => a.id === editingId)!, ...formData } as Athlete;
      dispatch({ type: 'UPDATE_ATHLETE', payload: updated });
    } else {
      // Create
      const newAthlete: Athlete = {
        id: Math.random().toString(36).substr(2, 9),
        firstName: formData.firstName!,
        lastName: formData.lastName!,
        groups: formData.groups || [],
        rank: formData.rank || 2,
        stats: [],
        avatarUrl: formData.avatarUrl || 'https://picsum.photos/200/200'
      };
      dispatch({ type: 'ADD_ATHLETE', payload: newAthlete });
    }
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({
      firstName: '',
      lastName: '',
      groups: [],
      rank: 2,
      avatarUrl: `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`
    });
  };

  const openEdit = (athlete: Athlete) => {
    setEditingId(athlete.id);
    setFormData({ ...athlete });
    setIsModalOpen(true);
  };

  const deleteAthlete = (id: string) => {
    if(confirm('Remove athlete from roster?')) {
      dispatch({ type: 'DELETE_ATHLETE', payload: id });
    }
  };

  const toggleGroupSelection = (group: EventGroup) => {
    const currentGroups = formData.groups || [];
    if (currentGroups.includes(group)) {
      setFormData({ ...formData, groups: currentGroups.filter(g => g !== group) });
    } else {
      setFormData({ ...formData, groups: [...currentGroups, group] });
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h2 className="text-4xl font-black italic uppercase text-velocity-green tracking-tighter">Team <span className="text-velocity-gold">Roster</span></h2>
          <p className="text-gray-500 font-medium uppercase tracking-widest mt-1">{filteredAthletes.length} Athletes Active</p>
        </div>
        {state.currentUserRole === 'HEAD_COACH' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="mt-4 md:mt-0 bg-velocity-green text-white px-8 py-3 uppercase font-black italic tracking-wider hover:bg-black transition-colors flex items-center gap-2 shadow-lg transform active:scale-95"
          >
            <Plus size={20} className="text-velocity-gold" /> Add Athlete
          </button>
        )}
      </header>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 shadow-sm border border-gray-100">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="SEARCH ATHLETES..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none font-bold uppercase text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-velocity-gold focus:outline-none"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          <Filter size={20} className="text-gray-400 shrink-0" />
          <button 
            onClick={() => setFilterGroup('ALL')}
            className={`px-4 py-2 uppercase text-xs font-bold whitespace-nowrap transition-all
              ${filterGroup === 'ALL' ? 'bg-velocity-green text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
          >
            All
          </button>
          {Object.values(EventGroup).map(group => (
            <button 
              key={group}
              onClick={() => setFilterGroup(group)}
              className={`px-4 py-2 uppercase text-xs font-bold whitespace-nowrap transition-all
                ${filterGroup === group ? 'bg-velocity-green text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAthletes.map(athlete => (
          <div key={athlete.id} className="bg-white group relative overflow-hidden border border-gray-200 hover:border-velocity-gold transition-all duration-300 shadow-sm hover:shadow-xl">
            <div className="h-2 bg-velocity-green w-full"></div>
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-gray-100 mb-4">
                  <img src={athlete.avatarUrl} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                {state.currentUserRole === 'HEAD_COACH' && (
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => openEdit(athlete)} className="p-2 text-gray-400 hover:text-velocity-green"><Edit2 size={16} /></button>
                    <button onClick={() => deleteAthlete(athlete.id)} className="p-2 text-gray-400 hover:text-red-600"><Trash2 size={16} /></button>
                  </div>
                )}
              </div>
              <h3 className="text-2xl font-black italic uppercase text-gray-900 leading-none mb-1">{athlete.firstName}</h3>
              <h3 className="text-2xl font-black italic uppercase text-gray-900 leading-none mb-4">{athlete.lastName}</h3>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {athlete.groups.map(g => (
                  <span key={g} className="text-xs font-bold uppercase bg-gray-100 text-gray-600 px-2 py-1 tracking-wider">{g}</span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-xs text-gray-400 uppercase font-bold">Rank</p>
                  <p className="text-xl font-black text-velocity-gold">{athlete.rank === 1 ? 'VAR' : 'JV'}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400 uppercase font-bold">Stats</p>
                  <p className="text-xl font-black text-gray-800">{athlete.stats.length}</p>
                </div>
              </div>
            </div>
            {/* Decorative background element */}
            <div className="absolute -bottom-4 -right-4 text-9xl font-black italic text-gray-50 opacity-50 select-none z-0 pointer-events-none">
              {athlete.lastName.charAt(0)}
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-lg shadow-2xl animate-fade-in relative">
            <div className="bg-velocity-green p-6 text-white flex justify-between items-center">
              <h3 className="text-2xl font-black italic uppercase">{editingId ? 'Edit Athlete' : 'New Athlete'}</h3>
              <button onClick={closeModal}><X size={24} className="hover:text-velocity-gold" /></button>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-500">First Name</label>
                  <input 
                    className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-velocity-green focus:ring-0 font-bold uppercase"
                    value={formData.firstName}
                    onChange={e => setFormData({...formData, firstName: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-500">Last Name</label>
                  <input 
                    className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-velocity-green focus:ring-0 font-bold uppercase"
                    value={formData.lastName}
                    onChange={e => setFormData({...formData, lastName: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-gray-500">Event Groups</label>
                <div className="flex flex-wrap gap-2">
                  {Object.values(EventGroup).map(group => (
                    <button
                      key={group}
                      onClick={() => toggleGroupSelection(group)}
                      className={`px-3 py-1 text-sm uppercase font-bold border transition-colors
                        ${formData.groups?.includes(group) 
                          ? 'bg-velocity-gold border-velocity-gold text-velocity-green' 
                          : 'bg-white border-gray-300 text-gray-400 hover:border-velocity-green'}`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-500">Rank (1=Varsity, 2=JV)</label>
                  <select 
                    className="w-full p-3 bg-gray-50 border border-gray-200 focus:border-velocity-green font-bold uppercase"
                    value={formData.rank}
                    onChange={e => setFormData({...formData, rank: Number(e.target.value)})}
                  >
                    <option value={1}>Varsity</option>
                    <option value={2}>Junior Varsity</option>
                    <option value={3}>Freshman</option>
                  </select>
              </div>

              <button 
                onClick={handleSave}
                className="w-full py-4 bg-black text-white font-black italic uppercase text-lg hover:bg-velocity-green transition-colors tracking-widest"
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper for modal close button
const X = ({size, className}: {size: number, className?: string}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);
