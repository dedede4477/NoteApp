import {useState } from 'react'
import AddNote from './componets/AddNote';
import ListNote from './componets/ListNote';

function App() {
  const [notes, setNotes] = useState([]);



  return (
    <div>
      <AddNote notes={notes} setNotes={setNotes} />
      <ListNote notes={notes} setNotes={setNotes} />
    </div >
  )
}



export default App