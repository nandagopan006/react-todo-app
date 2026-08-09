// Todo List

import TodoItem from "./TodoItem";
function TodoList({ tasks,onToggleTask, onDeleteTask, onEditTask }){

    return (
        <div>

        <h1>Todo List </h1>
        <ul>
        {tasks.map((task)=> (
            <TodoItem key={task.id} task={task} onToggleTask={onToggleTask} onDeleteTask={onDeleteTask} onEditTask={onEditTask}/>
        ))}
        </ul>
        
        <h2>total Tasks :{tasks.length}</h2>

        </div>
    )
}

export default TodoList;




