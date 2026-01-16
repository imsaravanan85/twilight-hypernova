import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, History, Users, LogOut, CheckCircle } from 'lucide-react';

const Layout = () => {
  // Mock user for layout preview - will replace with Context later
  const user = { name: 'Demo User', role: 'admin' }; 
  const navigate = useNavigate();

  const handleLogout = () => {
    // TODO: Implement logout
    navigate('/login');
  };

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-5 px-5 py-3 rounded-xl transition-all duration-200 ${
      isActive 
        ? 'bg-[var(--accent-primary)] text-white shadow-lg shadow-indigo-500/20' 
        : 'text-[var(--text-secondary)] hover:bg-[var(--glass-bg)] hover:text-white'
    }`;

  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)]">
      {/* Sidebar - Glassmorphism */}
      <aside className="w-72 p-4 hidden md:block">
        <div className="h-full glass-panel flex flex-col p-6">
          <div className="mb-10 flex items-center gap-3 px-2">
            <div className="p-2 bg-[var(--accent-primary)] rounded-lg">
              <CheckCircle size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Attend<span className="text-[var(--accent-primary)]">Pro</span>
            </h1>
          </div>

          <nav className="flex-1 space-y-2">
            <NavLink to="/" end className={navItemClass}>
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </NavLink>
            
            <NavLink to="/history" className={navItemClass}>
              <History size={20} />
              <span>History</span>
            </NavLink>

            {/* Admin Only Link */}
            {user.role === 'admin' && (
              <NavLink to="/admin" className={navItemClass}>
                <Users size={20} />
                <span>Team Members</span>
              </NavLink>
            )}
          </nav>

          <div className="mt-auto pt-6 border-t border-[var(--glass-border)]">
            <div className="flex items-center justify-between mb-4 px-2">
              <div>
                <p className="text-sm font-medium text-white">{user.name}</p>
                <p className="text-xs text-[var(--text-secondary)] capitalize">{user.role}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-colors text-sm font-medium"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
        <div className="max-w-7xl mx-auto animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
