import "./WeekNavigation.css";
import { getISOWeekNumber } from "../utils/dateUtils";

interface WeekNavigationProps {
  currentWeek: Date;
  onPreviousWeek: () => void;
  onNextWeek: () => void;
  onToday: () => void;
}

function WeekNavigation({
  currentWeek,
  onPreviousWeek,
  onNextWeek,
  onToday,
}: WeekNavigationProps) {
  const weekEnd = new Date(currentWeek);
  weekEnd.setDate(weekEnd.getDate() + 6);

  const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
  });

  const weekNumber = getISOWeekNumber(currentWeek);

  return (
    <nav className="week-navigation" aria-label="Week navigation">
      <button type="button" onClick={onPreviousWeek} aria-label="Previous week">
        ‹
      </button>

      <div className="week-navigation-info">
        <h2>
          {dateFormatter.format(currentWeek)} – {dateFormatter.format(weekEnd)}
        </h2>
        <span>Week {weekNumber}</span>
      </div>

      <button type="button" onClick={onNextWeek} aria-label="Next week">
        ›
      </button>

      <button type="button" className="today-button" onClick={onToday}>
        Today
      </button>
    </nav>
  );
}

export default WeekNavigation;
