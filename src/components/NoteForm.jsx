import { useState } from "react";

function NoteForm({ onAddNote }) {
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (title.trim() === "" && text.trim() === "") {
            setError("Please write a title or some text before adding a note.");
            return;
        }

        const newNote = {
            id: Date.now(),
            title,
            text,
        };


        onAddNote(newNote);
        setError("");

        setTitle("");
        setText("");
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                className="input"
                type="text"
                placeholder="Note title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                className="textarea"
                placeholder="Write your note..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button className="btn primary" type="submit">
                Add note
            </button>

            {error && <p className="error">{error}</p>}
        </form>
    );
}

export default NoteForm;