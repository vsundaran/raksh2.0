import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserPlus, 
  Search, 
  Scan, 
  MapPin, 
  Bell, 
  BarChart3, 
  Settings, 
  ShieldCheck,
  Menu,
  X,
  Plus
} from 'lucide-react';
import { useRaksha } from '../hooks/useRaksha';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarLink = ({ to, icon: Icon, children, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => `
      flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
      ${isActive 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
        : 'text-slate-600 hover:bg-slate-100 hover:text-blue-600'}
    `}
  >
    <Icon size={20} />
    <span className="font-medium text-sm">{children}</span>
  </NavLink>
);

const Sidebar = ({ isOpen, onClose }) => {
  const { userRole, logout } = useRaksha();
  
  const allLinks = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['officer', 'public'] },
    { to: '/database', icon: Search, label: 'Search Database', roles: ['officer', 'public'] },
    { to: '/report', icon: UserPlus, label: 'Report Missing', roles: ['officer'] },
    { to: '/scan', icon: Scan, label: 'Scan & Match', roles: ['officer', 'public'] },
    { to: '/sighting', icon: MapPin, label: 'Report Sighting', roles: ['officer', 'public'] },
    { to: '/alerts', icon: Bell, label: 'Alerts Console', roles: ['officer'] },
    { to: '/analytics', icon: BarChart3, label: 'Analytics', roles: ['officer'] },
    { to: '/admin', icon: Settings, label: 'Admin Panel', roles: ['officer'] },
    { to: '/privacy', icon: ShieldCheck, label: 'Privacy', roles: ['officer', 'public'] },
  ];

  const links = allLinks.filter(link => link.roles.includes(userRole));

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <aside className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-slate-200
        transition-transform duration-300 transform lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6">
            <div className="flex items-center gap-3 text-blue-600">
              <div className="p-2 bg-blue-600 text-white rounded-lg">
                <ShieldCheck size={24} />
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">Raksha</h1>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            {links.map((link) => (
              <SidebarLink 
                key={link.to} 
                to={link.to} 
                icon={link.icon}
                onClick={onClose}
              >
                {link.label}
              </SidebarLink>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100 space-y-2">
            {userRole === 'officer' && (
              <div className="bg-slate-50 p-4 rounded-xl mb-4">
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-2">Quick Action</p>
                <SidebarLink to="/report" icon={Plus} onClick={onClose}>New Case</SidebarLink>
              </div>
            )}
            <button 
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200"
            >
              <X size={20} />
              <span className="font-medium text-sm">Switch Role / Exit</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

const Navbar = ({ onOpenSidebar, userRole }) => (
  <header className="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200 z-30">
    <div className="flex items-center justify-between h-full px-4 lg:px-8">
      <button 
        onClick={onOpenSidebar}
        className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg lg:hidden"
      >
        <Menu size={24} />
      </button>

      <div className="flex-1 lg:flex hidden">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search cases, reports..."
            className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-900">
              {userRole === 'officer' ? 'Officer John Doe' : 'Public Citizen'}
            </p>
            <p className="text-xs text-slate-500 text-right uppercase tracking-widest font-bold">
              {userRole === 'officer' ? 'Authorized' : 'Public Mode'}
            </p>
          </div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border ${
            userRole === 'officer' ? 'bg-blue-100 text-blue-600 border-blue-200' : 'bg-slate-100 text-slate-600 border-slate-200'
          }`}>
            {userRole === 'officer' ? 'JD' : 'PC'}
          </div>
        </div>
      </div>
    </div>
  </header>
);

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { userRole } = useRaksha();

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <Navbar onOpenSidebar={() => setIsSidebarOpen(true)} userRole={userRole} />
      
      <main className="pt-24 pb-12 lg:ml-64 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
