import React, { useState, useEffect } from "react";

const Notes = () => {

  const [note, setNote] = useState("");

  
  useEffect(() => {
    const savedNote = localStorage.getItem("calendar-note");
    if (savedNote) {
      setNote(savedNote);
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("calendar-note", note);
  }, [note]);

  const handleClear = () => {
    setNote("");
  };

  return (
    <div className="h-full flex flex-col bg-gray-50 rounded-xl p-4 shadow-sm">
      
      
      <h2 className="text-xl font-semibold mb-3 text-gray-700">
        Notes
      </h2>

      
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your notes here..."
        className="flex-1 resize-none p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      
      <div className="flex justify-between mt-3">
        
        <button
          onClick={handleClear}
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Clear
        </button>

        <span className="text-sm text-gray-500">
          Auto-saved
        </span>

      </div>

    </div>
  );
};

export default Notes;