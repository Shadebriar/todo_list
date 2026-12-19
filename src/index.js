//Index.js
import './styles.css';
import { createNote } from './todo.js';
import { addNote, getNotes, updateNote, removeNote, toggleCompleted, clearCompletedNotes } from './notes.js';
import { renderBoard } from './boardUI.js';

const addNoteBtn = document.getElementById ('addNoteBtn');
const noteForm = document.getElementById ('noteForm');

document.querySelector("#addNoteBtn")?.addEventListener("click", () => {
    if (!noteForm || !addNoteBtn)
        return;

    noteForm.hidden = false;

    addNoteBtn.hidden = true;
});

renderBoard();