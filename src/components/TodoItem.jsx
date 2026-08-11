import { useState } from "react";

// Todo Item

function TodoItem({ task, onToggleTask, onDeleteTask, onEditTask, onShowToast }){

const [isEditing, setIsEditing] = useState(false)
const [editTitle, setEditTitle] = useState(task.title);

function handleEditTitle(event){
    setEditTitle(event.target.value)
}

function handleEdit(){

    if (task.completed) {
        onShowToast("Completed tasks cannot be edited.")
        return;
    }
    setEditTitle(task.title)
    setIsEditing(true)
}

function handleUpdate(){
    const updated = onEditTask(task.id, editTitle)

    if (updated) {
        setIsEditing(false)
    }
}

function handleCancel(){
    setEditTitle(task.title)
    setIsEditing(false)
}

    return (
        <li className={task.completed ? "done" : ""}>
            {isEditing ? (
                <>
                <input
                    type="text"
                    value={editTitle}
                    onChange={handleEditTitle}
                />
                <button onClick={handleUpdate}>
                    Update
                </button>
                <button onClick={handleCancel}>
                    Cancel
                </button>
                </>
            ) : (
                <>
                <span>{task.title}</span>
                {task.deadline && (
                    <p className="deadline">Deadline: {new Date(task.deadline).toLocaleString()}</p>
                )}
                <button onClick={() => onToggleTask(task.id)}>
                    {task.completed ? "Undo" : "Complete"}
                </button>
                <button onClick={handleEdit}>
                    Edit
                </button>
                <button onClick={() => {
                    const confirmed=window.confirm( "Are you sure you want to delete this task?");
                    if (confirmed){
                        onDeleteTask(task.id)
                    }
                }}>
                    Delete
                </button>
                </>
            )}
        </li>
    )
}

export default TodoItem;
