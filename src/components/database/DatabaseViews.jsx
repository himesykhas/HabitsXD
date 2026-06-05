import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../lib/db.js';

const views = [
  { id: 'table', title: 'Table view' },
  { id: 'kanban', title: 'Kanban board' },
  { id: 'gallery', title: 'Gallery' },
  { id: 'calendar', title: 'Calendar' }
];

const defaultTaskStatuses = ['Todo', 'In Progress', 'Done'];
const pageStatusOptions = ['Draft', 'Published'];
const typeOptions = ['All', 'Page', 'Task'];
const statusOptions = ['All', 'Draft', 'Published', 'Todo', 'In Progress', 'Done'];

function DatabaseViews() {
  const [activeView, setActiveView] = useState('table');
  const [pages, setPages] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      setPages(await db.pages.orderBy('updated_at').reverse().toArray());
      setTasks(await db.tasks.toArray());
    };

    loadData();
  }, []);

  const searchTerm = search.trim().toLowerCase();

  const records = useMemo(() => {
    const pageRecords = pages.map((page) => ({
      id: page.id,
      title: page.title || 'Untitled page',
      type: 'Page',
      updated_at: page.updated_at,
      status: page.status || 'Draft',
      due_date: null,
      description: page.description || 'Page content and notes',
      tags: page.tags || ['Docs'],
      category: page.category || 'Page',
      properties: [
        { name: 'Status', value: page.status || 'Draft' },
        { name: 'Category', value: page.category || 'Page' },
        { name: 'Tags', value: page.tags || ['Docs'] }
      ],
      page
    }));

    const taskRecords = tasks.map((task) => ({
      id: task.id,
      title: task.title,
      type: 'Task',
      updated_at: task.updated_at || task.created_at,
      status: task.status || 'Todo',
      due_date: task.due_date,
      description: task.notes || 'Task details',
      tags: task.tags || ['Work'],
      priority: task.priority || 'Medium',
      properties: [
        { name: 'Status', value: task.status || 'Todo' },
        { name: 'Priority', value: task.priority || 'Medium' },
        { name: 'Tags', value: task.tags || ['Work'] }
      ],
      task
    }));

    return [...pageRecords, ...taskRecords].filter((record) => {
      const matchesSearch = !searchTerm || [record.title, record.type, record.status]
        .some((value) => value.toLowerCase().includes(searchTerm)) ||
        record.tags.some((tag) => tag.toLowerCase().includes(searchTerm));

      const matchesType = filterType === 'All' || record.type === filterType;
      const matchesStatus = filterStatus === 'All' || record.status === filterStatus;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [pages, tasks, searchTerm, filterType, filterStatus]);

  const taskColumns = useMemo(
    () =>
      defaultTaskStatuses.reduce((acc, status) => {
        acc[status] = tasks.filter((task) => task.status === status);
        return acc;
      }, {}),
    [tasks]
  );

  const handleOpenRecord = (record) => {
    if (record.type === 'Page') {
      navigate(`/document/${record.id}`);
    } else {
      navigate('/tasks');
    }
  };

  const createRecord = async (type) => {
    if (type === 'Page') {
      const id = `page-${Date.now()}`;
      const page = {
        id,
        workspace_id: null,
        parent_id: null,
        title: 'New page',
        description: 'A new page in the workspace.',
        tags: ['Docs'],
        category: 'Page',
        status: 'Draft',
        template: 'Blank page',
        related_pages: [],
        content: [{ id: Date.now() + 1, type: 'heading', text: 'New page' }],
        is_deleted: false,
        created_by: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      await db.pages.add(page);
      setPages((current) => [page, ...current]);
      navigate(`/document/${id}`);
    } else {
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
        related_pages: [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      await db.tasks.add(task);
      setTasks((current) => [task, ...current]);
      navigate('/tasks');
    }
  };

  const updateTaskStatus = async (taskId, nextStatus) => {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;
        const updatedTask = { ...task, status: nextStatus, updated_at: new Date().toISOString() };
        db.tasks.put(updatedTask);
        return updatedTask;
      })
    );
  };

  const updatePageStatus = async (pageId, nextStatus) => {
    setPages((current) =>
      current.map((page) => {
        if (page.id !== pageId) return page;
        const updatedPage = { ...page, status: nextStatus, updated_at: new Date().toISOString() };
        db.pages.put(updatedPage);
        return updatedPage;
      })
    );
  };

  const toggleRecordStatus = async (record) => {
    if (record.type === 'Task') {
      const index = defaultTaskStatuses.indexOf(record.status);
      const nextStatus = defaultTaskStatuses[(index + 1) % defaultTaskStatuses.length];
      await updateTaskStatus(record.id, nextStatus);
    } else {
      const index = pageStatusOptions.indexOf(record.status);
      const nextStatus = pageStatusOptions[(index + 1) % pageStatusOptions.length];
      await updatePageStatus(record.id, nextStatus);
    }
  };

  return (
    <section className="rounded-[28px] border border-white/10 bg-[#111118]/90 p-6 shadow-soft backdrop-blur-xl">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Database</h2>
          <p className="max-w-2xl text-sm leading-6 text-textSecondary">Browse your records, tasks, and pages through multiple Notion-style views.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => createRecord('Page')}
            className="rounded-full bg-[#1E1E2A] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#272738]"
          >
            New page
          </button>
          <button
            type="button"
            onClick={() => createRecord('Task')}
            className="rounded-full bg-[#7C3AED] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            New task
          </button>
        </div>
      </div>

      <div className="mb-6 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {views.map((view) => (
            <button
              key={view.id}
              type="button"
              onClick={() => setActiveView(view.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeView === view.id ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-soft' : 'bg-white/5 text-textSecondary hover:bg-white/10'
              }`}
            >
              {view.title}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {['All', 'Page', 'Task'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilterType(type)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filterType === type ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] text-white shadow-soft' : 'bg-white/5 text-textSecondary hover:bg-white/10'}`}
              >
                {type}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {['All', 'Draft', 'Published', 'Todo', 'In Progress', 'Done'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilterStatus(status)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filterStatus === status ? 'bg-[#1F1F2B] text-white shadow-soft' : 'bg-white/5 text-textSecondary hover:bg-white/10'}`}
              >
                {status}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search records..."
            className="ml-auto min-w-[220px] rounded-full border border-white/10 bg-[#0F1120] px-4 py-3 text-sm text-white outline-none placeholder:text-textSecondary shadow-soft"
          />
        </div>
      </div>

      {activeView === 'table' && (
        <div className="overflow-x-auto rounded-[28px] border border-white/10 bg-[#0F1120] p-4">
          <div className="hidden grid-cols-[2fr_1fr_1fr_1fr_2fr_1fr] gap-6 border-b border-white/10 pb-3 text-sm uppercase tracking-[0.2em] text-textSecondary md:grid">
            <div>Name</div>
            <div>Type</div>
            <div>Category</div>
            <div>Status</div>
            <div>Tags</div>
            <div>Updated</div>
          </div>
          <div className="space-y-3">
            {records.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-white/10 bg-[#111118] p-6 text-sm text-textSecondary">No records matched your query.</div>
            ) : (
              records.map((record) => (
                <div key={record.id} className="grid gap-4 rounded-[28px] border border-white/10 bg-[#111118] p-4 text-sm text-white md:grid-cols-[2fr_1fr_1fr_1fr_2fr_1fr] md:items-center">
                  <div>
                    <button
                      type="button"
                      onClick={() => handleOpenRecord(record)}
                      className="font-semibold text-left text-white transition hover:text-[#7C3AED]"
                    >
                      {record.title}
                    </button>
                    <p className="mt-1 text-xs text-textSecondary">{record.description}</p>
                  </div>
                  <div className="rounded-full bg-white/5 px-3 py-2 text-xs text-textSecondary">{record.type}</div>
                  <div className="text-xs text-textSecondary">{record.category}</div>
                  <button
                    type="button"
                    onClick={() => toggleRecordStatus(record)}
                    className="rounded-full bg-[#222236] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#2F2F46]"
                  >
                    {record.status}
                  </button>
                  <div className="flex flex-wrap gap-2">
                    {record.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-white/5 px-2 py-1 text-[11px] uppercase tracking-[0.18em] text-textSecondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="text-sm text-textSecondary">{record.updated_at ? new Date(record.updated_at).toLocaleDateString() : '-'}</div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeView === 'kanban' && (
        <div className="grid gap-4 md:grid-cols-3">
          {Object.entries(taskColumns).map(([column, items]) => (
            <div key={column} className="rounded-[28px] border border-white/10 bg-[#0F1120] p-4">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B8BA7]">{column}</h3>
              <div className="space-y-3">
                {items.length === 0 ? (
                  <div className="rounded-[24px] border border-dashed border-white/10 bg-[#111118] p-4 text-sm text-textSecondary">No tasks</div>
                ) : (
                  items.map((task) => (
                    <div key={task.id} className="rounded-[24px] border border-white/10 bg-[#111118] p-4 text-sm text-white shadow-soft">
                      <div className="flex items-center justify-between gap-3">
                        <button type="button" onClick={() => handleOpenRecord({ ...task, type: 'Task' })} className="text-left font-semibold text-white transition hover:text-[#7C3AED]">
                          {task.title}
                        </button>
                        <span className="rounded-full bg-white/5 px-2 py-1 text-xs text-textSecondary">{task.priority || 'Medium'}</span>
                      </div>
                      <p className="mt-2 text-xs text-textSecondary">Due {new Date(task.due_date).toLocaleDateString()}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => updateTaskStatus(task.id, defaultTaskStatuses[Math.min(defaultTaskStatuses.indexOf(task.status) + 1, defaultTaskStatuses.length - 1)])}
                          className="rounded-full bg-[#222236] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#2F2F46]"
                        >
                          Move next
                        </button>
                        <span className="rounded-full bg-white/5 px-2 py-1 text-xs text-textSecondary">{task.status}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeView === 'gallery' && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {records.length === 0 ? (
            <div className="rounded-[28px] border border-white/10 bg-[#111118] p-6 text-sm text-textSecondary">No records matched your query.</div>
          ) : (
            records.map((record) => (
              <div key={record.id} className="rounded-[28px] border border-white/10 bg-[#0F1120] p-6 shadow-soft transition hover:border-[#7C3AED]/40 hover:bg-[#14141F]">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#8B8BA7]">{record.type}</span>
                  <button
                    type="button"
                    onClick={() => toggleRecordStatus(record)}
                    className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-textSecondary transition hover:bg-white/10"
                  >
                    {record.status}
                  </button>
                </div>
                <h3 className="text-lg font-semibold text-white">{record.title}</h3>
                <p className="mt-3 text-sm leading-6 text-textSecondary">{record.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {record.properties.map((property) => (
                    <span key={property.name} className="rounded-full bg-[#161622] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-textSecondary">
                      {property.name}: {Array.isArray(property.value) ? property.value.join(', ') : property.value}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-textSecondary">
                  <span>{record.due_date ? new Date(record.due_date).toLocaleDateString() : 'No due date'}</span>
                  <span>{record.updated_at ? new Date(record.updated_at).toLocaleDateString() : '-'}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeView === 'calendar' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-[#0F1120] p-6 shadow-soft">
            <h3 className="mb-4 text-lg font-semibold text-white">Upcoming tasks</h3>
            <div className="space-y-3">
              {tasks.length === 0 ? (
                <div className="rounded-[24px] border border-dashed border-white/10 bg-[#111118] p-4 text-sm text-textSecondary">No upcoming tasks.</div>
              ) : (
                tasks
                  .slice()
                  .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
                  .map((task) => (
                    <div key={task.id} className="rounded-[24px] border border-white/10 bg-[#111118] p-4 text-sm text-white shadow-soft">
                      <div className="flex items-center justify-between gap-4">
                        <span className="font-semibold">{task.title}</span>
                        <span className="text-xs text-textSecondary">{new Date(task.due_date).toLocaleDateString()}</span>
                      </div>
                      <p className="mt-2 text-xs text-textSecondary">Status: {task.status}</p>
                    </div>
                  ))
              )}
            </div>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-[#0F1120] p-6 shadow-soft">
            <h3 className="mb-4 text-lg font-semibold text-white">Calendar summary</h3>
            <p className="text-sm leading-6 text-textSecondary">Use the calendar view to spot due dates and plan the week ahead. This is a simplified preview of a Notion-style database calendar.</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default DatabaseViews;
