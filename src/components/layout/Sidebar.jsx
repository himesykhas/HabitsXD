import { Link, NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Table2, CalendarDays, CheckCircle2, Settings2 } from 'lucide-react';
import { useStore } from '../../stores/useStore.js';

const links = [
  { to: '/', label: 'Home', icon: LayoutDashboard },
  { to: '/search', label: 'Search', icon: FileText },
  { to: '/document/landing', label: 'Document', icon: FileText },
  { to: '/database', label: 'Database', icon: Table2 },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/tasks', label: 'Tasks', icon: CheckCircle2 },
  { to: '/settings', label: 'Settings', icon: Settings2 }
];

function Sidebar({ open }) {
  const toggleSidebar = useStore((state) => state.toggleSidebar);

  return (
    <aside className={`fixed inset-y-0 left-0 z-20 w-72 border-r border-white/10 bg-[#12121C]/95 px-4 py-6 backdrop-blur-xl transition-transform duration-300 ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
      <div className="mb-8 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold text-white">
          HabitsXD
        </Link>
        <button onClick={toggleSidebar} className="rounded-2xl bg-white/5 p-2 text-white transition hover:bg-white/10 md:hidden">
          ×
        </button>
      </div>
      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm transition ${
                isActive ? 'bg-[#1F1F2B] text-white shadow-soft' : 'text-textSecondary hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
