import { useEffect, useState } from "react"

const AddNote = ({notes, setNotes}) => {
    const [text, setText] = useState("");
    // useEffect(() => {
    //     localStorage.setItem("notes", JSON.stringify(notes))
    // }, [notes])
   

   
    const HandleAddNote = () => {
    if (!text.trim()) return{

    }

    setNotes([
        ...notes,
        {id: Date.now(), 
            text: text,
        completed: false,
      createdAt: Date.now()}
    ]);

    setText("")
  }
  return (
    <div className="flex flex-col item-center">
        <input 
      value={text}
      onChange={e => setText(e.target.value)}
        className= "border-2 border-black-600" 
        type="text" placeholder = "New Task"
        
        
        />
        
       <button className="bg-stone-300 px-2 py-1  rounded cursor-pointer" onClick={HandleAddNote}>Add Note</button>
        

    </div>
  )
}

export default AddNote