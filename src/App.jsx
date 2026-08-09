
import TodoForm from "./components/TodoForm";

import TodoList from "./components/TodoList";
import { useState } from "react";
 
function App(){

  const [tasks, setTasks] = useState([]);

  function addTask(title){

    const newTask={
      id:Date.now(),
      title:title,
      completed:false
    };

    setTasks((prevTasks) =>[...prevTasks,newTask]);
  }

  return (
    <>
    <h1>Todo App</h1>

    <TodoForm onAddTask={addTask}/>
    <TodoList tasks={tasks} />
    
    </>
  )
}



export default App;


