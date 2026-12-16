//Index.js
import './styles.css';
import { createNote } from './todo.js';
import { addNote, getNotes, updateNote, removeNote, toggleCompleted, clearCompletedNotes } from './notes.js';
import { renderBoard } from './boardUI.js';

const firstNote = createNote(
    "Defeat the Weekly Bug",
    "Trace why the modal closes early",
    "2026-12-18",
    "High",
    ["Reproduce on click", "Check event bubbling"]
);

const secondNote = createNote(
    "Clear Board Layout Quest",
    "Verify grid spacing on desktop and mobile",
    "2026-12-16",
    "Medium",
    ["Check overflow", "Test empty state"]
);

addNote(firstNote);
addNote(secondNote);
toggleCompleted(secondNote.id);

renderBoard();