import React from 'react'
import DateCell from './DateCell'

const CalendarGrid = ({ selectDates, startDate, endDate }) => {

  const days = Array.from({ length: 31 }, (_, i) => i + 1)

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <div className="w-full">
      
      
      <div className="grid grid-cols-7 text-center font-semibold mb-2">
        {weekDays.map((day) => (
          <div key={day} className="py-2 text-gray-600">
            {day}
          </div>
        ))}
      </div>

      
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => (
          <DateCell
            key={day}
            day={day}
            selectDates={selectDates}
            startDate={startDate}
            endDate={endDate}
          />
        ))}
      </div>

    </div>
  )
}

export default CalendarGrid