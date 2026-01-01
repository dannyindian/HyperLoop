
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './store';
import { 
  LayoutDashboard, 
  Package, 
  PlusCircle, 
  FileText, 
  Truck, 
  Users, 
  Bot, 
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Info,
  Trash2,
  ListOrdered,
  Bell,
  Search as SearchIcon,
  Wifi,
  WifiOff,
  Database,
  Layers
} from 'lucide-react';

import Dashboard from './pages/Dashboard';
import ProductCatalog from './pages/ProductCatalog';
import Orders from './pages/Orders';
import AllOrders from './pages/AllOrders';
import InvoiceGenerator from './pages/Invoices';
import SupplierManagement from './pages/Suppliers';
import EmployeeManagement from './pages/Employees';
import AIBotPage from './pages/AIBot';
import RecycleBinPage from './pages/RecycleBin';
import SettingsPage from './pages/Settings';
import AboutUsPage from './pages/AboutUs';
import Login from './pages/Login';
import DynamicModules from './pages/DynamicModules';
import DynamicModuleView from './pages/DynamicModuleView';

export const UTIILogo = ({ expanded = true, className = "w-10 h-10" }: { expanded?: boolean, className?: string }) => (
  <div className="flex items-center gap-3 overflow-hidden">
    <div className={`${className} bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-xl shadow-slate-900/10 shrink-0 transition-transform duration-500 ${!expanded ? 'scale-90' : ''}`}>
      <svg viewBox="0 0 100 100" className="w-6 h-6 fill-none stroke-white" strokeWidth="12" strokeLinecap="round">
        <path d="M30 30 L70 70 M70 30 L30 70" />
      </svg>
    </div>
    <div className={`flex flex-col transition-all duration-500 ease-in-out ${expanded ? 'opacity-100 translate-x-0 w-auto' : 'opacity-0 -translate-x-10 w-0'}`}>
      <h1 className="font-black text-slate-100 leading-none tracking-tight whitespace-nowrap">HYPER Loop</h1>
    </div>
  </div>
);

const SidebarItem: React.FC<{ to: string, icon: any, label: string, active: boolean, expanded: boolean, badge?: number }> = ({ to, icon: Icon, label, active, expanded, badge }) => (
  <Link
    to={to}
    className={`relative flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 group ${
      active 
        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-900/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    } ${!expanded ? 'justify-center px-0 w-12 mx-auto' : ''}`}
  >
    {active && expanded && (
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-white rounded-r-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
    )}
    <Icon size={22} className={`shrink-0 transition-transform ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
    
    <span className={`font-bold whitespace-nowrap overflow-hidden transition-all duration-500 ease-in-out ${expanded ? 'opacity-100 w-auto ml-2' : 'opacity-0 w-0 ml-0'}`}>
      {label}
    </span>
    
    {badge !== undefined && expanded && (
      <span className="ml-auto bg-indigo-500/20 text-indigo-300 text-[10px] font-black px-2 py-0.5 rounded-full">{badge}</span>
    )}
    
    {!expanded && (
      <div className="absolute left-full ml-6 px-3 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all z-[100] whitespace-nowrap shadow-2xl border border-slate-800 translate-x-2 group-hover:translate-x-0">
        {label}
      </div>
    )}
  </Link>
);

const RequireAuth = ({ children }: { children?: React.ReactNode }) => {
  const { isAuthenticated, loading } = useApp();
  if (loading) return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
      <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="font-black text-slate-400 uppercase tracking-widest text-xs">Syncing Enterprise Hub...</p>
    </div>
  );
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const MainLayout = ({ children }: { children?: React.ReactNode }) => {
  const { logout, moduleDefinitions } = useApp();
  const [expanded, setExpanded] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const location = useLocation();

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const coreNavItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/products', icon: Package, label: 'Product Catalog' },
    { to: '/orders', icon: PlusCircle, label: 'Add Order' },
    { to: '/all-orders', icon: ListOrdered, label: 'All Orders' },
    { to: '/invoices', icon: FileText, label: 'Invoice Generator' },
    { to: '/suppliers', icon: Truck, label: 'Suppliers' },
    { to: '/employees', icon: Users, label: 'Employees' },
    { to: '/ai-bot', icon: Bot, label: 'AI Bot' },
  ];

  const adminNavItems = [
    { to: '/dynamic-modules', icon: Layers, label: 'Data Modules' },
    { to: '/recycle-bin', icon: Trash2, label: 'Recycle Bin' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  const pageTitle = [...coreNavItems, ...adminNavItems].find(item => item.to === location.pathname)?.label || 
                   moduleDefinitions.find(m => `/modules/${m.name}` === location.pathname)?.label || 
                   'Overview';

  const toggleSidebar = () => {
    if (window.innerWidth < 1024) {
      setMobileMenuOpen(!mobileMenuOpen);
    } else {
      setExpanded(!expanded);
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900 font-sans overflow-hidden">
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-500 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={() => setMobileMenuOpen(false)}
      ></div>

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-[70] bg-slate-900 border-r border-slate-800 transition-all duration-500 ease-in-out shadow-2xl lg:shadow-none
        ${expanded ? 'w-72' : 'w-20'} 
        ${mobileMenuOpen ? 'translate-x-0 w-72' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="h-full flex flex-col p-4 overflow-hidden">
          <div className={`flex items-center mb-10 mt-2 transition-all duration-500 ${expanded || mobileMenuOpen ? 'px-2' : 'justify-center'}`}>
            <UTIILogo expanded={expanded || mobileMenuOpen} />
          </div>

          <nav className="flex-1 space-y-1.5 overflow-y-auto no-scrollbar px-1 pb-10">
            {coreNavItems.map((item) => (
              <SidebarItem 
                key={item.to} 
                {...item} 
                active={location.pathname === item.to} 
                expanded={expanded || mobileMenuOpen} 
              />
            ))}

            {moduleDefinitions.length > 0 && (
              <div className="pt-6 pb-2">
                <p className={`text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 mb-2 transition-all duration-500 ${expanded || mobileMenuOpen ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>Custom Data</p>
                {moduleDefinitions.map((def) => (
                  <SidebarItem 
                    key={def.id} 
                    to={`/modules/${def.name}`} 
                    icon={Database} 
                    label={def.label} 
                    active={location.pathname === `/modules/${def.name}`} 
                    expanded={expanded || mobileMenuOpen} 
                  />
                ))}
              </div>
            )}

            <div className="pt-6">
              <p className={`text-[10px] font-black text-slate-500 uppercase tracking-widest px-4 mb-2 transition-all duration-500 ${expanded || mobileMenuOpen ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>Admin Tools</p>
              {adminNavItems.map((item) => (
                <SidebarItem 
                  key={item.to} 
                  {...item} 
                  active={location.pathname === item.to} 
                  expanded={expanded || mobileMenuOpen} 
                />
              ))}
            </div>
          </nav>

          <div className="pt-4 border-t border-slate-800 mt-auto px-1">
            <button 
              onClick={logout} 
              className={`w-full flex items-center gap-3 px-4 py-3.5 text-red-400 hover:bg-red-500/10 rounded-xl transition-all group ${!(expanded || mobileMenuOpen) && 'justify-center px-0 w-12 mx-auto'}`}
            >
              <LogOut size={22} className="group-hover:translate-x-1 transition-transform" />
              <span className={`font-bold transition-all duration-500 ${expanded || mobileMenuOpen ? 'opacity-100 w-auto ml-2' : 'opacity-0 w-0 h-0 overflow-hidden'}`}>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-6 lg:px-10 no-print sticky top-0 z-40 backdrop-blur-md bg-white/80">
          <div className="flex items-center gap-6">
            <button 
              className="p-2.5 hover:bg-slate-100 rounded-xl transition-all text-slate-500 active:scale-90 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20" 
              onClick={toggleSidebar}
              aria-label="Toggle Sidebar"
            >
              <Menu size={24} />
            </button>
            <div className="hidden sm:block">
              <h2 className="text-xl font-black text-slate-900 tracking-tight">{pageTitle}</h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">X HYPER Loop</span>
                <ChevronRight size={10} className="text-slate-300" />
                <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{location.pathname === '/' ? 'Home' : location.pathname.substring(1).replace('/', ' > ')}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest transition-all ${isOnline ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100 animate-pulse'}`}>
              {isOnline ? <Wifi size={14} /> : <WifiOff size={14} />}
              {isOnline ? 'Cloud Synced' : 'Offline Mode'}
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-2xl border border-slate-200 text-slate-400 focus-within:border-indigo-500 transition-all">
              <SearchIcon size={18} />
              <input type="text" placeholder="Global search..." className="bg-transparent border-none outline-none text-sm font-bold text-slate-900 w-48" />
            </div>
            <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors active:scale-95">
              <Bell size={22} />
              <div className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="hidden lg:block text-right">
                <p className="text-xs font-black text-slate-900 leading-none">Admin Panel</p>
                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">Enterprise Mode</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-200">A</div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-10 bg-[#f8fafc] custom-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
};

const App = () => (
  <AppProvider>
    <HashRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<RequireAuth><MainLayout><Dashboard /></MainLayout></RequireAuth>} />
        <Route path="/products" element={<RequireAuth><MainLayout><ProductCatalog /></MainLayout></RequireAuth>} />
        <Route path="/orders" element={<RequireAuth><MainLayout><Orders /></MainLayout></RequireAuth>} />
        <Route path="/all-orders" element={<RequireAuth><MainLayout><AllOrders /></MainLayout></RequireAuth>} />
        <Route path="/invoices" element={<RequireAuth><MainLayout><InvoiceGenerator /></MainLayout></RequireAuth>} />
        <Route path="/suppliers" element={<RequireAuth><MainLayout><SupplierManagement /></MainLayout></RequireAuth>} />
        <Route path="/employees" element={<RequireAuth><MainLayout><EmployeeManagement /></MainLayout></RequireAuth>} />
        <Route path="/ai-bot" element={<RequireAuth><MainLayout><AIBotPage /></MainLayout></RequireAuth>} />
        <Route path="/dynamic-modules" element={<RequireAuth><MainLayout><DynamicModules /></MainLayout></RequireAuth>} />
        <Route path="/modules/:moduleName" element={<RequireAuth><MainLayout><DynamicModuleView /></MainLayout></RequireAuth>} />
        <Route path="/recycle-bin" element={<RequireAuth><MainLayout><RecycleBinPage /></MainLayout></RequireAuth>} />
        <Route path="/settings" element={<RequireAuth><MainLayout><SettingsPage /></MainLayout></RequireAuth>} />
        <Route path="/about" element={<RequireAuth><MainLayout><AboutUsPage /></MainLayout></RequireAuth>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  </AppProvider>
);

export default App;
