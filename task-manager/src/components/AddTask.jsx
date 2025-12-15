import { useState } from 'react'

function AddTask({tasks, setTasks}){

    const [msg, setMsg] = useState("")

    const handleAddTasks = () => {
        const newTask = {
            id: Date.now(), // Time hours min sec day month year 9-10 digit number
            todo: msg,
            done: false
        }

        const newTasks = [...tasks, newTask]

        setTasks(newTasks);

        setMsg("")
    }

    return (
        <div className="flex justify-center my-4 gap-3">
            <input value={msg} onChange={(e)=>{setMsg(e.target.value)}} className="w-[60%] bg-white border-2 border-orange-300 focus:border-orange-500 rounded-lg px-2 py-1 outline-none" type="text" placeholder="Add anything you want...."/>
            <button onClick={handleAddTasks} className="bg-orange-400 px-2 py-1 rounded-lg text-white cursor-pointer hover:bg-orange-500 active:scale-95">Add</button>
        </div>
    )
}

export default AddTask