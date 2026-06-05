import { useState } from 'react';
import { Menu, Moon, Search, Sparkles, Sun } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../stores/useStore.js';

function TopBar() {
  const toggleSidebar = useStore((state) => state.toggleSidebar);
  const toggleTheme = useStore((state) => state.toggleTheme);
  const darkMode = useStore((state) => state.darkMode);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="sticky top-0 z-30 border-b border-white/10 bg-[#07070E]/95 backdrop-blur-xl px-4 pb-3 pt-[calc(env(safe-area-inset-top)+0.75rem)] shadow-soft md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className="inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-white/10 bg-[#111118]/70 text-white transition hover:bg-[#111118] md:hidden"
        >
          <Menu size={20} />
        </button>
        <form onSubmit={handleSearchSubmit} className="hidden flex-1 items-center gap-3 rounded-full border border-white/10 bg-[#111118]/95 px-4 py-3 text-sm text-textSecondary shadow-soft md:flex">
          <Search size={18} className="text-[#8B8BA7]" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pages, tasks, and notes"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-textSecondary"
          />
        </form>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-white/10 bg-[#111118]/70 text-white transition hover:bg-[#111118]"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-4 text-sm font-semibold text-white shadow-soft transition hover:opacity-95">
            <Sparkles size={18} /> AI
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
