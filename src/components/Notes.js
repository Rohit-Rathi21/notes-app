import React, { useState, useEffect } from "react";

function Notes() {

  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    const savedNotes = JSON.parse(localStorage.getItem("notes"));
    if (savedNotes) setNotes(savedNotes);
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {

    if (text === "") return;

    const newNote = {
      id: Date.now(),
      text: text
    };

    setNotes([...notes, newNote]);
    setText("");
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div>

      <h2>My Notes</h2>

      <input
        type="text"
        placeholder="Write a note..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addNote}>Add</button>

      {notes.map(note => (
        <div key={note.id}>

          {note.text}

          <button onClick={() => deleteNote(note.id)}>
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default Notes;