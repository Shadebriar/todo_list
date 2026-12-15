import './styles.css';
import { createNote } from './todo.js';
import { addNote, getNotes, updateNote, removeNote, toggleCompleted, clearCompletedNotes } from './notes.js';
import { renderBoard } from './boardUI.js';

renderBoard();