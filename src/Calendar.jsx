
import { useState } from "react";

function Calendar({ tasks }) {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(
    formatDate(today.getFullYear(), today.getMonth(), today.getDate())
  );

  function formatDate(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }

  const monthName = new Date(year, month).toLocaleString(
    "en-IN",
    { month: "long" }
  );

  const firstDay = new Date(year, month, 1).getDay();

  const totalDays = new Date(
    year,
    month + 1,
    0
  ).getDate();

  const days = [];

  // Empty spaces before the first day
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  // Add all days of the month
  for (let i = 1; i <= totalDays; i++) {
    days.push(i);
  }

  // Previous Month
  const previousMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear(year - 1);
      setSelectedDate(formatDate(year - 1, 11, 1));
    } else {
      setMonth(month - 1);
      setSelectedDate(formatDate(year, month - 1, 1));
    }
  };

  // Next Month
  const nextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear(year + 1);
      setSelectedDate(formatDate(year + 1, 0, 1));
    } else {
      setMonth(month + 1);
      setSelectedDate(formatDate(year, month + 1, 1));
    }
  };

  const todayDate = formatDate(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const selectedTasks = tasks.filter(
    (task) => task.dueDate === selectedDate
  );

  return (
    <section className="calendar-section" id="calendar">

      <h2>📅 Study Calendar</h2>

      <div className="calendar-header">

        <button onClick={previousMonth}>
          ❮
        </button>

        <h3>{monthName} {year}</h3>

        <button onClick={nextMonth}>
          ❯
        </button>

      </div>

      <div className="calendar-grid">

        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
          (day) => (
            <div className="calendar-weekday" key={day}>
              {day}
            </div>
          )
        )}

        {days.map((day, index) => {

          if (day === null) {
            return <div key={index}></div>;
          }

          const date = formatDate(year, month, day);

          const dayTasks = tasks.filter(
            (task) => task.dueDate === date
          );

          return (
            <button
              key={index}
              className={`calendar-day
                ${date === todayDate ? "calendar-today" : ""}
                ${date === selectedDate ? "calendar-selected" : ""}
              `}
              onClick={() => setSelectedDate(date)}
            >

              <span>{day}</span>

              {dayTasks.length > 0 && (
                <small className="calendar-task-count">
                  {dayTasks.length} task
                  {dayTasks.length > 1 ? "s" : ""}
                </small>
              )}

            </button>
          );
        })}

      </div>

      <div className="calendar-details">

        <h3>Tasks for {selectedDate}</h3>

        {selectedTasks.length === 0 ? (

          <p>No tasks scheduled for this date.</p>

        ) : (

          selectedTasks.map((task) => (

            <div
              className="calendar-task-item"
              key={task.id}
            >

              <div>
                <h4>{task.name}</h4>
                <p>{task.subject}</p>
              </div>

              <span
                className={`priority ${task.priority.toLowerCase()}`}
              >
                {task.priority}
              </span>

              <span className="calendar-status">
                {task.completed ? "✅ Completed" : "⏳ Pending"}
              </span>

            </div>

          ))

        )}

      </div>

    </section>
  );
}

export default Calendar;
