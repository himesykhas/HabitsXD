import { useState } from 'react';
import { Plus, FileText, Table2, Search, CheckCircle2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../lib/db.js';

function MobileQuickActions() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const createPage = async () => {
    const id = `page-${Date.now()}`;
    const page = {
      id,
      workspace_id: null,
      parent_id: null,
      title: 'New page',
      description: 'A new mobile note.',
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
    setOpen(false);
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
    setOpen(false);
    navigate('/tasks');
  };

  const openSearch = () => {
    setOpen(false);
    navigate('/search');
  };

  const openDatabase = () => {
    setOpen(false);
    navigate('/database');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-[calc(env(safe-area-inset-bottom)+5.25rem)] right-4 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#2563EB] text-white shadow-glow transition hover:scale-[1.03] md:hidden"
        aria-label="Quick actions"
      >
        <Plus size={24} />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 px-4 py-6 backdrop-blur-sm md:hidden">
          <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-[#111118] p-5 shadow-soft">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Quick actions</p>
                <p className="text-xs text-textSecondary">Fast access to pages, tasks, and search.</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-3xl border border-white/10 bg-[#141424] text-textSecondary transition hover:bg-white/5"
              >
                <X size={18} />
              </button>
            </div>
            <div className="grid gap-3">
              <button
                type="button"
                onClick={createPage}
                className="flex items-center gap-3 rounded-3xl bg-[#1C1C2A] px-4 py-4 text-left text-white transition hover:bg-[#272744]"
              >
                <FileText size={20} className="text-[#7C3AED]" />
                <div>
                  <p className="font-semibold">New page</p>
                  <p className="text-xs text-textSecondary">Create a new note page instantly.</p>
                </div>
              </button>
              <button
                type="button"
                onClick={createTask}
                className="flex items-center gap-3 rounded-3xl bg-[#1C1C2A] px-4 py-4 text-left text-white transition hover:bg-[#272744]"
              >
                <CheckCircle2 size={20} className="text-[#7C3AED]" />
                <div>
                  <p className="font-semibold">New task</p>
                  <p className="text-xs text-textSecondary">Add a task with due date and priority.</p>
                </div>
              </button>
              <button
                type="button"
                onClick={openSearch}
                className="flex items-center gap-3 rounded-3xl bg-[#1C1C2A] px-4 py-4 text-left text-white transition hover:bg-[#272744]"
              >
                <Search size={20} className="text-[#7C3AED]" />
                <div>
                  <p className="font-semibold">Search</p>
                  <p className="text-xs text-textSecondary">Find notes, tasks, and records quickly.</p>
                </div>
              </button>
              <button
                type="button"
                onClick={openDatabase}
                className="flex items-center gap-3 rounded-3xl bg-[#1C1C2A] px-4 py-4 text-left text-white transition hover:bg-[#272744]"
              >
                <Table2 size={20} className="text-[#7C3AED]" />
                <div>
                  <p className="font-semibold">Open database</p>
                  <p className="text-xs text-textSecondary">Browse records and views.</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileQuickActions;
