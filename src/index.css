import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Users, 
  CalendarDays, 
  Dumbbell, 
  LayoutDashboard, 
  Menu, 
  X,
  ShieldAlert
} from 'lucide-react';
import { useAppState } from '../App';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const { state, dispatch } = useAppState();

  const toggleRole = () => {
    dispatch({ 
      type: 'SET_ROLE', 
      payload: state.currentUserRole === 'HEAD_COACH' ? 'ASSISTANT' : 'HEAD_COACH' 
    });
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Roster', path: '/roster', icon: Users },
    { name: 'Workouts', path: '/workouts', icon: Dumbbell },
    { name: 'Calendar', path: '/calendar', icon: CalendarDays },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col md:flex-row">
      {/* Sidebar (Desktop) */}
      <aside className="hidden md:flex flex-col w-64 bg-velocity-green text-white fixed h-full z-20 shadow-2xl">
        <div className="p-6 border-b border-velocity-gold/20 flex items-center justify-center">
          <h1 className="text-3xl font-black italic tracking-tighter text-white">
            VELOCITY<span className="text-velocity-gold">TRACK</span>
          </h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-none transform transition-all duration-200 clip-path-slant
                  ${isActive 
                    ? 'bg-velocity-gold text-velocity-green font-bold shadow-lg translate-x-1' 
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
              >
                <Icon size={20} className={isActive ? 'stroke-[3px]' : ''} />
                <span className="uppercase tracking-widest text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-velocity-gold/20 bg-black/20">
          <div className="flex flex-col gap-2">
            <div className="flex items-center space-x-2 text-xs text-velocity-gold uppercase tracking-wider mb-2">
              <ShieldAlert size={14} />
              <span>Permission Level</span>
            </div>
            <button 
              onClick={toggleRole}
              className="text-xs w-full py-2 border border-white/30 text-white hover:bg-white/10 uppercase tracking-widest transition-colors"
            >
              Current: {state.currentUserRole.replace('_', ' ')}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden bg-velocity-green text-white p-4 flex justify-between items-center sticky top-0 z-30 shadow-md">
        <h1 className="text-2xl font-black italic tracking-tighter">
          VELOCITY<span className="text-velocity-gold">TRACK</span>
        </h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-velocity-green z-40 pt-20 px-6 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center space-x-4 py-4 border-b border-white/10 text-white text-xl font-bold italic uppercase"
            >
              <item.icon size={24} className="text-velocity-gold" />
              <span>{item.name}</span>
            </Link>
          ))}
          <button 
            onClick={() => { toggleRole(); setIsMobileMenuOpen(false); }}
            className="w-full py-4 mt-8 text-center border border-velocity-gold text-velocity-gold uppercase tracking-widest font-bold"
          >
            Switch Role: {state.currentUserRole.replace('_', ' ')}
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-4 md:p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
};
