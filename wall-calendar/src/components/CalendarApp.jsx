import React, { useState, useEffect } from 'react';
import { useCalendarState } from '../hooks/useCalendarState';
import { CalendarHeader } from './CalendarHeader';
import { CalendarGrid } from './CalendarGrid';
import { NotesPanel } from './NotesPanel';
import './CalendarApp.css';

export function CalendarApp() {
  const calendarState = useCalendarState();
  const [direction, setDirection] = useState(0);

  const handleNextMonth = () => {
    setDirection(1);
    calendarState.nextMonth();
  };

  const handlePrevMonth = () => {
    setDirection(-1);
    calendarState.prevMonth();
  };

  return (
    <div className="calendar-wrapper">
      {/* Binder Rings for physical aesthetic */}
      <div className="binder-rings">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="ring" />
        ))}
      </div>

      <CalendarHeader 
        currentDate={calendarState.currentDate} 
        direction={direction} 
      />
      
      <div className="calendar-body">
        <NotesPanel 
          currentDate={calendarState.currentDate}
          startDate={calendarState.startDate}
          endDate={calendarState.endDate}
          notes={calendarState.notes}
          updateNote={calendarState.updateNote}
        />
        <CalendarGrid 
          {...calendarState} 
          prevMonth={handlePrevMonth}
          nextMonth={handleNextMonth}
          direction={direction}
        />
      </div>
    </div>
  );
}
