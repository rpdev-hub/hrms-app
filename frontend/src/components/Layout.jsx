import { LayoutDashboard, Users, UserPlus, Settings, LogOut, Menu } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="flex bg-body min-h-screen">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="flex items-center gap-3 px-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-xl" style={{backgroundColor: 'var(--primary)'}}>
            H
          </div>
          <span className="text-xl font-bold tracking-tight">HRMS <span style={{color: 'var(--primary)'}}>Pro</span></span>
        </div>

        <nav className="flex-1">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/employees" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Users size={20} />
            <span>Employees</span>
          </NavLink>
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-100">
          <NavLink to="/settings" className="nav-link">
            <Settings size={20} />
            <span>Settings</span>
          </NavLink>
          <button className="nav-link w-full text-danger" style={{ color: 'var(--danger)' }}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content w-full">
        {/* Top Header */}
        <header className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold">Welcome back, Admin</h2>
            <p className="text-muted text-sm">Here's what's happening with your team today.</p>
          </div>
          
          <div className="flex items-center gap-4">
             <button className="btn btn-secondary btn-icon">
                <Settings size={20} />
             </button>
             <div className="flex items-center gap-3 pl-4 border-l">
                <div className="text-right hidden md:block">
                    <div className="font-semibold text-sm">Renji P.</div>
                    <div className="text-xs text-muted">HR Manager</div>
                </div>
                <div className="avatar">RP</div>
             </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="fade-in">
            <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
