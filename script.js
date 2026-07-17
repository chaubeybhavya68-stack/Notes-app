const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

displayNotes();

addBtn.addEventListener("click", function () {

    let note = noteInput.value.trim();

    if (note === "") {
        alert("Please write a note!");
        return;
    }

    notes.push(note);

    saveNotes();

    displayNotes();

    noteInput.value = "";

});

function displayNotes() {

    notesContainer.innerHTML = "";

    notes.forEach(function (note, index) {

        let noteCard = document.createElement("div");

        noteCard.className = "note";

        noteCard.innerHTML = `
            <p>${note}</p>

            <div class="buttons">
                <button class="delete" onclick="deleteNote(${index})">
                    Delete
                </button>
            </div>
        `;

        notesContainer.appendChild(noteCard);

    });

}

function deleteNote(index) {

    notes.splice(index, 1);

    saveNotes();

    displayNotes();

}

function saveNotes() {

    localStorage.setItem("notes", JSON.stringify(notes));

}