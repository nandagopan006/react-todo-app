
import TodoForm from "./components/TodoForm";

import TodoList from "./components/TodoList";
import { useState,useEffect,useRef } from "react";
 
function App(){

  const [tasks, setTasks] = useState(()=>{

    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [toast, setToast] = useState("");
  const notifiedTasks = useRef(new Set());

  function addTask(title,deadline){

    if (!title.trim()) {
      showToast("Title cannot be empty!");
      return false;
    }

    const isDuplicate = tasks.some(
      (task) => task.title.trim().toLowerCase() === title.trim().toLowerCase()
    );

    if (isDuplicate) {
      showToast("Task with this title already exists!");
      return false;
    }

    const newTask={
      id:Date.now(),
      title:title,
      completed:false,
      deadline:deadline
    };


    setTasks((prevTasks) =>[...prevTasks,newTask]);

    return true;
  }
   function toggleTask(id){

    setTasks((prevTasks)=>
    
      prevTasks.map((task)=>
      task.id === id ? {...task, completed: !task.completed} :task

      )

    );

    }


    function deleteTask(id) {

      setTasks((prevTasks)=> 
      prevTasks.filter((task)=> task.id !== id));

}
    function showToast(message) {
      setToast(message);

      setTimeout(() => {
        setToast("");
      }, 3000);
    }

    function editTask(id, newTitle) {

      if (!newTitle.trim()) {
        showToast("Title cannot be empty!");
        return false;
      }

      const isDuplicate = tasks.some(
        (task) =>
          task.id !== id &&
          task.title.trim().toLowerCase() === newTitle.trim().toLowerCase()
      );

      if (isDuplicate) {
        showToast("Task with this title already exists!");
        return false;
      }

      setTasks((prevTasks) =>
      prevTasks.map((task)=>
        task.id === id ? {...task,title:newTitle}: task

      ))

      return true;
}
useEffect(() => {

    const interval = setInterval(() => {

        tasks.forEach((task) => {

            const deadline = new Date(task.deadline);
            const now = new Date();

            if (
                now > deadline &&
                !notifiedTasks.current.has(task.id)
            ) {
                notifiedTasks.current.add(task.id);

                setToast(`Deadline passed: ${task.title}`);

                setTimeout(() => {
                    setToast("");
                }, 3000);
            }

        });

    }, 1000);

    return ()=>{
      clearInterval(interval)
    }

}, [tasks]);

 useEffect(()=>{

      localStorage.setItem("tasks",JSON.stringify(tasks));
    },[tasks])

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.filter((task) => !task.completed).length;

  return (
    <>
    <h1>Todo App</h1>

    <div className="stats">
      <span>Total: {totalTasks}</span>
      <span>Completed: {completedTasks}</span>
      <span>Not Completed: {pendingTasks}</span>
    </div>

    <TodoForm onAddTask={addTask}/>
    <TodoList tasks={tasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              onEditTask={editTask}
              onShowToast={showToast}
    />
    {toast && <h2 className="toast">{toast}</h2>}
    
    </>
  )
}



export default App;


