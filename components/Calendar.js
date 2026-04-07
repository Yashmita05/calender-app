"use client";
import { useState, useEffect } from "react";

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

export default function Calendar() {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);

  const [notes, setNotes] = useState("");

  const days = getDaysInMonth(year, month);

  // Load notes
  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(saved);
  }, []);

  // Save notes
  useEffect(() => {
    localStorage.setItem("notes", notes);
  }, [notes]);

  const handleClick = (day) => {
    const selected = new Date(year, month, day);

    if (!startDate || (startDate && endDate)) {
      setStartDate(selected);
      setEndDate(null);
    } else if (selected >= startDate) {
      setEndDate(selected);
    } else {
      setStartDate(selected);
      setEndDate(null);
    }
  };

  const isSameDay = (d1, d2) =>
    d1 && d2 && d1.toDateString() === d2.toDateString();

  const isInRange = (day) => {
    const d = new Date(year, month, day);

    // Final selected range
    if (startDate && endDate) {
      return d >= startDate && d <= endDate;
    }

    // Hover preview range
    if (startDate && hoverDate) {
      return (
        (d >= startDate && d <= hoverDate) ||
        (d >= hoverDate && d <= startDate)
      );
    }

    return false;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* 🖼 HERO IMAGE */}
        <div className="rounded-3xl overflow-hidden shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            className="w-full h-64 md:h-[400px] object-cover"
          />
        </div>

        {/* 📅 CALENDAR + NOTES */}
        <div className="bg-white rounded-3xl shadow-xl p-4 md:p-6 flex flex-col">

          {/* 🔄 MONTH NAVIGATION */}
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={() => {
                if (month === 0) {
                  setMonth(11);
                  setYear(year - 1);
                } else {
                  setMonth(month - 1);
                }
              }}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              Prev
            </button>

            <h2 className="text-xl md:text-2xl font-bold">
              {new Date(year, month).toLocaleString("default", {
                month: "long",
              })}{" "}
              {year}
            </h2>

            <button
              onClick={() => {
                if (month === 11) {
                  setMonth(0);
                  setYear(year + 1);
                } else {
                  setMonth(month + 1);
                }
              }}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
            >
              Next
            </button>
          </div>

          {/* 📅 DAYS OF WEEK */}
          <div className="grid grid-cols-7 text-center font-semibold mb-2 text-sm md:text-base">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>

          {/* 📅 CALENDAR GRID */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {[...Array(days)].map((_, i) => {
              const day = i + 1;
              const currentDate = new Date(year, month, day);

              const isStart = isSameDay(startDate, currentDate);
              const isEnd = isSameDay(endDate, currentDate);
              const inRange = isInRange(day);

              return (
                <div
                  key={day}
                  onClick={() => handleClick(day)}
                  onMouseEnter={() =>
                    setHoverDate(new Date(year, month, day))
                  }
                  onMouseLeave={() => setHoverDate(null)}
                  className={`p-2 md:p-3 text-center rounded cursor-pointer text-sm md:text-base
                  ${isStart || isEnd ? "bg-blue-600 text-white" : ""}
                  ${inRange ? "bg-blue-200" : ""}
                  hover:bg-blue-100 transition`}
                >
                  {day}
                </div>
              );
            })}
          </div>

          {/* 📝 NOTES */}
          <textarea
            placeholder="Write notes for this month or selected dates..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border p-3 rounded h-28 md:h-32 resize-none"
          />
        </div>
      </div>
    </div>
  );
}