import { getNotes } from "./notes.js";
import { removeNote } from "./notes.js";
import { toggleCompleted } from "./notes.js";

// Clear any existing notes before rendering the board.
function renderBoard() {
    // Selects the board element from template.html.
    const board =  document.querySelector(".board");
    // Check if the board element exists.
    if (!board) {
        // Logs an error message if the board element is not found.
        console.error("Board element not found");
        // Exits the function.
        return;
    }
    // Clears any existing notes from the board before rendering new ones.
    board.replaceChildren();

    // Creates a note card for each note in the notes array.
    getNotes().forEach((note) => {

    // Creates a div that represents a note card.
    const noteCard = document.createElement("div");
    noteCard.classList.add("note-card");
    noteCard.dataset.noteId = note.id; // Sets a data attribute for the note's ID.
    noteCard.classList.toggle("completed", note.completed); // Adds a "completed" class if the note is marked as completed.


    // Creates a delete button for the note card.
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    // Sets a data attribute for the delete button's action.
    deleteButton.dataset.action = "delete";
    // Adds an event listener to the delete button that removes the note and re-renders the board when clicked.
    deleteButton.addEventListener("click", () => {
        // Calls the removeNote function to delete the note with the specified ID.
        removeNote(note.id);
        renderBoard();
    });

    const toggleCompletedCheckbox = document.createElement("input");
    toggleCompletedCheckbox.type = "checkbox";
    toggleCompletedCheckbox.dataset.action = "toggleCompleted";
    toggleCompletedCheckbox.checked = note.completed;
    toggleCompletedCheckbox.addEventListener("change", () => {
        toggleCompleted(note.id);
        renderBoard();
    });

    // Creates an h3 element for the note's name.
    const noteName = document.createElement("h3");
    noteName.textContent = note.name;
    
    // Creates a p element for the note's description.
    const noteDescription = document.createElement("p");
    noteDescription.textContent = note.description;
    
    // Creates a p element for the note's due date.
    const noteDueDate = document.createElement("p");
    noteDueDate.textContent = note.dueDate;

    // Creates a p element for the note's priority.
    const notePriority = document.createElement("p");
    notePriority.textContent = note.priority;
    
    // Creates a ul element for the note's tasks.
    const noteTasks = document.createElement("ul");
    // Checks if the note has tasks.
    if (Array.isArray(note.tasks)) {
        // Iterates over each task in the note's tasks array.
        note.tasks.forEach((task) => {
            // Creates an li element for each task.
            const taskItem = document.createElement("li");
            // Sets the text content of the li element to the task.
            taskItem.textContent = task;
            // Appends the li element to the ul element.
            noteTasks.appendChild(taskItem);
        });
    }

    // Appends all the created elements to the note card.
    noteCard.appendChild(noteName);
    noteCard.appendChild(noteDescription);
    noteCard.appendChild(noteDueDate);
    noteCard.appendChild(notePriority);
    noteCard.appendChild(noteTasks);
    noteCard.appendChild(deleteButton);
    noteCard.appendChild(toggleCompletedCheckbox);

    // Appends the note card to the board.
    board.appendChild(noteCard);
    });
};

 export { renderBoard };
