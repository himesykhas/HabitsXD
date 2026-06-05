import { useEffect, useMemo, useState } from 'react';
import { db } from '../../lib/db.js';

function CalendarBoard() {
  const [tasks, setTasks] = useState([]);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  useEffect(() => {
    const loadTasks = async () => {
      setTasks(await db.tasks.toArray());
    };

    loadTasks();
  }, []);

  const upcoming = useMemo(
    () => tasks
      .slice()
      .sort((a, b) => new Date(a.due_date) - new Date(b.due_date))
      .slice(0, 6),
    [tasks]
  );

  return (
    <section className="rounded-[24px] border border-white/10 bg-[#111118] p-6 shadow-glow">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#8B8BA7]">Calendar</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">Upcoming events</h2>
          <p className="mt-2 text-sm text-textSecondary">Tasks are synced with due dates from your workspace.</p>
        </div>
        <button className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition hover:bg-white/10">New event</button>
      </div>
      <div className="grid grid-cols-7 gap-2 text-center text-xs uppercase tracking-[0.2em] text-[#8B8BA7]">
        {days.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-7 gap-2">
        {Array.from({ length: 35 }).map((_, index) => (
          <div key={index} className="min-h-[100px] rounded-3xl border border-white/10 bg-[#0F1120] p-3 text-left text-sm text-white">
            <span className="block text-xs text-textSecondary">{index + 1}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-[24px] border border-white/10 bg-[#0F1120] p-6">
        <h3 className="text-lg font-semibold text-white">Next tasks</h3>
        <div className="mt-4 space-y-3">
          {upcoming.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/10 bg-[#111118] p-4 text-sm text-textSecondary">No upcoming tasks yet.</div>
          ) : (
            upcoming.map((task) => (
              <div key={task.id} className="rounded-3xl border border-white/10 bg-[#111118] p-4 text-white">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-semibold">{task.title}</span>
                  <span className="text-xs text-textSecondary">{new Date(task.due_date).toLocaleDateString()}</span>
                </div>
                <p className="mt-2 text-sm text-textSecondary">Status: {task.status}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default CalendarBoard;
