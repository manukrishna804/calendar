import React from 'react';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

export function CalendarHeader({ currentDate, direction }) {
  const variants = {
    enter: (dir) => ({
      y: dir > 0 ? -20 : 20,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
    },
    exit: (dir) => ({
      y: dir < 0 ? -20 : 20,
      opacity: 0,
    })
  };

  return (
    <div className="calendar-hero">
      <AnimatePresence mode="popLayout" custom={direction}>
        <motion.img
          key={currentDate.getMonth()}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, ease: "easeInOut" }}
          src={`${import.meta.env.BASE_URL}bg.jpg`}
          alt="Month Hero"
          className="hero-image"
        />
      </AnimatePresence>

      <div className="hero-overlay" />
      <div className="hero-decoration" />
      
      <div className="hero-content">
        <div className="hero-year">{format(currentDate, 'yyyy')}</div>
        <div className="hero-month">{format(currentDate, 'MMMM')}</div>
      </div>
    </div>
  );
}
