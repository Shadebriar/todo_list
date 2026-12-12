let notes = [];

function addNote(note) {
  notes.push(note);
}

function getNotes() {
    return notes;
}

export { addNote, getNotes };