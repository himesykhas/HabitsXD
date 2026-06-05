import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DatabaseViews from '../components/database/DatabaseViews.jsx';
import { db } from '../lib/db.js';

function Database() {
  const [summary, setSummary] = useState({ pages: 0, tasks: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const loadSummary = async () => {
      const pages = await db.pages.count();
      const tasks = await db.tasks.count();
      setSummary({ pages, tasks });
    };

    loadSummary();
  }, []);

  const createTopPage = async () => {
    const id = `page-${Date.now()}`;
    const page = {
      id,
      workspace_id: null,
      parent_id: null,
      title: 'New page',
      description: 'Start building your page.',
      status: 'Draft',
      category: 'Page',
      tags: ['Docs'],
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

  const createTopTask = async () => {
    const id = `task-${Date.now()}`;
    const task = {
      id,
      page_id: null,
      workspace_id: null,
      title: 'New task',
      description: 'A new action item.',
      tags: ['Work'],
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
            <h1 className="text-3xl font-semibold text-white">Database</h1>
            <p className="mt-3 text-sm leading-7 text-textSecondary">View items in table, board, calendar, and gallery formats with Notion-inspired properties.</p>
          </div>
          <div className="grid gap-3 rounded-[24px] border border-white/10 bg-[#0D0D16] p-4 text-sm text-white md:auto-cols-min md:grid-flow-col">
            <div className="rounded-[24px] border border-white/10 bg-[#111118] px-4 py-4">Pages<div className="mt-2 text-2xl font-semibold text-white">{summary.pages}</div></div>
            <div className="rounded-[24px] border border-white/10 bg-[#111118] px-4 py-4">Tasks<div className="mt-2 text-2xl font-semibold text-white">{summary.tasks}</div></div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2 text-sm text-textSecondary">
            <span className="rounded-full bg-[#141426] px-3 py-2">Workspace</span>
            <span className="rounded-full bg-[#141426] px-3 py-2">All records</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={createTopPage} className="rounded-full bg-[#1E1E2A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#272738]">New page</button>
            <button type="button" onClick={createTopTask} className="rounded-full bg-[#7C3AED] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95">New task</button>
          </div>
        </div>
      </div>
      <div className="mt-8">
        <DatabaseViews />
      </div>
    </section>
  );
}

export default Database;
