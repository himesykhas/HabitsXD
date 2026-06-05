import { useEffect, useMemo, useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { db } from '../../lib/db.js';

function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState('Medium');
  const [taskQuery, setTaskQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const statuses = useMemo(() => ['Todo', 'In Progress', 'Done'], []);

  useEffect(() => {
    const loadTasks = async () => {
      const allTasks = await db.tasks.toArray();
      setTasks(allTasks);
    };

    loadTasks();
  }, []);

  const addTask = async () => {
    if (!newTitle.trim()) return;
    const task = {
      id: Date.now(),
      page_id: null,
      workspace_id: null,
      title: newTitle.trim(),
      status: 'Todo',
      priority: newPriority,
      due_date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
      assignee_id: null,
      is_recurring: false,
      recur_interval: null,
      created_at: new Date(),
      updated_at: new Date().toISOString()
    };
    await db.tasks.add(task);
    setTasks((current) => [...current, task]);
    setNewTitle('');
  };

  const toggleStatus = async (taskId) => {
    const task = tasks.find((item) => item.id === taskId);
    if (!task) return;
    const nextIndex = (statuses.indexOf(task.status) + 1) % statuses.length;
    const nextStatus = statuses[nextIndex];
    const updated = { ...task, status: nextStatus, updated_at: new Date().toISOString() };
    await db.tasks.put(updated);
    setTasks((current) => current.map((item) => (item.id === taskId ? updated : item)));
  };

  const filteredTasks = useMemo(
    () =>
      tasks.filter((task) => {
        const matchesQuery = !taskQuery || task.title.toLowerCase().includes(taskQuery.toLowerCase()) || task.priority.toLowerCase().includes(taskQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
        return matchesQuery && matchesStatus;
      }),
    [tasks, taskQuery, statusFilter]
  );

  return (
    <section className="rounded-[24px] border border-white/10 bg-[#111118] p-6 shadow-glow">
      <div className="mb-6 grid gap-4 md:grid-cols-[1.5fr_auto] md:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#8B8BA7]">Task manager</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">My Tasks</h2>
        </div>
        <div className="grid gap-3 rounded-[24px] border border-white/10 bg-[#0D0D16] p-4 md:grid-flow-col md:auto-cols-min md:items-center">
          <input
            value={taskQuery}
            onChange={(event) => setTaskQuery(event.target.value)}
            placeholder="Search tasks"
            className="min-w-[180px] rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-3 text-sm text-white outline-none transition focus:border-[#7C3AED]"
          />
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-3 text-sm text-white outline-none"
          >
            <option value="All">All status</option>
            {statuses.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <input
          value={newTitle}
          onChange={(event) => setNewTitle(event.target.value)}
          placeholder="New task title"
          className="min-w-[180px] rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-3 text-sm text-white outline-none transition focus:border-[#7C3AED]"
        />
        <select
          value={newPriority}
          onChange={(event) => setNewPriority(event.target.value)}
          className="rounded-3xl border border-white/10 bg-[#0F1120] px-4 py-3 text-sm text-white outline-none"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Urgent">Urgent</option>
        </select>
        <button
          type="button"
          onClick={addTask}
          className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-[#7C3AED] to-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          <PlusCircle size={16} /> Add task
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {statuses.map((status) => {
          const matchedTasks = filteredTasks.filter((task) => task.status === status);
          return (
            <div key={status} className="rounded-[24px] border border-white/10 bg-[#0F1120] p-4">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#8B8BA7]">{status}</h3>
              <div className="space-y-3">
                {matchedTasks.length === 0 ? (
                  <div className="rounded-[24px] border border-dashed border-white/10 bg-[#111118] p-4 text-sm text-textSecondary">No tasks in this column.</div>
                ) : (
                  matchedTasks.map((task) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleStatus(task.id)}
                      className="w-full rounded-3xl border border-white/10 bg-[#111118] p-4 text-left transition hover:border-[#7C3AED]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-semibold text-white">{task.title}</span>
                        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-textSecondary">{task.priority}</span>
                      </div>
                      <p className="mt-2 text-sm text-textSecondary">Due {new Date(task.due_date).toLocaleDateString()}</p>
                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-textSecondary">
                        <span className="rounded-full bg-white/5 px-2 py-1">Updated {new Date(task.updated_at).toLocaleDateString()}</span>
                        <span className="rounded-full bg-white/5 px-2 py-1">{task.status}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default TaskBoard;
