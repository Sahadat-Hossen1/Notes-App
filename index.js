const takingNotes= document.getElementById('takingNotes');
let Container= document.getElementById('container');
takingNotes.addEventListener('click',()=>{

  handleCreateNotes()
})
function handleCreateNotes(){
    // Create elements
     const div= document.createElement('div');
     const p= document.createElement('p')
     const Delete=document.createElement('button')
    // add text and atributes  in the elements
    p.setAttribute('contenteditable','true');
     Delete.innerHTML='Delete Note';
     // adding css in the created tag
     div.classList.add('w-full','max-w-96','min-h-[200px]','my-4' ,'flex','justify-between','rounded-2xl','bg-blue-500','p-8');
     p.classList.add('bg-white','text-gray-400','w-4/5')
    Delete.classList.add(
  
  'text-xl',
  'bg-white',
  'px-4',
  'py-3',
  'rounded-3xl',
  'text-amber-800',
  'hover:bg-amber-800',
  'hover:text-white',
  'transition-all',
  'delay-100',
  'my-4',
  'mx-8'
);

//showing the creating elements
     Container.appendChild(div);
     div.appendChild(p)
     div.appendChild(Delete)
// p.addEventListener('input',()=>{
//   console.log(p.innerText);
  
// })
p.addEventListener('input', () => {
    console.log(p.innerText);
});

    }