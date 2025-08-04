// const takingNotes = document.getElementById("takingNotes");
// let Container = document.getElementById("container");
// let Notes = JSON.parse(localStorage.getItem("Notes")) || [];
// takingNotes.addEventListener("click", () => {
//   handleCreateNotes();
// });
// function handleCreateNotes(notesTaking = "") {
//   const  id=`note-${Date.now()}`
//   // Create elements
//   const div = document.createElement("div");
//   const span =document.createElement('span')
//   const p = document.createElement("p");
//   const Delete = document.createElement("button");
//   // add text and atributes  in the elements
//   span.innerHTML=id;
//   p.setAttribute("contenteditable", "true");

//   p.innerHTML=notesTaking;
//   Delete.innerHTML = "Delete Note";
//   // adding css in the created tag
//   div.classList.add(
//     "w-full",
//     "max-w-96",
//     "min-h-[200px]",
//     "my-4",
//     "flex",
//     "justify-between",
//     "rounded-2xl",
//     "bg-blue-500",
//     "p-8"
//   );
//   p.classList.add("bg-white", "text-gray-400", "w-4/5");
//   Delete.classList.add(
//     "text-xl",
//     "bg-white",
//     "px-4",
//     "py-3",
//     "rounded-3xl",
//     "text-amber-800",
//     "hover:bg-amber-800",
//     "hover:text-white",
//     "transition-all",
//     "delay-100",
//     "my-4",
//     "mx-8"
//   );

//   //showing the creating elements
//   Container.appendChild(div);
//   // div.appendChild(span)
//   div.appendChild(p);
//   div.appendChild(Delete);
//   p.addEventListener("input", () => {
//     toSaveNotes();
//   });
//   Delete.addEventListener("click", () => {
//     alert("notes removed");
//     div.remove();
//     toSaveNotes();
//   });
// }
// const toSaveNotes = () => {
//   let AllNotes = document.querySelectorAll("#container p");

//   let data = [];
//   AllNotes.forEach((note) => {
//     data.push(note.innerText);
//   });
//   localStorage.setItem("Notes", JSON.stringify(data));
// };
// const toLoadNotes=()=>{
//   Notes.forEach(note=>{
//     handleCreateNotes(note)
//   })
// }
// window.onload=()=>{
//   toLoadNotes()
// }
const takingNotes = document.getElementById("takingNotes");
let Container = document.getElementById("container");
let Notes = JSON.parse(localStorage.getItem("Notes")) || [];
takingNotes.addEventListener("click", () => {
  handleCreateNotes();
});
function handleCreateNotes(notesTaking = "") {
  const id = `Taking Note On:${new Date()}`;
  // Create elements
  const div = document.createElement("div");
  const p = document.createElement("p");
  const Delete = document.createElement("button");
  const idSpan = document.createElement("span"); // New element to display the ID

  // add text and attributes in the elements
  div.setAttribute("id", id);
  idSpan.textContent = `ID: ${id}`; // Set the text content for the ID
  p.setAttribute("contenteditable", "true");
  p.innerHTML = notesTaking;
  Delete.innerHTML = "Delete";

  // adding css in the created tag
  div.classList.add(
    "relative",
    "bg-white",
    "p-6",
    "rounded-xl",
    "shadow-md",
    "hover:shadow-lg",
    "transition-shadow",
    "duration-300",
    "min-h-[150px]",
    "flex",
    "flex-col",
    "gap-2"
  );
  idSpan.classList.add(
    "text-xs",
    "text-gray-500",
    "bg-gray-100",
    "px-2",
    "py-1",
    "rounded-full",
    "w-fit"
  );
  p.classList.add(
    "w-full",
    "h-full",
    "outline-none",
    "text-gray-800",
    "text-base"
  );
  Delete.classList.add(
    "absolute",
    "bottom-4",
    "right-4",
    "bg-red-500",
    "text-white",
    "text-xs",
    "font-bold",
    "px-3",
    "py-1",
    "rounded-full",
    "hover:bg-red-600",
    "transition-colors",
    "duration-300"
  );

  // showing the creating elements
  Container.appendChild(div);
  div.appendChild(idSpan); // Append the ID span first
  div.appendChild(p);
  div.appendChild(Delete);

  p.addEventListener("input", () => {
    toSaveNotes();
  });
  Delete.addEventListener("click", () => {
    alert("notes removed");
    div.remove();
    toSaveNotes();
  });
}
const toSaveNotes = () => {
  let AllNotes = document.querySelectorAll("#container p");
  let data = [];
  AllNotes.forEach((note) => {
    data.push(note.innerText);
  });
  localStorage.setItem("Notes", JSON.stringify(data));
};
const toLoadNotes = () => {
  Notes.forEach((note) => {
    handleCreateNotes(note);
  });
};
window.onload = () => {
  toLoadNotes();
};