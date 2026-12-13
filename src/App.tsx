import { useState} from "react"
import AddNote from "./Components/AddNote";
import DisplayNote from "./Components/DisplayNote";

const App = () => {

  const [notes, setNotes] = useState([]);

  
  return (
    <div className="flex flex-col items-center">
      <h1 className="p-8 font-bold text-xl underline underline-offset-1">Note List</h1>
<AddNote notes = {notes} setNotes = {setNotes}  />
<DisplayNote notes = {notes} setNotes = {setNotes}/>
    </div>
  )
}

export default App