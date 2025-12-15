import Tasks from './Tasks'

function TaskList({tasks, setTasks}) {

    const handleDelete = (id_value) => {
        const newTasks = tasks.filter(task => task.id != id_value)
        setTasks(newTasks)
    }

    const handleCheck = (id_value) => {
        const newTasks = tasks.map(task => task.id == id_value? {...task, done: !task.done} : task)
        setTasks(newTasks)
    }

    return (
        <div className='flex flex-col-reverse items-center gap-3'>
            {tasks.map(task => <Tasks key={task.id} task={task} handleDelete={handleDelete} handleCheck={handleCheck}/>)}
        </div>
    )
}

export default TaskList