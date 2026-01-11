import { useEffect, useState } from "react";
import Header from "./components/Header";
import NoteForm from "./components/NoteForm";
import NoteItem from "./components/NoteItem";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("focusspace_notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editText, setEditText] = useState("");

  function addNote(note) {
    setNotes((prevNotes) => [...prevNotes, note]);
    setSearch("");
  }

  function deleteNote(noteId) {
    const ok = window.confirm("Delete this note? This cannot be undone.");
    if (!ok) return;

    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== noteId));
  }

  function updateNote(noteId, updatedFields) {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === noteId ? { ...note, ...updatedFields } : note
      )
    );
  }

  useEffect(() => {
    localStorage.setItem("focusspace_notes", JSON.stringify(notes));
  }, [notes]);

  const filteredNotes = notes.filter((note) => {
    const query = search.toLowerCase();
    const titleMatch = note.title.toLowerCase().includes(query);
    const textMatch = note.text.toLowerCase().includes(query);
    return titleMatch || textMatch;
  });

  return (
    <div className="app">
      <div className="container">
        <Header />

        <NoteForm onAddNote={addNote} />

        <input
          className="search"
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <main className="notes">
          {filteredNotes.length === 0 && (
            <p className="empty">
              {search.trim() === ""
                ? "No notes yet. Add your first note."
                : "No notes match your search."}
            </p>
          )}

          {filteredNotes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              isEditing={editingId === note.id}
              editTitle={editTitle}
              editText={editText}
              onStartEdit={() => {
                setEditingId(note.id);
                setEditTitle(note.title);
                setEditText(note.text);
              }}
              onDelete={() => deleteNote(note.id)}
              onChangeTitle={(e) => setEditTitle(e.target.value)}
              onChangeText={(e) => setEditText(e.target.value)}
              onSave={() => {
                updateNote(note.id, { title: editTitle, text: editText });
                setEditingId(null);
              }}
              onCancel={() => setEditingId(null)}
            />
          ))}
        </main>
      </div>
    </div>
  );
}

export default App;