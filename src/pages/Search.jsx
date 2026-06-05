import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { db } from '../lib/db.js';

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (query) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  }, [query, setSearchParams]);

  useEffect(() => {
    const searchLocalData = async () => {
      const term = query.trim().toLowerCase();
      if (!term) {
        setResults([]);
        return;
      }

      const pages = await db.pages.filter((page) => {
        return (
          page.title?.toLowerCase().includes(term) ||
          page.description?.toLowerCase().includes(term) ||
          (page.tags || []).some((tag) => tag.toLowerCase().includes(term)) ||
          JSON.stringify(page.content || '').toLowerCase().includes(term)
        );
      }).toArray();

      const tasks = await db.tasks.filter((task) => {
        return (
          task.title.toLowerCase().includes(term) ||
          task.description?.toLowerCase().includes(term) ||
          (task.tags || []).some((tag) => tag.toLowerCase().includes(term))
        );
      }).toArray();

      setResults([
        ...pages.map((page) => ({ type: 'Page', id: page.id, title: page.title })),
        ...tasks.map((task) => ({ type: 'Task', id: task.id, title: task.title }))
      ]);
    };

    searchLocalData();
  }, [query]);

  return (
    <section className="mx-auto max-w-7xl py-10">
      <div className="rounded-[24px] border border-white/10 bg-[#1C1C28] p-8 shadow-glow">
        <h1 className="text-3xl font-semibold text-white">Search</h1>
        <p className="mt-3 text-sm leading-7 text-textSecondary">Search across pages, tasks, and notes.</p>
        <div className="mt-8 rounded-[24px] border border-white/10 bg-[#111118] p-6">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-4 text-sm text-white outline-none transition focus:border-[#7C3AED]"
            placeholder="Type to search..."
          />
        </div>
        <div className="mt-6 space-y-4">
          {results.length === 0 && query ? (
            <div className="rounded-3xl border border-white/10 bg-[#111118] p-6 text-sm text-textSecondary">No results found.</div>
          ) : (
            results.map((result) => (
              <Link
                to={result.type === 'Page' ? `/document/${result.id}` : '/tasks'}
                key={`${result.type}-${result.id}`}
                className="block rounded-3xl border border-white/10 bg-[#111118] p-5 text-white transition hover:border-[#7C3AED]"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm uppercase tracking-[0.2em] text-[#8B8BA7]">{result.type}</span>
                  <span className="text-xs text-textSecondary">ID {result.id}</span>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-white">{result.title}</h2>
              </Link>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default Search;
