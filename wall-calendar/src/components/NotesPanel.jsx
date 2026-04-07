import React from 'react';
import { format } from 'date-fns';

export function NotesPanel({ currentDate, startDate, endDate, notes, updateNote }) {
  // If a range or single date is selected, tie notes to that. Otherwise, tie to the month.
  let activeKey = format(currentDate, 'yyyy-MM');
  let title = `Notes for ${format(currentDate, 'MMMM')}`;

  if (startDate) {
    if (endDate) {
      if (startDate > endDate) {
         activeKey = `${format(endDate, 'yyyy-MM-dd')}_${format(startDate, 'yyyy-MM-dd')}`;
         title = `${format(endDate, 'MMM d')} - ${format(startDate, 'MMM d')}`;
      } else {
         activeKey = `${format(startDate, 'yyyy-MM-dd')}_${format(endDate, 'yyyy-MM-dd')}`;
         title = `${format(startDate, 'MMM d')} - ${format(endDate, 'MMM d')}`;
      }
    } else {
      activeKey = format(startDate, 'yyyy-MM-dd');
      title = `Notes for ${format(startDate, 'MMM d')}`;
    }
  }

  const currentNote = notes[activeKey] || '';

  return (
    <div className="notes-panel">
      <div className="notes-title">{title}</div>
      <textarea 
        className="notes-input" 
        value={currentNote}
        onChange={(e) => updateNote(activeKey, e.target.value)}
        placeholder="Jot down a memo..."
        spellCheck="false"
      />
    </div>
  );
}
