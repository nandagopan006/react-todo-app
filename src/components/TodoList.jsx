// Todo List

import TodoItem from "./TodoItem";
function TodoList({ tasks,onToggleTask, onDeleteTask, onEditTask, onShowToast }){

    return (
        <div>

        <h1>Todo List </h1>
        <ul>
        {tasks.map((task)=> (
            <TodoItem key={task.id} task={task} onToggleTask={onToggleTask} onDeleteTask={onDeleteTask} onEditTask={onEditTask} onShowToast={onShowToast}/>
        ))}
        </ul>

        </div>
    )
}

export default TodoList;




