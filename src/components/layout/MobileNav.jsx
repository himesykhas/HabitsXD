import { Link, useLocation } from 'react-router-dom';
import { Home, Search, PlusCircle, CalendarDays, Settings2 } from 'lucide-react';

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/search', icon: Search, label: 'Search' },
  { to: '/document/landing', icon: PlusCircle, label: 'New' },
  { to: '/calendar', icon: CalendarDays, label: 'Calendar' },
  { to: '/settings', icon: Settings2, label: 'Settings' }
];

function MobileNav() {
  const { pathname } = useLocation();

  return (
    <nav className="relative fixed inset-x-0 bottom-0 z-30 mx-auto flex max-w-3xl items-center justify-between rounded-t-[2rem] border-t border-white/10 bg-[#111118]/95 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 shadow-soft backdrop-blur-xl md:hidden">
      <div className="absolute left-1/2 top-2 h-1.5 w-16 -translate-x-1/2 rounded-full bg-white/10" />
      {navItems.map(({ to, icon: Icon, label }) => (
        <Link
          key={to}
          to={to}
          className={`flex flex-col items-center gap-1 rounded-3xl px-3 py-2 text-xs transition ${pathname === to ? 'bg-white/10 text-white' : 'text-textSecondary hover:text-white'}`}
        >
          <Icon size={20} className={pathname === to ? 'text-white' : 'text-textSecondary'} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}

export default MobileNav;
