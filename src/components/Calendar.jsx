import React, { useState } from 'react'
import CalendarGrid from './CalendarGrid'

const Calendar = () => {

    const [startDate, setStartDate] = useState(null)
    const [endDate, setEndDate] = useState(null)

    const selectDates = (day) => {  
        
        if(!startDate){
            setStartDate(day)
        }

        else if(!endDate){
            if(day < startDate){
                setStartDate(day)
            }

            else{
                setEndDate(day)
            }
        }

        else{
            setStartDate(day)
            setEndDate(null)
        }
    }

  return (
    <div className="p-4 w-full lg:w-1/2">
      
      <CalendarGrid 
        selectDates={selectDates}   
        startDate={startDate}    
        endDate={endDate}        
      />

    </div>
  )
}

export default Calendar