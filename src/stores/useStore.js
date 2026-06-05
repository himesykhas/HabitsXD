import create from 'zustand';

const getInitialLanguage = () => {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem('habitsxd_lang');
  return saved ?? (navigator.language.startsWith('id') ? 'id' : 'en');
};

const getInitialDarkMode = () => {
  if (typeof window === 'undefined') return true;
  const saved = window.localStorage.getItem('habitsxd_theme');
  return saved ? JSON.parse(saved) : true;
};

export const useStore = create((set) => ({
  language: getInitialLanguage(),
  darkMode: getInitialDarkMode(),
  sidebarOpen: true,
  setLanguage: (language) => set(() => {
    if (typeof window !== 'undefined') window.localStorage.setItem('habitsxd_lang', language);
    return { language };
  }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  toggleTheme: () => set((state) => {
    const nextTheme = !state.darkMode;
    if (typeof window !== 'undefined') window.localStorage.setItem('habitsxd_theme', JSON.stringify(nextTheme));
    return { darkMode: nextTheme };
  })
}));
