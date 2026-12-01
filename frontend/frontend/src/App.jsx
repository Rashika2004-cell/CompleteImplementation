import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
const App = () => {

  //const [notes, setNotes]= useState( [ {title:"test title 1", description:"test description 1"}, {title:"test title 2", description:"test description 2"},
    //       {title:"test title 3", description:"test description 3"},{title:"test title 4", description:"test description 4"} ] )
  
const [notes, setNotes]= useState( [ ] )
  
function fetchNotes()
{
axios.get('http://localhost:3000/api/notes')
.then((res)=>{ 
  console.log(res.data.notes);
setNotes(res.data.notes)

}) // Bapis se api call na kre,, na function brr brr rerender na kre esliye useEffect ko use krte h
}

useEffect(()=>{
  fetchNotes();
}, [])

function handlerSubmit(e)
{
e.preventDefault();

const {title,description}= e.target.elements

console.log(title.value,description.value)

axios.post("http://localhost:3000/api/notes" ,{
  title:title.value,
  description:description.value
})
.then((res)=>{
  console.log(res.data)

  fetchNotes(); // reload kiye bina get data h function me to direct data ko de dega
  //data post hote hi fetch kr dega2
})



}

function deleteNote(noteId)
{
console.log(noteId)

axios.delete("http://localhost:3000/api/notes/"+noteId )
.then((res)=>{
 console.log(res.data)
fetchNotes(); //bache huye notes ko show kr deta h

})


}

  return (
  <> 
<form className="note-created-form" onSubmit={handlerSubmit}>
 <input name="title" type='text' placeholder='Enter title'></input>
<input name='description' type='text' placeholder='Enter description'></input>
<button>Create note</button>

</form>

  <div className="notes">
{
   notes.map( (ele)=>{  // notes array ke har note ke liye map chalega
   return (
     <div className="note" key={ele._id}>
  <h1>{ele.title}</h1>
  <p>{ele.description}</p>
  <button onClick={()=>{deleteNote(ele._id)}} >Delete note</button>
 </div>
   )
   })
  }  
  </div>
  
   </>
  )
}
export default App
