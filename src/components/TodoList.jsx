// Todo List
import TodoItem from "./TodoItem";
function TodoList({ tasks }){

    return (
        <div>

        <h1>Todo List </h1>
        <TodoItem />
        <h2>total Tasks :{tasks.length}</h2>

        </div>
    )
}

export default TodoList;




