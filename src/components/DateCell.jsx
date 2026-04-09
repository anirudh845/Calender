import React from 'react'

const DateCell = ({ day, selectDates, startDate, endDate }) => {

  const isStart = day === startDate
  const isEnd = day === endDate
  const isInRange = startDate && endDate && day > startDate && day < endDate

  let bgColor = "bg-white"

  if (isStart || isEnd) {
    bgColor = "bg-blue-600 text-white"
  } else if (isInRange) {
    bgColor = "bg-blue-200"
  }

  return (
    <div
      onClick={() => selectDates(day)}
      className={`h-14 flex items-center justify-center rounded-lg border cursor-pointer transition 
      ${bgColor} hover:bg-blue-100`}
    >
      {day}
    </div>
  )
}

export default DateCell