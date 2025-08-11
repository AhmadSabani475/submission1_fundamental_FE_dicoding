import { notesData } from "../data/data.js";
import './components/navbar.js';
import './components/noteItem.js';
import './components/input-title.js';
import './components/input-body.js';
const notesList = document.querySelector("#noteList");

notesData.forEach((note) => {
  const noteElement = document.createElement("note-item");
  noteElement.setAttribute('title', note.title);
  noteElement.setAttribute('body', note.body);
  notesList.append(noteElement);
});
