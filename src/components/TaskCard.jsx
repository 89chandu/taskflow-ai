function TaskCard({task}) {

    return (
        <div className="task-card">
            <div className="task-checkbox"> </div>
            <div className="task-details">
                <h4>{task.title}</h4>
                <p>{task.category} . {task.date}</p>
            </div>
            <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority}
            </span>
        </div>
   )
} 
export default TaskCard