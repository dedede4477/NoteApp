import React, { useState } from 'react'

const AddNote = ({notes, setNotes}) => {
    const [text, setText] = useState("");
    const handleAddNote = () => {
        
        if (!text.trim()) return;
        setNotes([...notes, { id: Date.now(), text: text }]);
        setText("");
      };
    return (
          <div className="flex flex-col">
        <input 
            value={text}
            // pass the text the user types in the input field to the newTask state variable
            onChange={e=>setText(e.target.value)}
            className="border-2 rounded p-1 border-gray-300" 
            type="text" 
            placeholder="Add a task..." 
        />
        <button 
            className="bg-teal-500 px-2 py-1 rounded cursor-pointer"
            onClick={handleAddNote}
        >Add New Task</button>
    </div>
    )
}

export default AddNote