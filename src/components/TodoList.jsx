// Todo List

import TodoItem from "./TodoItem";
function TodoList({ tasks,onToggleTask, onDeleteTask, onEditTask, onShowToast }){

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
        (task) => task.completed
    ).length;

    const pendingTasks = tasks.filter(
        (task) => !task.completed
    ).length;

    return (
        <div>

        <h1>Todo List </h1>
        <ul>
        {tasks.map((task)=> (
            <TodoItem key={task.id} task={task} onToggleTask={onToggleTask} onDeleteTask={onDeleteTask} onEditTask={onEditTask} onShowToast={onShowToast}/>
        ))}
        </ul>
        
        <h3>Total: {totalTasks}</h3>
        <h3>Completed: {completedTasks}</h3>
        <h3>Not Completed: {pendingTasks}</h3>

        </div>
    )
}

export default TodoList;




