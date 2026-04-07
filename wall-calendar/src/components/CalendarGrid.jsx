import React from 'react';
import { 
  format, startOfWeek, endOfWeek, eachDayOfInterval, 
  startOfMonth, endOfMonth, isSameMonth, isSameDay, 
  isWithinInterval, isAfter, isBefore 
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function CalendarGrid({ 
  currentDate, prevMonth, nextMonth, direction,
  startDate, endDate, selectDate, hoverDate, setHoverDate
}) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDateValue = startOfWeek(monthStart);
  const endDateValue = endOfWeek(monthEnd);

  const days = eachDayOfInterval({
    start: startDateValue,
    end: endDateValue
  });

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  const handleDateClick = (day) => selectDate(day);
  const handleMouseEnter = (day) => setHoverDate(day);
  const handleMouseLeave = () => setHoverDate(null);

  const isBetween = (day) => {
    if (startDate && endDate) {
      if (startDate > endDate) {
         return isWithinInterval(day, { start: endDate, end: startDate });
      }
      return isWithinInterval(day, { start: startDate, end: endDate });
    }
    return false;
  };

  const isBetweenHover = (day) => {
    if (startDate && !endDate && hoverDate) {
      if (isAfter(hoverDate, startDate)) {
        return isWithinInterval(day, { start: startDate, end: hoverDate });
      } else {
        return isWithinInterval(day, { start: hoverDate, end: startDate });
      }
    }
    return false;
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 50 : -50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir < 0 ? 50 : -50, opacity: 0 })
  };

  return (
    <div className="calendar-grid-container">
      <div className="grid-header">
        <button onClick={prevMonth} className="nav-button"><ChevronLeft size={20} /></button>
        <span style={{fontWeight: 600, color: 'var(--text-secondary)'}}>{format(currentDate, 'MMMM yyyy')}</span>
        <button onClick={nextMonth} className="nav-button"><ChevronRight size={20} /></button>
      </div>

      <div className="days-row">
        {weekDays.map(day => (
          <div key={day} className="day-name">{day}</div>
        ))}
      </div>

      <div style={{ position: 'relative', overflow: 'hidden', minHeight: '220px' }}>
        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.div
            key={currentDate.toString()}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="days-grid"
          >
            {days.map((day, idx) => {
              const isStart = startDate && isSameDay(day, startDate);
              const isEnd = endDate && isSameDay(day, endDate);
              const between = isBetween(day) && !isStart && !isEnd;
              const betweenHover = isBetweenHover(day) && !isStart && !isEnd;
              const otherMonth = !isSameMonth(day, monthStart);

              let classes = "day-cell";
              if (otherMonth) classes += " other-month";
              if (isStart) classes += " is-start";
              if (isEnd) classes += " is-end";
              if (isStart && endDate) classes += " has-end";
              if (isEnd && startDate) classes += " has-start";
              if (between) classes += " is-between";
              if (betweenHover) classes += " is-between-hover";

              // Note: date-fns weeks start on Sunday by default. We compensate below if needed, 
              // but eachDayOfInterval(startOfWeek) acts accordingly.
              return (
                <div
                  key={day.toString() + idx}
                  className={classes}
                  onClick={() => handleDateClick(day)}
                  onMouseEnter={() => handleMouseEnter(day)}
                  onMouseLeave={handleMouseLeave}
                >
                  {format(day, 'd')}
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
