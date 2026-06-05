import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { i18n } from '../lib/i18n.js';
import { useStore } from '../stores/useStore.js';
import { db } from '../lib/db.js';
import DocumentList from '../components/document/DocumentList.jsx';

function Home() {
  const language = useStore((state) => state.language);
  const t = i18n[language];
  const navigate = useNavigate();
  const [stats, setStats] = useState({ pages: 0, tasks: 0 });

  useEffect(() => {
    const loadStats = async () => {
      const pageCount = await db.pages.count();
      const taskCount = await db.tasks.count();
      setStats({ pages: pageCount, tasks: taskCount });
    };

    loadStats();
  }, []);

  const createPage = async () => {
    const id = `page-${Date.now()}`;
    const page = {
      id,
      workspace_id: null,
      parent_id: null,
      title: 'New page',
      description: 'Start a mobile note.',
      status: 'Draft',
      category: 'Page',
      tags: ['Mobile'],
      template: 'Blank page',
      content: [{ id: Date.now() + 1, type: 'heading', text: 'New page' }],
      is_deleted: false,
      created_by: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    await db.pages.add(page);
    navigate(`/document/${id}`);
  };

  const createTask = async () => {
    const id = `task-${Date.now()}`;
    const task = {
      id,
      page_id: null,
      workspace_id: null,
      title: 'New task',
      description: 'Created from mobile quick action.',
      tags: ['Mobile'],
      priority: 'Medium',
      status: 'Todo',
      due_date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    await db.tasks.add(task);
    navigate('/tasks');
  };

  return (
    <section className="mx-auto max-w-7xl py-10">
      <div className="rounded-[28px] border border-white/10 bg-[#111118]/90 p-8 shadow-soft backdrop-blur-xl">
        <div className="mb-8 grid gap-6 rounded-[28px] border border-white/10 bg-[#151526]/90 p-6 shadow-soft md:grid-cols-[1.5fr_auto] md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#8B8BA7]">{t.appName}</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">{t.welcome}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-textSecondary">{t.getStarted}</p>
          </div>
          <div className="grid gap-3 rounded-[24px] border border-white/10 bg-[#0D0D16] p-4 text-sm text-white md:auto-cols-min md:grid-flow-col">
            <div className="rounded-[24px] border border-white/10 bg-[#111118] px-4 py-4">Pages<div className="mt-2 text-2xl font-semibold text-white">{stats.pages}</div></div>
            <div className="rounded-[24px] border border-white/10 bg-[#111118] px-4 py-4">Tasks<div className="mt-2 text-2xl font-semibold text-white">{stats.tasks}</div></div>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.25fr_0.85fr]">
          <div className="rounded-[28px] border border-white/10 bg-[#0F1120] p-6 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[#8B8BA7]">Today</p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Your workspace</h2>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-2 text-xs text-textSecondary">Mobile app</span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-[#111118] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-[#8B8BA7]">Pages</p>
                <p className="mt-3 text-3xl font-semibold text-white">{stats.pages}</p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-[#111118] p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-[#8B8BA7]">Tasks</p>
                <p className="mt-3 text-3xl font-semibold text-white">{stats.tasks}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={createPage}
                className="rounded-full bg-[#7C3AED] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95"
              >
                Create page
              </button>
              <button
                type="button"
                onClick={createTask}
                className="rounded-full bg-[#1E1E2A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#272738]"
              >
                Create task
              </button>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[#0F1120] p-6 shadow-soft">
            <p className="text-xs uppercase tracking-[0.24em] text-[#8B8BA7]">Quick links</p>
            <div className="mt-6 space-y-3">
              <Link
                to="/document/landing"
                className="block rounded-[24px] border border-white/10 bg-[#111118] px-4 py-4 text-white transition hover:border-[#7C3AED] hover:bg-[#161625]"
              >
                Open editor
              </Link>
              <Link
                to="/tasks"
                className="block rounded-[24px] border border-white/10 bg-[#111118] px-4 py-4 text-white transition hover:border-[#2563EB] hover:bg-[#161625]"
              >
                View tasks
              </Link>
              <Link
                to="/database"
                className="block rounded-[24px] border border-white/10 bg-[#111118] px-4 py-4 text-white transition hover:border-[#7C3AED] hover:bg-[#161625]"
              >
                Open database
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Link to="/document/landing" className="rounded-[28px] border border-white/10 bg-[#0F1120] p-6 transition hover:border-[#7C3AED] hover:bg-[#161625]">
            <h2 className="text-xl font-semibold text-white">Document Editor</h2>
            <p className="mt-3 text-sm leading-6 text-textSecondary">Build pages, blocks, and notes with an experience inspired by Notion.</p>
          </Link>
          <Link to="/tasks" className="rounded-[28px] border border-white/10 bg-[#0F1120] p-6 transition hover:border-[#2563EB] hover:bg-[#161625]">
            <h2 className="text-xl font-semibold text-white">Task Manager</h2>
            <p className="mt-3 text-sm leading-6 text-textSecondary">Track tasks, due dates, and priorities in a clean workspace.</p>
          </Link>
        </div>
      </div>

      <div className="mt-8">
        <DocumentList />
      </div>
    </section>
  );
}

export default Home;
