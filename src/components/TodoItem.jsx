// Todo Item

function TodoItem({task, onToggleTask,onDeleteTask}){



    return (
        <>
        <h1>Todo items</h1>
        <li>
        <ul>{task.title}</ul>
        <button onClick={()=> onToggleTask(task.id) }>
            {task.completed ? "Undo" : "Complete"}

        
        </button>
        <button onClick={() => onDeleteTask(task.id)}>
            Delete

        </button>

        </li>


        </>
    )
}

export default TodoItem;
