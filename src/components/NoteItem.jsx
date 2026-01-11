function NoteItem({
  note,
  isEditing,
  editTitle,
  editText,
  onStartEdit,
  onDelete,
  onChangeTitle,
  onChangeText,
  onSave,
  onCancel,
}) {
  return (
    <div className="note">
      {isEditing ? (
        <>
          <input className="input" type="text" value={editTitle} onChange={onChangeTitle} />
          <textarea className="textarea" value={editText} onChange={onChangeText} />

          <div className="actions">
            <button className="btn primary" onClick={onSave}>Save</button>
            <button className="btn" onClick={onCancel}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <h3 className="noteTitle">{note.title}</h3>
          <p className="noteText">{note.text}</p>

          <div className="actions">
            <button className="btn" onClick={onStartEdit}>Edit</button>
            <button className="btn danger" onClick={onDelete}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}

export default NoteItem;