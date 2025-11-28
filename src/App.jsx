import { useState, useEffect } from "react";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add or update
  const handleAddNote = () => {
    if (!input.trim()) return;

    if (editId) {
      setNotes(
        notes.map((note) =>
          note.id === editId ? { ...note, text: input } : note
        )
      );
      setEditId(null);
    } else {
      setNotes([...notes, { id: Date.now(), text: input }]);
    }

    setInput("");
  };

  // Edit note
  const handleEdit = (note) => {
    setInput(note.text);
    setEditId(note.id);
  };

  // Delete note
  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div className="container">
      <h1>Student Notes App</h1>

      <div className="input-row">
        <input
          type="text"
          placeholder="Enter your note"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleAddNote}>
          {editId ? "Update Note" : "Add Note"}
        </button>
      </div>

      <h2>Your Notes</h2>

      {notes.length === 0 ? (
        <p>No notes available.</p>
      ) : (
        notes.map((note) => (
          <div className="note" key={note.id}>
            <span>{note.text}</span>
            <div>
              <button className="edit-btn" onClick={() => handleEdit(note)}>
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(note.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
