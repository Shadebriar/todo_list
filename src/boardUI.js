import { getNotes, removeNote, addNote, updateNote, toggleCompleted } from "./notes.js";
import { createNote } from "./todo.js";

// Clear any existing notes before rendering the board.
function renderBoard() {
    const board =  document.querySelector(".board");
    if (!board) {
        console.error("Board element not found");
        return;
    }
    // Clears any existing notes from the board before rendering new ones.
    board.replaceChildren();

    // Creates a note card for each note in the notes array.
    getNotes().forEach((note) => {

    // Creates a div that represents a note card.
    const noteCard = document.createElement("div");
    noteCard.classList.add("note-card");
    noteCard.dataset.noteId = note.id; 
    noteCard.classList.toggle("completed", note.completed); 

    const x = note.x ?? 0;
    const y = note.y ?? 0;
    noteCard.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    let drag = null; 
    
    noteCard.addEventListener("pointerdown", (event) => {
        if (event.target.closest("button, input[type='checkbox']")){
        return;
    }
        drag = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            originX: x,
            originY: y,
            currentX: x,
            currentY: y,
        };
    noteCard.setPointerCapture(event.pointerId);
    });

    noteCard.addEventListener("pointermove", (event) =>{
        if(!drag || event.pointerId !== drag.pointerId)
            return;

        drag.currentX = drag.originX + (event.clientX - drag.startX);
        drag.currentY = drag.originY + (event.clientY - drag.startY);

        noteCard.style.transform = `translate3d(${drag.currentX}px, ${drag.currentY}px, 0)`;
    });

    const finishDrag = (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    
    const { currentX, currentY, pointerId } = drag;
    drag = null;
    
    if (noteCard.hasPointerCapture(pointerId)) {
        noteCard.releasePointerCapture(pointerId);
    }
    updateNote(note.id, { x: currentX, y: currentY });
};

noteCard.addEventListener("pointerup", finishDrag);
noteCard.addEventListener("pointercancel", finishDrag);

    // Creates a delete button for the note card.
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.addEventListener("click", () => {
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

    // Creates an h3element for the note's name.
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
    if (Array.isArray(note.tasks)) {
        note.tasks.forEach((task) => {
            const taskItem = document.createElement("li");
            taskItem.textContent = task;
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
