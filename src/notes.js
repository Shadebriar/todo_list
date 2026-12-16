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
    //Find the index of the note with the given ID
    const noteIndex = notes.findIndex(note => note.id === id);
    //If the note is found, update it with the new values
    if (noteIndex !== -1) {
        // Merge the existing note with the updated values
        notes[noteIndex] = { ...notes[noteIndex], ...updatedNote };
    }
}

//Function to remove a note from the array using its ID
function removeNote(id) {
    //Filter out the note with the given ID from the notes array
    notes = notes.filter(note => note.id !== id);
}
// Function to toggle the complete status of a note using its ID
function toggleCompleted(id) {
    // Find the note with the given ID
    const note = notes.find(note => note.id === id);
    // If the note is found, toggle its completed status
    if (note) {
        note.completed = !note.completed;
    }
}
// Function to clear all completed notes from the array
function clearCompletedNotes() {
    // Filter out the completed notes from the notes array
    notes = notes.filter(note => note.completed === false);
}

export { addNote, getNotes, removeNote, toggleCompleted, updateNote, clearCompletedNotes };