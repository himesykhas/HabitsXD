import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PlusSquare } from 'lucide-react';
import { db } from '../../lib/db.js';

function DocumentList() {
  const [pages, setPages] = useState([]);

  useEffect(() => {
    const fetchPages = async () => {
      const all = await db.pages.orderBy('updated_at').reverse().toArray();
      setPages(all);
    };

    fetchPages();
  }, []);

  const createPage = async () => {
    const id = `page-${Date.now()}`;
    const page = {
      id,
      workspace_id: null,
      parent_id: null,
      title: 'Untitled page',
      content: [{ id: Date.now() + 1, type: 'heading', text: 'New page' }],
      is_deleted: false,
      created_by: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    await db.pages.add(page);
    setPages((current) => [page, ...current]);
  };

  return (
    <section className="rounded-[28px] border border-white/10 bg-[#111118]/90 p-6 shadow-soft backdrop-blur-xl">
      <div className="mb-6 flex flex-col gap-4 rounded-[28px] border border-white/10 bg-[#151526]/90 p-5 shadow-soft md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[#8B8BA7]">Documents</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Recent pages</h2>
        </div>
        <button onClick={createPage} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:opacity-95">
          <PlusSquare size={18} /> New page
        </button>
      </div>
      <div className="space-y-4">
        {pages.length === 0 ? (
          <div className="rounded-[24px] border border-white/10 bg-[#0F1120] p-6 text-sm text-textSecondary">No pages yet. Create a new page to get started.</div>
        ) : (
          pages.map((page) => (
            <Link
              key={page.id}
              to={`/document/${page.id}`}
              className="block rounded-[24px] border border-white/10 bg-[#0F1120] p-5 transition hover:border-[#7C3AED] hover:bg-[#13131F]"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-white">{page.title || 'Untitled page'}</h3>
                  <p className="mt-2 text-sm text-textSecondary">{page.description || 'A fresh page to capture ideas, notes, and plans.'}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-[#141426] px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-[#8B8BA7]">Open</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-textSecondary">
                <span className="rounded-full bg-white/5 px-2 py-1">{page.status || 'Draft'}</span>
                {(page.tags || ['Docs']).map((tag) => (
                  <span key={tag} className="rounded-full bg-[#141426] px-2 py-1">{tag}</span>
                ))}
              </div>
              <p className="mt-3 text-sm text-textSecondary">Updated {new Date(page.updated_at).toLocaleDateString()}</p>
            </Link>
          ))
        )}
      </div>
    </section>
  );
}

export default DocumentList;
