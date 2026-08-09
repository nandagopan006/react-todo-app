// Todo List

import TodoItem from "./TodoItem";
function TodoList({ tasks,onToggleTask }){

    return (
        <div>

        <h1>Todo List </h1>
        {tasks.map((task)=> (
            <TodoItem key={task.id} task={task} onToggleTask={onToggleTask}/>
        ))}
        
        <h2>total Tasks :{tasks.length}</h2>

        </div>
    )
}

export default TodoList;




