//#Add Todo

import { useState } from "react";


function TodoForm({onAddTask}){

const [title,setTitle]=useState("");
const [deadline, setDeadline] = useState("");

function handleTitle(event){
    setTitle(event.target.value)

    }

function handleSubmit(event){
    event.preventDefault();

    const added = onAddTask(title,deadline)

    if (added) {
        setTitle("");
        setDeadline("")
    }
}
function handleDeadline(event){
    setDeadline(event.target.value)
}

    return (
       <form onSubmit={handleSubmit} >

        <input type="text" value={title} onChange={handleTitle} placeholder="Enter todo" />
        <input type="datetime-local" value={deadline} onChange={handleDeadline}/>
        <button type="submit">
            Add Todo
        </button>


</form>
        
    )
}

export default TodoForm;