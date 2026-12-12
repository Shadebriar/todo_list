let notes = [];

function addNote(note) {
  notes.push(note);
}

function getNotes() {
    return notes;
}

function removeNote(id) {
    notes = notes.filter(note => note.id !== id);
}

export { addNote, getNotes, removeNote };