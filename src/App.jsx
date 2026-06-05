import React, { Suspense, lazy, useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import LoadingFallback from './components/ui/LoadingFallback.jsx';
import { useStore } from './stores/useStore.js';

const Home = lazy(() => import('./pages/Home.jsx'));
const Document = lazy(() => import('./pages/Document.jsx'));
const Database = lazy(() => import('./pages/Database.jsx'));
const Calendar = lazy(() => import('./pages/Calendar.jsx'));
const Tasks = lazy(() => import('./pages/Tasks.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));
const Auth = lazy(() => import('./pages/Auth.jsx'));
const Search = lazy(() => import('./pages/Search.jsx'));

function App() {
  const darkMode = useStore((state) => state.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <Layout>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/search" element={<Search />} />
            <Route path="/document/:id" element={<Document />} />
            <Route path="/database" element={<Database />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/tasks" element={<Tasks />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Suspense>
      </Layout>
    </div>
  );
}

export default App;
