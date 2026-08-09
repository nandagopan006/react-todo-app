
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
   function toggleTask(id){

    setTasks((prevTasks)=>
    
      prevTasks.map((task)=>
      task.id == id ? {...task, completed: !task.completed} :task

      )

    );

    }
    function deleteTask(id) {

      setTasks((prevTasks)=> 
      prevTasks.filter((task)=> task.id !== id));

}
    function editTask(id, newTitle) {
      setTasks((prevTasks) =>
      prevTasks.map((task)=>
        task.id === id ? {...task,title:newTitle}: task
       
      ))

}

  return (
    <>
    <h1>Todo App</h1>

    <TodoForm onAddTask={addTask}/>
    <TodoList tasks={tasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              onEditTask={editTask}
    />
    
    </>
  )
}



export default App;


