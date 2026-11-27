import React, { useEffect } from 'react'

const ListNote = ({ notes, setNotes }) => {
    useEffect(() => {
        const saved = localStorage.getItem("notes");
        if (saved) setNotes(JSON.parse(saved));
    }, []);
    const deleteNote = (id) => {
        setNotes(notes.filter((note) => note.id !== id));
    };
    return (
        <div>
            <ul>
                {notes.map((note) =>
                (
                    <li key={note.id}>{note.text}<button onClick={() => deleteNote(note.id)}>🗑️</button></li>
                ))}
            </ul>


        </div >
    )
}

export default ListNote