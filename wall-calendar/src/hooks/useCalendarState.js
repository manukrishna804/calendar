import { useState, useEffect } from 'react';
import { addMonths, subMonths, startOfMonth, format, isSameMonth } from 'date-fns';

export function useCalendarState() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem('calendar_notes');
    return savedNotes ? JSON.parse(savedNotes) : {};
  });

  useEffect(() => {
    localStorage.setItem('calendar_notes', JSON.stringify(notes));
  }, [notes]);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const goToDate = (date) => setCurrentDate(date);

  const selectDate = (date) => {
    // If selecting outside current month, change month
    if (!isSameMonth(date, currentDate)) {
        setCurrentDate(startOfMonth(date));
    }

    if (!startDate) {
      setStartDate(date);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (date < startDate) {
        setStartDate(date);
      } else {
        setEndDate(date);
      }
    } else {
      // Start a new selection
      setStartDate(date);
      setEndDate(null);
    }
  };

  const updateNote = (dateKey, text) => {
    setNotes(prev => ({
      ...prev,
      [dateKey]: text
    }));
  };

  return {
    currentDate,
    nextMonth,
    prevMonth,
    goToDate,
    startDate,
    endDate,
    selectDate,
    hoverDate,
    setHoverDate,
    notes,
    updateNote
  };
}
