// notes.js

//Empty array to store notes
let notes = [];
//Function to add a note to the array
function addNote(note) {
    notes.push(note);
}
//Function to show all the notes in the array
function getNotes() {
    return notes;
}

// Function to update a note using its ID.
function updateNote(id, updatedNote) {
    const noteIndex = notes.findIndex(note => note.id === id);
    if (noteIndex !== -1) {
        notes[noteIndex] = { ...notes[noteIndex], ...updatedNote };
    }
}

//Function to remove a note from the array using its ID
function removeNote(id) {
    notes = notes.filter(note => note.id !== id);
}
// Function to toggle the complete status of a note using its ID
function toggleCompleted(id) {
    const note = notes.find(note => note.id === id);
    if (note) {
        note.completed = !note.completed;
    }
}
// Function to clear all completed notes from the array
function clearCompletedNotes() {
    notes = notes.filter(note => note.completed === false);
}

export { addNote, getNotes, removeNote, toggleCompleted, updateNote, clearCompletedNotes };