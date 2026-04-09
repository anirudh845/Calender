import React from "react";
import Hero from "./components/Hero";
import Calendar from "./components/Calendar";
import Notes from "./components/Notes";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">

      {/* Main Container */}
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        
        {/* Layout */}
        <div className="flex flex-col lg:flex-row">

          {/* Hero Section */}
          <Hero />

          {/* Right Section (Calendar + Notes) */}
          <div className="flex flex-col lg:flex-row w-full">
            
            {/* Calendar */}
            <Calendar />

            {/* Notes */}
            <div className="w-full lg:w-1/2 p-4">
              <Notes />
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}

export default App;