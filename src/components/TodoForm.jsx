//#Add Todo

import { useState } from "react";


function TodoForm({onAddTask}){

const [title,setTitle]=useState("");

function handleTitle(event){
    setTitle(event.target.value)

    }

function handleSubmit(event){
    event.preventDefault();

    onAddTask(title)
    setTitle("");
}


    return (
<>
       <form onSubmit={handleSubmit} >

        <input type="text" value={title} onChange={handleTitle} placeholder="Enter todo" />

        <button type="submit">
            Add Todo
        </button>


</form>
        </>
    )
}

export default TodoForm;