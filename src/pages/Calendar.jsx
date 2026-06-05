import CalendarBoard from '../components/calendar/CalendarBoard.jsx';

function Calendar() {
  return (
    <section className="mx-auto max-w-7xl py-10">
      <div className="rounded-[24px] border border-white/10 bg-[#1C1C28] p-8 shadow-glow">
        <h1 className="text-3xl font-semibold text-white">Calendar</h1>
        <p className="mt-3 text-sm leading-7 text-textSecondary">A calendar view with event planning and reminders.</p>
      </div>
      <div className="mt-8">
        <CalendarBoard />
      </div>
    </section>
  );
}

export default Calendar;
