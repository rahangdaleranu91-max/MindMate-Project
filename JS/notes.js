const notesForm = document.getElementById("notesForm");

const noteTitle = document.getElementById("noteTitle");
const noteSubject = document.getElementById("noteSubject");
const noteContent = document.getElementById("noteContent");

const notesList = document.getElementById("notesList");
const searchNotes = document.getElementById("searchNotes");
const filterSubject = document.getElementById("filterSubject");
const emptyNotes = document.getElementById("emptyNotes");
const cancelEditBtn = document.getElementById("cancelEditBtn");

let notes = JSON.parse(localStorage.getItem("mindmateNotes")) || [];

let editNoteId = null;





// Display Notes
function displayNotes() {

    notesList.innerHTML = "";

    const searchValue = searchNotes.value.toLowerCase().trim();
    const selectedSubject = filterSubject.value;

   
const filteredNotes = notes.filter(function(note) {

    const matchesSearch =
        note.title.toLowerCase().includes(searchValue) ||
        note.subject.toLowerCase().includes(searchValue) ||
        note.content.toLowerCase().includes(searchValue);

    const matchesSubject =
        selectedSubject === "all" ||
        note.subject === selectedSubject;

    return matchesSearch && matchesSubject;
});


    emptyNotes.style.display =
        filteredNotes.length === 0 ? "block" : "none";

    filteredNotes.forEach(function(note) {

        const card = document.createElement("div");
        card.className = "note-card";

        const title = document.createElement("h3");
        title.textContent = note.title;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + note.subject;

        const date = document.createElement("small");

if (note.createdAt) {
    date.textContent = "Created: " +
        new Date(note.createdAt).toLocaleString();
} else {
    date.textContent = "Date not available";
}

date.className = "note-date";

        const content = document.createElement("p");
        content.textContent = note.content;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-note";

        editBtn.addEventListener("click", function() {
            noteTitle.value = note.title;
            noteSubject.value = note.subject;
            noteContent.value = note.content;

            editNoteId = note.id;

            document.getElementById("saveNoteBtn").textContent = "Update Note";
            cancelEditBtn.style.display = "block";
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-note";

        deleteBtn.addEventListener("click", function() {

            notes = notes.filter(function(item) {
                return item.id !== note.id;
            });

            saveNotes();
            displayNotes();
        });

        card.appendChild(title);
card.appendChild(subject);
card.appendChild(date);
card.appendChild(content);
card.appendChild(editBtn);
card.appendChild(deleteBtn);

        notesList.appendChild(card);
    });
}

// Save Notes
function saveNotes() {
    localStorage.setItem("mindmateNotes", JSON.stringify(notes));
}

// Add and Update Notes
notesForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = noteTitle.value.trim();
    const subject = noteSubject.value;
    const content = noteContent.value.trim();

    if (editNoteId !== null) {

        const selectedNote = notes.find(function(note) {
            return note.id === editNoteId;
        });

        selectedNote.title = title;
        selectedNote.subject = subject;
        selectedNote.content = content;

        editNoteId = null;

        document.getElementById("saveNoteBtn").textContent = "Add Note";

    } else {

        const newNote = {
            id: Date.now(),
            title: title,
            subject: subject,
            content: content,
            createdAt: new Date().toISOString()

        };

        notes.push(newNote);
    }

    saveNotes();
    displayNotes();

    notesForm.reset();
});


cancelEditBtn.addEventListener("click", function() {

    notesForm.reset();
    cancelEditBtn.style.display = "none";

    editNoteId = null;

    document.getElementById("saveNoteBtn").textContent = "Add Note";

    cancelEditBtn.style.display = "none";
});


// Search Notes
searchNotes.addEventListener("input", function() {
    displayNotes();
});

filterSubject.addEventListener("change", function() {
    displayNotes();
});

// Load Saved Notes
displayNotes();
