import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import TopBar from './TopBar.jsx';
import MobileNav from './MobileNav.jsx';
import InstallPrompt from './InstallPrompt.jsx';
import MobileQuickActions from './MobileQuickActions.jsx';
import { useStore } from '../../stores/useStore.js';

function Layout({ children }) {
  const sidebarOpen = useStore((state) => state.sidebarOpen);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#07070E] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#7C3AED]/20 via-transparent to-transparent" />
      <div className="hidden md:block">
        <Sidebar open={sidebarOpen} />
      </div>
      <div className="md:pl-72">
        <TopBar />
        <div className="min-h-screen px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-4 md:px-8">
          <div className="mx-auto max-w-7xl">{children || <Outlet />}</div>
        </div>
        <MobileNav />
        <MobileQuickActions />
        <InstallPrompt />
      </div>
    </div>
  );
}

export default Layout;
